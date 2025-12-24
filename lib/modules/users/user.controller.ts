import { BaseController } from '@/lib/core/base.controller';
import { UserService } from './user.service';
import { NextRequest } from 'next/server';

export class UserController extends BaseController {
    private service: UserService;

    constructor() {
        super();
        this.service = new UserService();
    }

    async getProfile(req: NextRequest) {
        try {
            const userId = req.headers.get('x-user-id');
            if (!userId) return this.error(new Error('Unauthorized'));

            const profile = await this.service.getProfile(userId);
            return this.success(profile);
        } catch (error) {
            return this.error(error);
        }
    }

    async updateProfile(req: NextRequest) {
        try {
            const userId = req.headers.get('x-user-id');
            if (!userId) return this.error(new Error('Unauthorized'));

            const body = await req.json();
            const profile = await this.service.updateProfile(userId, body);
            return this.success(profile, 'Profile updated successfully');
        } catch (error) {
            return this.error(error);
        }
    }
}

export const userController = new UserController();
