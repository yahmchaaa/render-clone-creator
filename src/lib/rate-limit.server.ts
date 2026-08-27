/**
 * Minimal in-memory sliding-window rate limiter for the Cloudflare Worker runtime.
 *
 * Why in-memory (not KV / Postgres): Droppy's API route runs inside the Worker
 * isolate. Module-scope state persists across requests on that isolate, so a
 * single client hammering the endpoint is caught with zero new infrastructure.
 * This is *basic* abuse protection — it is NOT a hard guarantee against
 * distributed attacks (isolates are ephemeral and a zone can fan out to many).
 * For a durable, shared limit before public launch, promote this to Cloudflare
 * KV or a `droppy_usage` table (see docs/BACKEND_HANDOFF.md §7.3).
 *
 * Worker-safe by construction: no `setInterval`/timers, no Node-only APIs, and
 * no `process.env` reads at module scope.
 */

interface Bucket {
  timestamps: number[];
}

/** Sweep past this many tracked keys and we opportunistically prune. */
const MAX_TRACKED_KEYS = 10_000;

const buckets = new Map<string, Bucket>();

export interface RateLimitResult {
  allowed: boolean;
  /** Seconds until the oldest call leaves the window (0 when allowed). */
  retryAfterSeconds: number;
  /** Calls remaining in the window after this one (0 when denied). */
  remaining: number;
}

/**
 * Sliding-window check. Returns whether the request is allowed and, when
 * denied, how many seconds to wait before retrying.
 */
export function checkRateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  const cutoff = now - windowMs;
  const bucket = buckets.get(key);

  if (!bucket) {
    buckets.set(key, { timestamps: [now] });
    return { allowed: true, retryAfterSeconds: 0, remaining: limit - 1 };
  }

  const live = bucket.timestamps.filter((t) => t > cutoff);

  if (live.length >= limit) {
    const oldest = live[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    bucket.timestamps = live;
    return { allowed: false, retryAfterSeconds, remaining: 0 };
  }

  live.push(now);
  bucket.timestamps = live;

  // Opportunistic sweep so the map can't grow unboundedly under many IPs.
  if (buckets.size > MAX_TRACKED_KEYS) {
    prune(now, windowMs);
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
    remaining: limit - live.length,
  };
}

function prune(now: number, windowMs: number): void {
  const cutoff = now - windowMs;
  for (const [key, bucket] of buckets) {
    bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);
    if (bucket.timestamps.length === 0) {
      buckets.delete(key);
    }
  }
}

/**
 * Best-effort client IP. `cf-connecting-ip` is injected by Cloudflare and
 * cannot be spoofed — always present in production. The `x-forwarded-for`
 * fallback only matters in local dev (where there is no CF header); it is
 * client-spoofable, so never rely on it for security in production.
 */
export function getClientIp(request: Request): string {
  const cf = request.headers.get("cf-connecting-ip");
  if (cf) return cf;

  const xff = request.headers.get("x-forwarded-for");
  const first = xff?.split(",")[0]?.trim();
  if (first) return first;

  return "local";
}
