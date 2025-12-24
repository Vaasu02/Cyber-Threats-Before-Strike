import { BaseRepository } from '@/lib/core/base.repository';
import { db } from '@/lib/db';
import { Issue, Prisma } from '@prisma/client';

export class IssueRepository extends BaseRepository<Issue> {
    // Abstract implementations
    async create(data: Prisma.IssueCreateInput): Promise<Issue> {
        return db.issue.create({ data });
    }

    async findById(id: string): Promise<Issue | null> {
        return db.issue.findUnique({ where: { id } });
    }

    async findAll(filter?: any): Promise<Issue[]> {
        return db.issue.findMany({
            where: filter,
            orderBy: { createdAt: 'desc' }
        });
    }

    async update(id: string, data: Prisma.IssueUpdateInput): Promise<Issue> {
        return db.issue.update({ where: { id }, data });
    }

    async delete(id: string): Promise<boolean> {
        try {
            await db.issue.delete({ where: { id } });
            return true;
        } catch {
            return false;
        }
    }

    // Custom methods
    async findAllByUserId(userId: string, type?: string): Promise<Issue[]> {
        const where: any = { userId };
        if (type) where.type = type;

        return db.issue.findMany({
            where,
            orderBy: { createdAt: 'desc' }
        });
    }
}
