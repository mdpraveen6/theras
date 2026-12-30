/**
 * Strict CORS allowlist. Requests without an Origin header (server-side
 * health checks, curl) are allowed through; browser requests from unknown
 * origins are rejected before they reach the chat handler.
 */
export function createCorsMiddleware(allowedOrigins) {
  return function corsMiddleware(req, res, next) {
    const origin = req.headers.origin;

    if (origin) {
      res.setHeader("Vary", "Origin");

      if (!allowedOrigins.has(origin)) {
        return res.status(403).json({
          error: "This website origin is not allowed to use the assistant.",
          code: "ORIGIN_NOT_ALLOWED",
        });
      }

      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
      res.setHeader("Access-Control-Max-Age", "600");
    }

    if (req.method === "OPTIONS") {
      return res.status(204).end();
    }

    return next();
  };
}
