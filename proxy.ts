import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "./lib/auth";

export async function proxy(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if(!session) {
        return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    const pathname = request.nextUrl.pathname;
    if (pathname.startsWith('/(admin)') || pathname.startsWith('/admin') || pathname.startsWith('/dashboard')) {
        if ((session.user as any).role !== "ADMIN") {
            return NextResponse.redirect(new URL("/", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard", "/(admin)/:path*", "/admin/:path*"],
};