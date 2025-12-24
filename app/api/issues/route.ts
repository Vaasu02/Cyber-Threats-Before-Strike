import { issueController } from '@/lib/modules/issues/issue.controller';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
    return issueController.list(req);
}

export async function POST(req: NextRequest) {
    return issueController.create(req);
}
