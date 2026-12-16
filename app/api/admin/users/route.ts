import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hashPassword, verifyAdmin, verifyMasterAdmin } from "@/lib/auth";
import { verifyTrustedOrigin } from "@/lib/csrf";

export async function GET(req: NextRequest) {
  try {
    const isMaster = await verifyMasterAdmin(req);
    if (!isMaster) {
      const isAnyAdmin = await verifyAdmin(req);
      return NextResponse.json(
        { error: isAnyAdmin ? "Forbidden: Master Admin access required" : "Unauthorized access" },
        { status: isAnyAdmin ? 403 : 401 }
      );
    }
    const users = await prisma.admin.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, users });
  } catch (error) {
    console.error("GET /api/admin/users error:", error);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!verifyTrustedOrigin(req)) {
      return NextResponse.json({ error: "Forbidden: Untrusted origin" }, { status: 403 });
    }
    const isMaster = await verifyMasterAdmin(req);
    if (!isMaster) {
      const isAnyAdmin = await verifyAdmin(req);
      return NextResponse.json(
        { error: isAnyAdmin ? "Forbidden: Master Admin access required" : "Unauthorized access" },
        { status: isAnyAdmin ? 403 : 401 }
      );
    }

    const body = await req.json();
    const { name, email, password, role } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email, and password are required" }, { status: 400 });
    }

    const existing = await prisma.admin.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (existing) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);

    const newUser = await prisma.admin.create({
      data: {
        name,
        email: email.toLowerCase().trim(),
        passwordHash,
        role: role || "SUPER_ADMIN",
        isActive: true,
      },
    });

    return NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        isActive: newUser.isActive,
      },
    });
  } catch (error) {
    console.error("POST /api/admin/users error:", error);
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}
