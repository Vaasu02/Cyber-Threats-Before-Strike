import { BaseRepository } from '@/lib/core/base.repository';
import { db } from '@/lib/db';
import { User, Prisma } from '@prisma/client';

export class UserRepository extends BaseRepository<User> {
    async findById(id: string): Promise<User | null> {
        return db.user.findUnique({ where: { id } });
    }

    async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
        return db.user.update({ where: { id }, data });
    }

    // Not used but required by BaseRepository
    async create(data: any): Promise<User> { return {} as User; }
    async findAll(filter?: any): Promise<User[]> { return []; }
    async delete(id: string): Promise<boolean> { return true; }
}
