import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

const hash = (value: string) => createHash("sha256").update(value).digest();

// Checks the "Authorization: Bearer <token>" header against ADMIN_TOKEN.
// If ADMIN_TOKEN is not set, nobody gets access.
export function isAdmin(request: Request) {
  const expected = process.env.ADMIN_TOKEN;
  const token = request.headers.get("authorization")?.replace(/^Bearer /, "");

  if (!expected || !token) return false;
  return timingSafeEqual(hash(token), hash(expected));
}
