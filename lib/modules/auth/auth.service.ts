import { AuthRepository } from './auth.repository';
import { User } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { AppError, UnauthorizedError, ValidationError } from '@/lib/core/api-error';
import { z } from 'zod';

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    name: z.string().optional(),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export class AuthService {
    private authRepository: AuthRepository;
    private secret: Uint8Array;

    constructor() {
        this.authRepository = new AuthRepository();
        this.secret = new TextEncoder().encode(process.env.JWT_SECRET || 'secret');
    }

    async register(data: any) {
        // 1. Validate Input
        const validated = registerSchema.safeParse(data);
        if (!validated.success) {
            throw new ValidationError('Invalid input', validated.error.errors);
        }

        const { email, password, name } = validated.data;

        // 2. Check existence
        const existing = await this.authRepository.findByEmail(email);
        if (existing) {
            throw new AppError('User already exists', 409);
        }

        // 3. Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Create User
        const user = await this.authRepository.create({
            email,
            password: hashedPassword,
            name,
        });

        // 5. Generate Token (Auto login)
        const token = await this.generateToken(user);

        // TODO: Send Welcome Email via EmailService

        return { user: this.sanitizeUser(user), token };
    }

    async login(data: any) {
        const validated = loginSchema.safeParse(data);
        if (!validated.success) {
            throw new ValidationError('Invalid input', validated.error.errors);
        }
        const { email, password } = validated.data;

        const user = await this.authRepository.findByEmail(email);
        if (!user) {
            throw new UnauthorizedError('Invalid credentials');
        }

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            throw new UnauthorizedError('Invalid credentials');
        }

        const token = await this.generateToken(user);

        return { user: this.sanitizeUser(user), token };
    }

    async verifyToken(token: string) {
        try {
            const { payload } = await jwtVerify(token, this.secret);
            return payload;
        } catch (error) {
            throw new UnauthorizedError('Invalid token');
        }
    }

    private async generateToken(user: User) {
        return await new SignJWT({ sub: user.id, email: user.email, role: user.role })
            .setProtectedHeader({ alg: 'HS256' })
            .setIssuedAt()
            .setExpirationTime('24h')
            .sign(this.secret);
    }

    private sanitizeUser(user: User) {
        const { password, ...rest } = user;
        return rest;
    }
}
