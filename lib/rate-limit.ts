import "server-only";

const WINDOW_MS = 60_000;
const hits = new Map<string, { count: number; resetAt: number }>();

// Fixed window counter, kept in memory. On Vercel each server instance has its
// own counter, so a shared store such as Redis is needed for an exact limit.
export function rateLimit(request: Request, name: string, limit: number) {
  const now = Date.now();
  for (const [key, entry] of hits) {
    if (entry.resetAt <= now) hits.delete(key);
  }

  // Vercel sets x-forwarded-for itself, so a visitor cannot fake it there
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const key = `${name}:${ip}`;
  const entry = hits.get(key) ?? { count: 0, resetAt: now + WINDOW_MS };
  entry.count += 1;
  hits.set(key, entry);

  if (entry.count <= limit) return null;

  return Response.json(
    { error: "Too many requests. Try again later." },
    {
      status: 429,
      headers: { "Retry-After": String(Math.ceil((entry.resetAt - now) / 1000)) },
    }
  );
}
