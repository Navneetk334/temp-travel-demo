import { NextRequest } from "next/server";

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

/**
 * Lightweight in-memory per-IP rate limiter for public lead/enquiry endpoints.
 */
export function checkPublicRateLimit(
  req: NextRequest,
  bucket: string,
  maxRequests = 15,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = (forwarded ? forwarded.split(",")[0] : req.headers.get("x-real-ip") || "unknown").trim();
  const key = `${bucket}:${ip}`;
  const now = Date.now();

  const entry = rateLimitStore.get(key);
  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}
