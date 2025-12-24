import { UserRepository } from './user.repository';
import { NotFoundError, ValidationError } from '@/lib/core/api-error';
import { z } from 'zod';

const updateProfileSchema = z.object({
    name: z.string().min(2),
});

export class UserService {
    private repository: UserRepository;

    constructor() {
        this.repository = new UserRepository();
    }

    async getProfile(userId: string) {
        const user = await this.repository.findById(userId);
        if (!user) throw new NotFoundError('User not found');

        // Remove password
        const { password, ...rest } = user;
        return rest;
    }

    async updateProfile(userId: string, data: any) {
        const validated = updateProfileSchema.safeParse(data);
        if (!validated.success) {
            throw new ValidationError('Invalid input', validated.error.errors);
        }

        const user = await this.repository.update(userId, validated.data);
        const { password, ...rest } = user;
        return rest;
    }
}
