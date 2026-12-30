const DEFAULT_PRODUCTION_ORIGINS = [
  "https://theras-flame.vercel.app",
  "https://www.theras.in",
  "https://theras.in",
];

const DEVELOPMENT_ORIGINS = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

function normalizeOrigin(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

/**
 * Allowed browser origins come from FRONTEND_ORIGIN (comma-separated).
 * Localhost development origins are added only outside production.
 */
export function getAllowedOrigins() {
  const configured = (process.env.FRONTEND_ORIGIN || "")
    .split(",")
    .map((origin) => normalizeOrigin(origin.trim()))
    .filter(Boolean);

  const origins = new Set(
    configured.length > 0 ? configured : DEFAULT_PRODUCTION_ORIGINS,
  );

  if (process.env.NODE_ENV !== "production") {
    for (const origin of DEVELOPMENT_ORIGINS) {
      origins.add(origin);
    }
  }

  return origins;
}
