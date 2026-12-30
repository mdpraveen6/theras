/**
 * Fixed-window, per-IP rate limiter for a single backend instance.
 *
 * For horizontal scaling or serverless deployments, replace the in-memory
 * store with a shared store (for example Redis/Upstash) so limits are
 * enforced across every instance. See backend/README.md.
 */
export function createRateLimiter({ windowMs = 5 * 60 * 1000, max = 30 } = {}) {
  const hits = new Map();

  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(key);
    }
  }, windowMs);

  cleanupTimer.unref?.();

  return function rateLimiter(req, res, next) {
    const key = req.ip || req.socket?.remoteAddress || "unknown";
    const now = Date.now();
    let entry = hits.get(key);

    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(key, entry);
    }

    entry.count += 1;

    const remaining = Math.max(0, max - entry.count);
    res.setHeader("RateLimit-Limit", String(max));
    res.setHeader("RateLimit-Remaining", String(remaining));
    res.setHeader("RateLimit-Reset", String(Math.ceil(entry.resetAt / 1000)));

    if (entry.count > max) {
      const retryAfter = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      res.setHeader("Retry-After", String(retryAfter));
      return res.status(429).json({
        error:
          "You are sending messages quickly. Please wait a few minutes and try again.",
        code: "RATE_LIMITED",
        retryAfter,
      });
    }

    return next();
  };
}
