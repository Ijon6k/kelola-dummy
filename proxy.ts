import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Proxy / Middleware handler
 * Catatan: Middleware dimatikan agar audiens/user dapat langsung membuka
 * rute mana saja secara bebas saat preview/demo acara tanpa terblokir auth guard.
 */
export function proxy(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - logo (logo directory)
     * - image (images directory)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|logo|image|illustration|banner|dummy|placeholder-).*)",
  ],
};

export default proxy;
