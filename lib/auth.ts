import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import prisma from "@/lib/prisma";

export const ADMIN_COOKIE_NAME = "temp-travel-admin-session";
export const MASTER_ADMIN_COOKIE_NAME = "temp-travel-master-admin-session";

export const VALID_ADMIN_ROLES = ["SUPER_ADMIN", "MANAGER", "DISPATCHER", "MASTER_ADMIN", "ADMIN"] as const;
export const MASTER_ADMIN_ROLES = ["SUPER_ADMIN", "MASTER_ADMIN"] as const;

function getJwtSecret(): string | null {
  return process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET || null;
}

export interface AdminPayload {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions?: string[];
  iat?: number;
  exp?: number;
}

export async function verifyPassword(plain: string, hashed: string): Promise<boolean> {
  try {
    return await bcrypt.compare(plain, hashed);
  } catch (error) {
    console.error("verifyPassword error:", error);
    return false;
  }
}

export async function hashPassword(plain: string): Promise<string> {
  return await bcrypt.hash(plain, 12);
}

/**
 * Sign an admin payload into a secure HMAC-SHA256 session token.
 * Fails closed if NEXTAUTH_SECRET / JWT_SECRET is not configured.
 */
export function createAdminToken(payload: Omit<AdminPayload, "iat" | "exp">): string {
  const secret = getJwtSecret();
  if (!secret) {
    throw new Error("Server authentication secret (NEXTAUTH_SECRET / JWT_SECRET) is not configured.");
  }

  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + 86400 * 7; // 7 days expiration
  const fullPayload: AdminPayload = { ...payload, iat, exp };

  const base64Header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const base64Payload = Buffer.from(JSON.stringify(fullPayload)).toString("base64url");

  const signature = crypto
    .createHmac("sha256", secret)
    .update(`${base64Header}.${base64Payload}`)
    .digest("base64url");

  return `${base64Header}.${base64Payload}.${signature}`;
}

/**
 * Verify and decode an HMAC-SHA256 session token using timing-safe comparison.
 * Requires valid signature, HS256 algorithm, valid role, and non-expired exp claim.
 */
export function verifyAdminToken(token: string): AdminPayload | null {
  try {
    const secret = getJwtSecret();
    if (!secret || !token || typeof token !== "string") return null;

    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const [headerB64, payloadB64, signature] = parts;
    if (!headerB64 || !payloadB64 || !signature) return null;

    const header = JSON.parse(Buffer.from(headerB64, "base64url").toString("utf-8"));
    if (header?.alg !== "HS256" || header?.typ !== "JWT") return null;

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${headerB64}.${payloadB64}`)
      .digest("base64url");

    const sigBuf = Buffer.from(signature, "utf8");
    const expectedBuf = Buffer.from(expectedSignature, "utf8");
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }

    const decoded = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf-8")) as AdminPayload;
    if (!decoded || typeof decoded.role !== "string" || typeof decoded.exp !== "number") {
      return null;
    }

    const now = Math.floor(Date.now() / 1000);
    if (decoded.exp <= now) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}

export function getTokenFromRequest(req: NextRequest): string | null {
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const bearer = authHeader.substring(7).trim();
    if (bearer && bearer !== "mock-admin-token") {
      return bearer;
    }
  }

  const masterCookie = req.cookies.get(MASTER_ADMIN_COOKIE_NAME)?.value;
  if (masterCookie && masterCookie !== "mock-admin-token") {
    return masterCookie;
  }

  const cookieToken =
    req.cookies.get(ADMIN_COOKIE_NAME)?.value ||
    req.cookies.get("next-auth.session-token")?.value ||
    req.cookies.get("__Secure-next-auth.session-token")?.value;
  if (cookieToken && cookieToken !== "mock-admin-token") {
    return cookieToken;
  }

  return null;
}

/**
 * Get full verified admin payload from request.
 * Cryptographically verifies token AND validates live isActive + role against prisma.admin
 * so suspended or demoted accounts immediately lose access.
 */
export async function getAdminFromRequest(req: NextRequest): Promise<AdminPayload | null> {
  const token = getTokenFromRequest(req);
  if (!token) return null;

  const decoded = verifyAdminToken(token);
  if (!decoded || !decoded.id) return null;

  try {
    const dbAdmin = await prisma.admin.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        permissions: true,
        isActive: true,
      },
    });

    if (!dbAdmin || !dbAdmin.isActive) {
      return null;
    }

    if (!(VALID_ADMIN_ROLES as readonly string[]).includes(dbAdmin.role)) {
      return null;
    }

    return {
      id: dbAdmin.id,
      name: dbAdmin.name,
      email: dbAdmin.email,
      role: dbAdmin.role,
      permissions: dbAdmin.permissions || [],
      iat: decoded.iat,
      exp: decoded.exp,
    };
  } catch {
    // Fail closed if DB lookup fails
    return null;
  }
}

export async function verifyAdmin(req: NextRequest): Promise<boolean> {
  const admin = await getAdminFromRequest(req);
  return Boolean(admin);
}

/**
 * Strict verification for MASTER_ADMIN / SUPER_ADMIN-only routes.
 * Uses live DB role from getAdminFromRequest(), never trusting stale JWT role alone.
 */
export async function verifyMasterAdmin(req: NextRequest): Promise<boolean> {
  const admin = await getAdminFromRequest(req);
  if (!admin) return false;
  return (MASTER_ADMIN_ROLES as readonly string[]).includes(admin.role);
}

export function hasPermission(admin: AdminPayload | null, permission: string): boolean {
  if (!admin) return false;
  if (admin.role === "SUPER_ADMIN" || admin.role === "MASTER_ADMIN") return true;
  if (!admin.permissions) return false;
  return admin.permissions.includes(permission);
}
