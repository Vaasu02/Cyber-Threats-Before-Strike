import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const protectedRoutes = ['/dashboard', '/profile', '/api/issues'];

export async function middleware(req: NextRequest) {
    const token = req.cookies.get('token')?.value;

    // 1. Check if route is protected
    const isProtected = protectedRoutes.some((route) => req.nextUrl.pathname.startsWith(route));

    if (!isProtected) {
        return NextResponse.next();
    }

    // 2. Verify Token
    if (!token) {
        if (req.nextUrl.pathname.startsWith('/api')) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
        }
        return NextResponse.redirect(new URL('/login', req.url));
    }

    try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'secret');
        const { payload } = await jwtVerify(token, secret);

        // Add user info to headers for API routes to use
        const requestHeaders = new Headers(req.headers);
        requestHeaders.set('x-user-id', payload.sub as string);
        requestHeaders.set('x-user-email', payload.email as string);
        requestHeaders.set('x-user-role', payload.role as string);

        return NextResponse.next({
            request: {
                headers: requestHeaders,
            },
        });

    } catch (error) {
        console.error('Middleware Auth Error:', error);
        if (req.nextUrl.pathname.startsWith('/api')) {
            return NextResponse.json({ success: false, error: 'Invalid Token' }, { status: 401 });
        }
        return NextResponse.redirect(new URL('/login', req.url));
    }
}

export const config = {
    matcher: ['/dashboard/:path*', '/profile/:path*', '/api/issues/:path*', '/api/users/:path*'],
};
