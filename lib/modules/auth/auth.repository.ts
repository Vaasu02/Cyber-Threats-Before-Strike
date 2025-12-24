import { BaseRepository } from '@/lib/core/base.repository';
import { db } from '@/lib/db';
import { User, Prisma } from '@prisma/client';

export class AuthRepository extends BaseRepository<User> {
    async findByEmail(email: string): Promise<User | null> {
        return db.user.findUnique({
            where: { email },
        });
    }

    // Implementation of abstract methods
    async create(data: Prisma.UserCreateInput): Promise<User> {
        return db.user.create({
            data,
        });
    }

    async findById(id: string): Promise<User | null> {
        return db.user.findUnique({ where: { id } });
    }

    async findAll(): Promise<User[]> {
        return db.user.findMany(); // Not really used for auth but required by BaseRepo
    }

    async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
        return db.user.update({ where: { id }, data });
    }

    async delete(id: string): Promise<boolean> {
        await db.user.delete({ where: { id } });
        return true;
    }
}
