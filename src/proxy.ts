import { NextResponse, type NextRequest } from 'next/server';
import { brokenCouponDestination } from './lib/broken-coupon-route';

export function proxy(request: NextRequest) {
    const destination = brokenCouponDestination(request.nextUrl.pathname);
    if (destination) return NextResponse.redirect(new URL(destination, request.url), 301);
    return NextResponse.next();
}

export const config = { matcher: ['/store/:path*'] };
