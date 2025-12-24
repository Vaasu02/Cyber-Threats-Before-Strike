import { issueController } from '@/lib/modules/issues/issue.controller';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest, props: { params: Promise<{ id: string }> }) {
    return issueController.getOne(req, props);
}

export async function PUT(req: NextRequest, props: { params: Promise<{ id: string }> }) {
    return issueController.update(req, props);
}

export async function DELETE(req: NextRequest, props: { params: Promise<{ id: string }> }) {
    return issueController.delete(req, props);
}
