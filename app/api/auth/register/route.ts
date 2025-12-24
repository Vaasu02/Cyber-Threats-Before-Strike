import { authController } from '@/lib/modules/auth/auth.controller';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
    return authController.register(req);
}
