import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { verifyAdmin, verifyMasterAdmin } from "@/lib/auth";
import { verifyTrustedOrigin } from "@/lib/csrf";
import { getMergedLocations } from "@/lib/locations-server";
import { LocationSeoPage } from "@/lib/locations-data";

const SETTING_KEY = "pan_india_locations";

export async function GET(req: NextRequest) {
  try {
    const isAdmin = await verifyAdmin(req);
    const locations = await getMergedLocations();
    if (isAdmin) {
      return NextResponse.json({ locations });
    }
    return NextResponse.json({
      locations: locations.filter((l) => l.published && l.coverageStatus !== "NOT_SERVED"),
    });
  } catch (error) {
    console.error("GET /api/admin/locations error:", error);
    return NextResponse.json({ error: "Failed to fetch locations" }, { status: 500 });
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
    const locations: LocationSeoPage[] = Array.isArray(body?.locations) ? body.locations : [];
    if (locations.length === 0) {
      return NextResponse.json({ error: "Invalid locations payload" }, { status: 400 });
    }

    await prisma.siteSetting.upsert({
      where: { key: SETTING_KEY },
      update: { value: locations as any },
      create: { key: SETTING_KEY, value: locations as any },
    });

    revalidatePath("/locations");
    revalidatePath("/services");
    revalidatePath("/sitemap.xml");
    locations.forEach((loc) => {
      if (loc.slug) {
        revalidatePath(`/locations/${loc.slug}`);
        (loc.approvedServiceCombos || []).forEach((srv) => {
          revalidatePath(`/locations/${loc.slug}/${srv}`);
        });
      }
    });

    return NextResponse.json({ success: true, count: locations.length });
  } catch (error) {
    console.error("PUT /api/admin/locations error:", error);
    return NextResponse.json({ error: "Failed to save locations" }, { status: 500 });
  }
}
