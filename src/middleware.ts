import { NextResponse, type NextRequest } from "next/server";
import type { UserRole } from "@/types/common";

/**
 * Single role-based route-guard enforcement point for all four route groups.
 *
 * NOTE ON LOCATION: Next.js only executes middleware from `src/middleware.ts`
 * (or the project root) — never from inside `app/`. The project spec lists it
 * under `app/middleware.ts`, but that path is inert; this file is the working
 * equivalent and the single place where access rules live.
 *
 * The session role is read from a cookie (`svc_session`) so it is available on
 * the edge. The auth flow (later milestone) writes this cookie alongside the
 * persisted Redux session; middleware never reads client-only localStorage.
 */

const SESSION_COOKIE = "svc_session";

interface SessionCookie {
  role: UserRole;
}

/** Route prefixes that require a specific role. */
const ROLE_PREFIXES: { prefix: string; role: UserRole }[] = [
  { prefix: "/admin", role: "admin" },
  { prefix: "/delivery", role: "delivery" },
];

/** Authenticated-shopper storefront paths (public storefront is excluded). */
const USER_PROTECTED_PREFIXES = ["/cart", "/checkout", "/orders", "/profile"];

/** Auth pages that only logged-out visitors may see. */
const AUTH_PREFIXES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

function readSession(request: NextRequest): SessionCookie | null {
  const raw = request.cookies.get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SessionCookie>;
    if (
      parsed.role === "admin" ||
      parsed.role === "user" ||
      parsed.role === "delivery"
    ) {
      return { role: parsed.role };
    }
    return null;
  } catch {
    return null;
  }
}

function startsWithAny(pathname: string, prefixes: string[]): boolean {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function middleware(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  const session = readSession(request);

  // 1) Role-scoped portals (admin / delivery).
  for (const { prefix, role } of ROLE_PREFIXES) {
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      if (!session) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
      }
      if (session.role !== role) {
        return NextResponse.redirect(new URL("/403", request.url));
      }
      return NextResponse.next();
    }
  }

  // 2) Authenticated storefront pages.
  if (startsWithAny(pathname, USER_PROTECTED_PREFIXES)) {
    if (!session) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // 3) Auth pages are for logged-out visitors only.
  if (startsWithAny(pathname, AUTH_PREFIXES) && session) {
    const home =
      session.role === "admin"
        ? "/admin/dashboard"
        : session.role === "delivery"
          ? "/delivery/dashboard"
          : "/";
    return NextResponse.redirect(new URL(home, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/delivery/:path*",
    "/cart/:path*",
    "/checkout/:path*",
    "/orders/:path*",
    "/profile/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ],
  missing: [
    { type: "header", key: "next-router-prefetch" },
    { type: "header", key: "purpose", value: "prefetch" },
  ],
};
