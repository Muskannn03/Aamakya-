interface RateLimitEntry {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const MAX_STORE_ENTRIES = 10_000;

/**
 * Bounded in-memory fixed-window rate limiter.
 * Protects single-instance deployments against abusive bursts without unbounded memory growth.
 * For multi-instance / serverless deployments, pair with edge WAF or Redis-backed rate limiting.
 */
export function createRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
}) {
  const store = new Map<string, RateLimitEntry>();
  let lastPrune = Date.now();

  function prune(now: number) {
    if (now - lastPrune < options.windowMs && store.size < MAX_STORE_ENTRIES) {
      return;
    }
    lastPrune = now;
    for (const [key, entry] of store) {
      if (entry.resetAt <= now) {
        store.delete(key);
      }
    }
    if (store.size >= MAX_STORE_ENTRIES) {
      const overflow = store.size - MAX_STORE_ENTRIES + 1;
      let removed = 0;
      for (const key of store.keys()) {
        store.delete(key);
        removed += 1;
        if (removed >= overflow) break;
      }
    }
  }

  return function checkRateLimit(key: string): RateLimitResult {
    const now = Date.now();
    prune(now);

    const existing = store.get(key);
    if (!existing || existing.resetAt <= now) {
      store.set(key, {
        count: 1,
        resetAt: now + options.windowMs,
      });
      return {
        allowed: true,
        remaining: Math.max(0, options.maxRequests - 1),
        retryAfterSeconds: 0,
      };
    }

    if (existing.count >= options.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(
          1,
          Math.ceil((existing.resetAt - now) / 1000)
        ),
      };
    }

    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, options.maxRequests - existing.count),
      retryAfterSeconds: 0,
    };
  };
}
