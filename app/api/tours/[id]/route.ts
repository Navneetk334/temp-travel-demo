import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { tourPackageSchema } from "@/lib/validations/tour";
import { verifyAdmin } from "@/lib/auth";
import { verifyTrustedOrigin } from "@/lib/csrf";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(
  req: NextRequest,
  { params }: RouteParams
) {
  const { id } = await params;
  try {
    const tour = await prisma.tourPackage.findUnique({
      where: { id: id },
      include: {
        category: true,
      },
    });

    if (!tour) {
      return NextResponse.json({ error: "Tour package not found" }, { status: 404 });
    }

    return NextResponse.json(tour, { status: 200 });
  } catch (error) {
    console.error(`GET /api/tours/${id} error:`, error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: RouteParams
) {
  const { id } = await params;
  try {
    if (!verifyTrustedOrigin(req)) {
      return NextResponse.json({ error: "Forbidden: Untrusted origin" }, { status: 403 });
    }
    const isAdmin = await verifyAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const body = await req.json();
    const result = tourPackageSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten() }, { status: 400 });
    }

    const existing = await prisma.tourPackage.findFirst({
      where: { 
        slug: result.data.slug,
        id: { not: id } 
      },
    });
    if (existing) {
      return NextResponse.json({ error: "Tour slug already exists" }, { status: 400 });
    }

    const updated = await prisma.tourPackage.update({
      where: { id: id },
      data: {
        ...result.data,
        basePrice: result.data.basePrice.toString(),
        offerPrice: result.data.offerPrice ? result.data.offerPrice.toString() : null,
        itinerary: result.data.itinerary as any,
      },
      include: {
        category: true,
      }
    });

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error(`PUT /api/tours/${id} error:`, error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: RouteParams
) {
  const { id } = await params;
  try {
    if (!verifyTrustedOrigin(req)) {
      return NextResponse.json({ error: "Forbidden: Untrusted origin" }, { status: 403 });
    }
    const isAdmin = await verifyAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const bookingsCount = await prisma.booking.count({
      where: { tourPackageId: id },
    });

    if (bookingsCount > 0) {
      return NextResponse.json(
        { error: "Cannot delete package with active bookings. Archive it instead." },
        { status: 400 }
      );
    }

    await prisma.tourPackage.delete({
      where: { id: id },
    });

    return NextResponse.json({ message: "Tour package deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error(`DELETE /api/tours/${id} error:`, error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
