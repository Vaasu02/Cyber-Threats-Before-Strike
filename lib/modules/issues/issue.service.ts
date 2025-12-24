import { IssueRepository } from './issue.repository';
import { AppError, NotFoundError, ValidationError, ForbiddenError } from '@/lib/core/api-error';
import { emailService } from '@/lib/core/email.service';
import { z } from 'zod';

const createIssueSchema = z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    type: z.enum(['Cloud Security', 'Reteam Assessment', 'VAPT']),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
    status: z.enum(['OPEN', 'IN_PROGRESS', 'CLOSED']).optional(),
});

const updateIssueSchema = createIssueSchema.partial();

export class IssueService {
    private repository: IssueRepository;

    constructor() {
        this.repository = new IssueRepository();
    }

    async createIssue(userId: string, userEmail: string, data: any) {
        const validated = createIssueSchema.safeParse(data);
        if (!validated.success) {
            throw new ValidationError('Invalid issue data', validated.error.errors);
        }

        const issue = await this.repository.create({
            ...validated.data,
            user: { connect: { id: userId } },
        });

        // Send Notification
        await emailService.sendNotification(
            userEmail,
            `New Issue Created: ${issue.title}`,
            `<p>Your issue <strong>${issue.title}</strong> has been created with status <strong>${issue.status}</strong>.</p>`
        );

        return issue;
    }

    async getUserIssues(userId: string, type?: string) {
        return this.repository.findAllByUserId(userId, type);
    }

    async getIssueById(issueId: string, userId: string) {
        const issue = await this.repository.findById(issueId);
        if (!issue) throw new NotFoundError('Issue not found');

        if (issue.userId !== userId) throw new ForbiddenError('You do not have access to this issue');

        return issue;
    }

    async updateIssue(issueId: string, userId: string, data: any) {
        // Check ownership first
        const existing = await this.getIssueById(issueId, userId);

        const validated = updateIssueSchema.safeParse(data);
        if (!validated.success) {
            throw new ValidationError('Invalid update data', validated.error.errors);
        }

        return this.repository.update(issueId, validated.data);
    }

    async deleteIssue(issueId: string, userId: string) {
        await this.getIssueById(issueId, userId); // Ensure ownership
        return this.repository.delete(issueId);
    }
}
