import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { verifyAdmin, verifyMasterAdmin } from "@/lib/auth";
import { verifyTrustedOrigin } from "@/lib/csrf";
import { getAllBlogSeoExtensions, BlogSeoExtension } from "@/lib/blog-seo-extensions";

const SETTING_KEY = "blog_seo_extensions";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");
    const all = await getAllBlogSeoExtensions();
    if (slug) {
      return NextResponse.json({ extension: all[slug] || null });
    }
    return NextResponse.json({ extensions: all });
  } catch (error) {
    console.error("GET /api/admin/blog-seo error:", error);
    return NextResponse.json({ error: "Failed to load blog SEO extensions" }, { status: 500 });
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
    const ext = body?.extension as BlogSeoExtension | undefined;
    if (!ext || !ext.slug) {
      return NextResponse.json({ error: "Missing slug in extension payload" }, { status: 400 });
    }

    const all = await getAllBlogSeoExtensions();
    all[ext.slug] = ext;

    await prisma.siteSetting.upsert({
      where: { key: SETTING_KEY },
      update: { value: all as any },
      create: { key: SETTING_KEY, value: all as any },
    });

    revalidatePath("/blog");
    revalidatePath(`/blog/${ext.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ success: true, extension: ext });
  } catch (error) {
    console.error("PUT /api/admin/blog-seo error:", error);
    return NextResponse.json({ error: "Failed to save blog SEO extension" }, { status: 500 });
  }
}
