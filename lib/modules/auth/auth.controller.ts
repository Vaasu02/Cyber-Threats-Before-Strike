import { BaseController } from '@/lib/core/base.controller';
import { AuthService } from './auth.service';
import { NextRequest } from 'next/server';
import { emailService } from '@/lib/core/email.service';

export class AuthController extends BaseController {
    private authService: AuthService;

    constructor() {
        super();
        this.authService = new AuthService();
    }

    async register(req: NextRequest) {
        try {
            const body = await req.json();
            const result = await this.authService.register(body);

            // Async email sending (fire and forget for response speed, or await if critical)
            if (result.user.email) {
                emailService.sendWelcomeEmail(result.user.email, result.user.name || 'User');
            }

            const response = this.success(result, 'User registered successfully', 201);

            // Set Cookie
            response.cookies.set('token', result.token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                path: '/',
                maxAge: 60 * 60 * 24, // 1 day
            });

            return response;
        } catch (error) {
            return this.error(error);
        }
    }

    async login(req: NextRequest) {
        try {
            const body = await req.json();
            const result = await this.authService.login(body);

            const response = this.success(result, 'Login successful');

            response.cookies.set('token', result.token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                path: '/',
                maxAge: 60 * 60 * 24,
            });

            return response;
        } catch (error) {
            return this.error(error);
        }
    }

    async logout() {
        const response = this.success(null, 'Logged out successfully');
        response.cookies.delete('token');
        return response;
    }
}

export const authController = new AuthController();
