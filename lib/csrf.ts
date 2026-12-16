import { NextRequest } from "next/server";

const STATIC_TRUSTED_ORIGINS = [
  "https://www.temptravel.co.in",
  "https://temptravel.co.in",
];

function parseOrigin(value: string | undefined | null): string | null {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export function getTrustedOrigins(): Set<string> {
  const origins = new Set<string>(STATIC_TRUSTED_ORIGINS);

  const fromEnv = [
    parseOrigin(process.env.NEXTAUTH_URL),
    parseOrigin(process.env.NEXT_PUBLIC_SITE_URL),
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
  ];

  fromEnv.forEach((o) => {
    if (o) origins.add(o);
  });

  if (process.env.TRUSTED_ORIGINS) {
    process.env.TRUSTED_ORIGINS.split(",").forEach((raw) => {
      const parsed = parseOrigin(raw.trim());
      if (parsed) origins.add(parsed);
    });
  }

  return origins;
}

function isLocalNonVercelOrigin(origin: string): boolean {
  if (process.env.VERCEL === "1") return false;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
}

/**
 * Validates request Origin (or Referer origin fallback) for cookie-authenticated state-changing requests.
 * Never trusts client-supplied Host or X-Forwarded-Host headers.
 * Bearer-token API calls without session cookies bypass browser CSRF check.
 */
export function verifyTrustedOrigin(req: NextRequest): boolean {
  const method = req.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }

  // Explicit Bearer token requests (non-cookie) are not vulnerable to browser cookie CSRF
  const authHeader = req.headers.get("authorization");
  const hasCookieAuth =
    Boolean(req.cookies.get("temp-travel-admin-session")?.value) ||
    Boolean(req.cookies.get("temp-travel-master-admin-session")?.value);

  if (authHeader?.startsWith("Bearer ") && !hasCookieAuth) {
    return true;
  }

  const originHeader = req.headers.get("origin");
  const refererHeader = req.headers.get("referer");
  const candidateOrigin = parseOrigin(originHeader) || parseOrigin(refererHeader);

  if (!candidateOrigin) {
    return false;
  }

  if (isLocalNonVercelOrigin(candidateOrigin)) {
    return true;
  }

  return getTrustedOrigins().has(candidateOrigin);
}
