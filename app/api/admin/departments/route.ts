import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdmin, verifyMasterAdmin } from "@/lib/auth";
import { verifyTrustedOrigin } from "@/lib/csrf";

const DEFAULT_DEPARTMENTS = [
  "Accounts",
  "Operations",
  "IT & Administration",
  "Fleet Management",
  "Marketing",
  "Sales",
  "Billing"
];

const LEGACY_DEPARTMENTS = [
  "Operations & Fleet Management",
  "Accounts & Billing",
  "Customer Relations & Dispatch",
  "Human Resources & Administration",
  "Executive Management"
];

export async function GET(req: NextRequest) {
  try {
    const isAdmin = await verifyAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    // 1. Ensure all new default departments exist
    for (const name of DEFAULT_DEPARTMENTS) {
      await prisma.department.upsert({
        where: { name },
        update: {},
        create: { name }
      }).catch(() => {});
    }

    // 2. Safely clean up any empty legacy departments
    for (const oldName of LEGACY_DEPARTMENTS) {
      try {
        const oldDept = await prisma.department.findUnique({
          where: { name: oldName },
          include: { admins: true }
        });
        if (oldDept && oldDept.admins.length === 0) {
          await prisma.department.delete({ where: { id: oldDept.id } }).catch(() => {});
        }
      } catch (e) {}
    }

    let departments = await prisma.department.findMany({
      orderBy: { name: "asc" }
    });

    if (!departments || departments.length === 0) {
      departments = DEFAULT_DEPARTMENTS.map((name, idx) => ({
        id: `dept_${idx + 1}`,
        name,
        createdAt: new Date(),
        updatedAt: new Date()
      })) as any;
    }

    return NextResponse.json({ success: true, departments });
  } catch (error) {
    console.error("GET /api/admin/departments error:", error);
    // Even if DB fails, return fallback departments so the client UI never crashes
    const fallbackDepartments = DEFAULT_DEPARTMENTS.map((name, idx) => ({
      id: `dept_${idx + 1}`,
      name,
      createdAt: new Date(),
      updatedAt: new Date()
    }));
    return NextResponse.json({ success: true, departments: fallbackDepartments });
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!verifyTrustedOrigin(req)) {
      return NextResponse.json({ error: "Forbidden: Untrusted origin" }, { status: 403 });
    }
    const isMaster = await verifyMasterAdmin(req);
    if (!isMaster) {
      const isAdmin = await verifyAdmin(req);
      return NextResponse.json(
        { error: isAdmin ? "Forbidden: Master Admin access required" : "Unauthorized access" },
        { status: isAdmin ? 403 : 401 }
      );
    }

    const { name } = await req.json();
    if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

    const dept = await prisma.department.create({ data: { name } });
    return NextResponse.json({ success: true, department: dept });
  } catch (error) {
    console.error("POST /api/admin/departments error:", error);
    return NextResponse.json({ error: "Failed to create department" }, { status: 500 });
  }
}
