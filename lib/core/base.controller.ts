import { NextResponse } from 'next/server';
import { AppError } from './api-error';
import { ZodError } from 'zod';

interface RateLimitHeaders {
    limit: number;
    remaining: number;
    reset: number;
}

export abstract class BaseController {
    protected json(data: any, status: number = 200, headers?: HeadersInit) {
        return NextResponse.json(data, { status, headers });
    }

    protected success(data: any, message: string = 'Success', status: number = 200, rateLimit?: RateLimitHeaders) {
        const headers: HeadersInit = {};
        if (rateLimit) {
            headers['X-RateLimit-Limit'] = rateLimit.limit.toString();
            headers['X-RateLimit-Remaining'] = rateLimit.remaining.toString();
            headers['X-RateLimit-Reset'] = rateLimit.reset.toString();
        }

        return NextResponse.json({
            success: true,
            message,
            data,
        }, { status, headers });
    }

    protected error(error: unknown, rateLimit?: RateLimitHeaders) {
        console.error('API Error:', error);

        const headers: HeadersInit = {};
        if (rateLimit) {
            headers['X-RateLimit-Limit'] = rateLimit.limit.toString();
            headers['X-RateLimit-Remaining'] = rateLimit.remaining.toString();
            headers['X-RateLimit-Reset'] = rateLimit.reset.toString();
        }

        if (error instanceof AppError) {
            return NextResponse.json({
                success: false,
                error: error.message,
                details: error.details,
            }, { status: error.statusCode, headers });
        }

        if (error instanceof ZodError) {
            return NextResponse.json({
                success: false,
                error: 'Validation Failed',
                details: error.errors,
            }, { status: 400, headers });
        }

        return NextResponse.json({
            success: false,
            error: 'Internal Server Error',
        }, { status: 500, headers });
    }
}
