import { userController } from '@/lib/modules/users/user.controller';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
    return userController.getProfile(req);
}

export async function PUT(req: NextRequest) {
    return userController.updateProfile(req);
}
