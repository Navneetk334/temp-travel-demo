import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, MASTER_ADMIN_COOKIE_NAME } from "@/lib/auth";
import { verifyTrustedOrigin } from "@/lib/csrf";

export async function POST(req: NextRequest) {
  if (!verifyTrustedOrigin(req)) {
    return NextResponse.json({ error: "Forbidden: Untrusted origin" }, { status: 403 });
  }

  const response = NextResponse.json({ success: true, message: "Logged out from Master Admin Panel" });
  const clearOpts = {
    value: "",
    httpOnly: true,
    path: "/",
    maxAge: 0,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
  };

  response.cookies.set({ name: MASTER_ADMIN_COOKIE_NAME, ...clearOpts });
  response.cookies.set({ name: ADMIN_COOKIE_NAME, ...clearOpts });
  return response;
}
