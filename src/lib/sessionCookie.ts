import type { UserRole } from "@/types/common";

const SESSION_COOKIE = "svc_session";

function isBrowser(): boolean {
  return typeof document !== "undefined";
}

/**
 * Write the role-based session cookie consumed by `src/middleware.ts`.
 * In production this cookie should be issued by the backend as HttpOnly;
 * the client-side setter here is only for the mock auth flow.
 */
export function setSessionCookie(role: UserRole, maxAgeDays = 7): void {
  if (!isBrowser()) return;
  const value = JSON.stringify({ role });
  const expires = new Date(Date.now() + maxAgeDays * 24 * 60 * 60 * 1000);
  document.cookie = `${SESSION_COOKIE}=${value}; path=/; expires=${expires.toUTCString()}; SameSite=Lax`;
}

/** Clear the session cookie used by middleware. */
export function clearSessionCookie(): void {
  if (!isBrowser()) return;
  document.cookie = `${SESSION_COOKIE}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
}
