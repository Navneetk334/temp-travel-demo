import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_COOKIE_NAME = "temp-travel-admin-session";
const MASTER_ADMIN_COOKIE_NAME = "temp-travel-master-admin-session";
const VALID_ADMIN_ROLES = new Set(["SUPER_ADMIN", "MANAGER", "DISPATCHER", "MASTER_ADMIN", "ADMIN"]);
const MASTER_ADMIN_ROLES = new Set(["SUPER_ADMIN", "MASTER_ADMIN"]);

function base64UrlToUint8Array(b64url: string): Uint8Array {
  const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (b64url.length % 4)) % 4);
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function uint8ArrayToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function verifyEdgeToken(token: string): Promise<{ role: string; exp: number } | null> {
  try {
    const secret = process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET;
    if (!secret || !token || token === "mock-admin-token") return null;

    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [headerB64, payloadB64, sigB64] = parts;

    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const sigBytes = await crypto.subtle.sign(
      "HMAC",
      key,
      new TextEncoder().encode(`${headerB64}.${payloadB64}`)
    );
    const expectedB64 = uint8ArrayToBase64Url(new Uint8Array(sigBytes));

    if (sigB64.length !== expectedB64.length) return null;
    let diff = 0;
    for (let i = 0; i < sigB64.length; i++) {
      diff |= sigB64.charCodeAt(i) ^ expectedB64.charCodeAt(i);
    }
    if (diff !== 0) return null;

    const payloadJson = new TextDecoder().decode(base64UrlToUint8Array(payloadB64));
    const decoded = JSON.parse(payloadJson);
    if (!decoded || typeof decoded.role !== "string" || typeof decoded.exp !== "number") {
      return null;
    }
    if (decoded.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isMasterRoute = pathname.startsWith("/master-admin") && pathname !== "/master-admin/login";
  const isAdminRoute = pathname.startsWith("/admin") && pathname !== "/admin/login";

  if (isMasterRoute || isAdminRoute) {
    const token = isMasterRoute
      ? request.cookies.get(MASTER_ADMIN_COOKIE_NAME)?.value || request.cookies.get(ADMIN_COOKIE_NAME)?.value
      : request.cookies.get(ADMIN_COOKIE_NAME)?.value ||
        request.cookies.get(MASTER_ADMIN_COOKIE_NAME)?.value ||
        request.cookies.get("next-auth.session-token")?.value ||
        request.cookies.get("__Secure-next-auth.session-token")?.value;

    const payload = token ? await verifyEdgeToken(token) : null;
    const isAuthorized = payload
      ? isMasterRoute
        ? MASTER_ADMIN_ROLES.has(payload.role)
        : VALID_ADMIN_ROLES.has(payload.role)
      : false;

    if (!isAuthorized) {
      const loginUrl = new URL(isMasterRoute ? "/master-admin/login" : "/admin/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/master-admin/:path*"],
};
