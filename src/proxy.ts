import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

/**
 * Server-side guard for the admin area.
 *
 * - /admin/*      → redirect to /admin/login when there is no session
 * - /admin/login  → redirect to /admin when already signed in
 * - /api/admin/*  → 401 JSON when there is no session
 *
 * This is an optimistic check (JWT only, no DB). Each admin route handler
 * still verifies the session itself with `auth()`.
 */
export default auth((req) => {
  const { pathname } = req.nextUrl;
  // Check `.user`, not just `req.auth`: on an Auth.js config error (e.g.
  // UntrustedHost) req.auth is a truthy error object, which would fail open.
  const isLoggedIn = !!req.auth?.user;
  const isLoginPage = pathname === "/admin/login";

  if (pathname.startsWith("/api/admin")) {
    if (!isLoggedIn) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.next();
  }

  if (isLoginPage) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/admin", req.nextUrl));
    }
    return NextResponse.next();
  }

  if (!isLoggedIn) {
    const loginUrl = new URL("/admin/login", req.nextUrl);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
