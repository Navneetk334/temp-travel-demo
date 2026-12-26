import { AdminRole, PrismaClient } from "@prisma/client";
import { hashPassword } from "../lib/auth";

const STAGING_PROJECT_REF = "omhhuocospvpedlfwymi";
const ALLOWED_STAGING_HOSTS = new Set([
  "aws-0-eu-west-1.pooler.supabase.com",
  `db.${STAGING_PROJECT_REF}.supabase.co`,
]);

function assertStagingDatabaseTarget(): void {
  const rawUrl = process.env.DATABASE_URL?.trim();
  if (!rawUrl) {
    throw new Error("This script only permits the designated staging database: DATABASE_URL is missing or empty.");
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("This script only permits the designated staging database: DATABASE_URL could not be parsed.");
  }

  if (parsed.protocol !== "postgresql:" && parsed.protocol !== "postgres:") {
    throw new Error("This script only permits the designated staging database: unsupported database protocol.");
  }

  if (!ALLOWED_STAGING_HOSTS.has(parsed.hostname)) {
    throw new Error("This script only permits the designated staging database: unexpected database host.");
  }

  let decodedUsername = "";
  try {
    decodedUsername = decodeURIComponent(parsed.username);
  } catch {
    throw new Error("This script only permits the designated staging database: malformed database user.");
  }

  if (!decodedUsername.endsWith(`.${STAGING_PROJECT_REF}`)) {
    throw new Error("This script only permits the designated staging database: unexpected project reference.");
  }
}

async function main() {
  assertStagingDatabaseTarget();

  const rawEmail = process.env.STAGING_ADMIN_EMAIL?.trim();
  const rawPassword = process.env.STAGING_ADMIN_PASSWORD;
  const adminName = process.env.STAGING_ADMIN_NAME?.trim() || "Staging Super Admin";

  if (!rawEmail || !rawPassword) {
    throw new Error("STAGING_ADMIN_EMAIL and STAGING_ADMIN_PASSWORD must be provided via environment variables.");
  }

  const email = rawEmail.toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("STAGING_ADMIN_EMAIL must be a valid email address.");
  }

  if (rawPassword.length < 8) {
    throw new Error("STAGING_ADMIN_PASSWORD must be at least 8 characters long.");
  }

  const prisma = new PrismaClient();
  try {
    const existing = await prisma.admin.findUnique({
      where: { email },
      select: { id: true, email: true },
    });

    if (existing) {
      throw new Error(
        `Admin account for ${existing.email} already exists (id=${existing.id}). Aborting without making any changes.`
      );
    }

    const passwordHash = await hashPassword(rawPassword);

    const admin = await prisma.admin.create({
      data: {
        name: adminName,
        email,
        passwordHash,
        role: AdminRole.SUPER_ADMIN,
        isActive: true,
        permissions: ["ALL"],
      },
      select: {
        id: true,
        email: true,
        role: true,
        isActive: true,
      },
    });

    console.log(`Staging admin created: id=${admin.id}, email=${admin.email}, role=${admin.role}, isActive=${admin.isActive}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Staging admin seed failed:", err instanceof Error ? err.message : "Unknown error");
  process.exit(1);
});
