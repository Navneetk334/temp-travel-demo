import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { verifyAdmin, verifyMasterAdmin } from "@/lib/auth";
import { verifyTrustedOrigin } from "@/lib/csrf";
import { getMergedServicePages } from "@/lib/service-pages-server";
import { ServiceSeoPage } from "@/lib/service-pages";

const SETTING_KEY = "service_seo_pages";

export async function GET(req: NextRequest) {
  try {
    const isAdmin = await verifyAdmin(req);
    const pages = await getMergedServicePages();
    if (isAdmin) {
      return NextResponse.json({ pages });
    }
    return NextResponse.json({
      pages: pages.filter((p) => p.published),
    });
  } catch (error) {
    console.error("GET /api/admin/seo-pages error:", error);
    return NextResponse.json({ error: "Failed to fetch SEO pages" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    if (!verifyTrustedOrigin(req)) {
      return NextResponse.json({ error: "Forbidden: Untrusted origin" }, { status: 403 });
    }
    const isMaster = await verifyMasterAdmin(req);
    if (!isMaster) {
      const isAdmin = await verifyAdmin(req);
      return NextResponse.json(
        { error: isAdmin ? "Forbidden: Master Admin access required" : "Unauthorized" },
        { status: isAdmin ? 403 : 401 }
      );
    }

    const body = await req.json();
    const pages: ServiceSeoPage[] = Array.isArray(body?.pages) ? body.pages : [];
    if (pages.length === 0) {
      return NextResponse.json({ error: "Invalid pages payload" }, { status: 400 });
    }

    await prisma.siteSetting.upsert({
      where: { key: SETTING_KEY },
      update: { value: pages as any },
      create: { key: SETTING_KEY, value: pages as any },
    });

    revalidatePath("/services");
    revalidatePath("/tours");
    revalidatePath("/sitemap.xml");
    pages.forEach((p) => {
      if (p.slug) {
        revalidatePath(`${p.routePrefix || "/services"}/${p.slug}`);
      }
    });

    return NextResponse.json({ success: true, count: pages.length });
  } catch (error) {
    console.error("PUT /api/admin/seo-pages error:", error);
    return NextResponse.json({ error: "Failed to save SEO pages" }, { status: 500 });
  }
}
