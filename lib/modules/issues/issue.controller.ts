import { BaseController } from '@/lib/core/base.controller';
import { IssueService } from './issue.service';
import { NextRequest } from 'next/server';
import { rateLimiter } from '@/lib/core/rate-limiter';
import { RateLimitError } from '@/lib/core/api-error';

export class IssueController extends BaseController {
    private service: IssueService;

    constructor() {
        super();
        this.service = new IssueService();
    }

    // Helper to extract user info from headers (set by middleware)
    private getUserContext(req: NextRequest) {
        const userId = req.headers.get('x-user-id');
        const email = req.headers.get('x-user-email');
        if (!userId || !email) throw new Error('User context missing');
        return { userId, email };
    }

    private checkRateLimit(req: NextRequest) {
        const ip = req.headers.get('x-forwarded-for') || 'unknown';
        // Or use userId if available, but IP is safer for abuse before auth
        const userId = req.headers.get('x-user-id') || ip;

        const { success, limit, remaining, reset } = rateLimiter.check(userId);

        if (!success) {
            throw new RateLimitError();
        }
        return { limit, remaining, reset };
    }

    async create(req: NextRequest) {
        try {
            const rateLimit = this.checkRateLimit(req);
            const { userId, email } = this.getUserContext(req);
            const body = await req.json();

            const issue = await this.service.createIssue(userId, email, body);
            return this.success(issue, 'Issue created', 201, rateLimit);
        } catch (error) {
            return this.error(error);
        }
    }

    async list(req: NextRequest) {
        try {
            const rateLimit = this.checkRateLimit(req);
            const { userId } = this.getUserContext(req);
            const url = new URL(req.url);
            const type = url.searchParams.get('type') || undefined;

            const issues = await this.service.getUserIssues(userId, type);
            return this.success(issues, 'Success', 200, rateLimit);
        } catch (error) {
            return this.error(error);
        }
    }

    async getOne(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
        try {
            this.checkRateLimit(req);
            const { userId } = this.getUserContext(req);
            const { id } = await params;
            const issue = await this.service.getIssueById(id, userId);
            return this.success(issue);
        } catch (error) {
            return this.error(error);
        }
    }

    async update(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
        try {
            this.checkRateLimit(req);
            const { userId } = this.getUserContext(req);
            const { id } = await params;
            const body = await req.json();
            const issue = await this.service.updateIssue(id, userId, body);
            return this.success(issue);
        } catch (error) {
            return this.error(error);
        }
    }

    async delete(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
        try {
            this.checkRateLimit(req);
            const { userId } = this.getUserContext(req);
            const { id } = await params;
            await this.service.deleteIssue(id, userId);
            return this.success(null, 'Issue deleted');
        } catch (error) {
            return this.error(error);
        }
    }
}

export const issueController = new IssueController();
