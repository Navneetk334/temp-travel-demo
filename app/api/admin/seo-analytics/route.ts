import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyAdmin, verifyMasterAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const isMaster = await verifyMasterAdmin(req);
    if (!isMaster) {
      const isAdmin = await verifyAdmin(req);
      return NextResponse.json(
        { error: isAdmin ? "Forbidden: Master Admin access required" : "Unauthorized" },
        { status: isAdmin ? 403 : 401 }
      );
    }

    const now = new Date();
    const d7 = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const d30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const d90 = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

    const [rentalLeads, corporateLeads, contactLeads, bookings] = await Promise.all([
      prisma.rentalLead.findMany({
        where: { createdAt: { gte: d90 } },
        select: { status: true, tripType: true, pickupLocation: true, createdAt: true },
      }),
      prisma.corporateLead.findMany({
        where: { createdAt: { gte: d90 } },
        select: { status: true, serviceType: true, pickupLocations: true, createdAt: true },
      }),
      prisma.contactLead.findMany({
        where: { createdAt: { gte: d90 } },
        select: { status: true, subject: true, createdAt: true },
      }),
      prisma.booking.findMany({
        where: { createdAt: { gte: d90 } },
        select: { status: true, type: true, pickupLocation: true, createdAt: true },
      }),
    ]);

    const qualifiedStatuses = new Set(["QUALIFIED", "CONVERTED", "DISPATCHED"]);
    const confirmedBookingStatuses = new Set([
      "CONFIRMED",
      "DRIVER_ASSIGNED",
      "VEHICLE_ASSIGNED",
      "IN_PROGRESS",
      "IN_TRANSIT",
      "COMPLETED",
    ]);

    const summarizeWindow = (since: Date) => {
      const r = rentalLeads.filter((x) => x.createdAt >= since);
      const c = corporateLeads.filter((x) => x.createdAt >= since);
      const ct = contactLeads.filter((x) => x.createdAt >= since);
      const b = bookings.filter((x) => x.createdAt >= since);

      const totalEnquiries = r.length + c.length + ct.length;
      const qualifiedLeads =
        r.filter((x) => qualifiedStatuses.has(x.status)).length +
        c.filter((x) => qualifiedStatuses.has(x.status)).length +
        ct.filter((x) => qualifiedStatuses.has(x.status)).length;
      const confirmedBookings = b.filter((x) => confirmedBookingStatuses.has(x.status)).length;
      const conversionRate =
        totalEnquiries > 0 ? Number(((confirmedBookings / totalEnquiries) * 100).toFixed(1)) : 0;

      return {
        totalEnquiries,
        rentalEnquiries: r.length,
        corporateEnquiries: c.length,
        contactEnquiries: ct.length,
        qualifiedLeads,
        confirmedBookings,
        conversionRate,
      };
    };

    // Service-wise breakdown (90d)
    const serviceBreakdown: Record<string, number> = {};
    rentalLeads.forEach((l) => {
      const key = l.tripType || "Rental / Cab Enquiry";
      serviceBreakdown[key] = (serviceBreakdown[key] || 0) + 1;
    });
    corporateLeads.forEach((l) => {
      const key = l.serviceType || "Corporate Transportation";
      serviceBreakdown[key] = (serviceBreakdown[key] || 0) + 1;
    });
    contactLeads.forEach((l) => {
      const key = l.subject || "General Contact";
      serviceBreakdown[key] = (serviceBreakdown[key] || 0) + 1;
    });

    // Location-wise breakdown (90d, matched from pickup location text)
    const cityBuckets = ["Delhi", "Gurugram", "Noida", "Mumbai", "Pune", "Bengaluru", "Jaipur"];
    const locationBreakdown: Record<string, number> = {};
    const countCity = (text?: string | null) => {
      const lower = (text || "").toLowerCase();
      if (!lower) return;
      for (const city of cityBuckets) {
        if (lower.includes(city.toLowerCase()) || (city === "Bengaluru" && lower.includes("bangalore"))) {
          locationBreakdown[city] = (locationBreakdown[city] || 0) + 1;
          return;
        }
      }
      locationBreakdown["Other / Unspecified"] = (locationBreakdown["Other / Unspecified"] || 0) + 1;
    };
    rentalLeads.forEach((l) => countCity(l.pickupLocation));
    corporateLeads.forEach((l) => countCity(l.pickupLocations));
    bookings.forEach((b) => countCity(b.pickupLocation));

    return NextResponse.json({
      integrations: {
        ga4MeasurementConfigured: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
        gtmConfigured: Boolean(process.env.NEXT_PUBLIC_GTM_ID),
        gscVerificationConfigured: Boolean(process.env.NEXT_PUBLIC_GSC_VERIFICATION),
        ga4ReportingApiConnected: Boolean(
          process.env.GA4_PROPERTY_ID &&
            process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
            process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
        ),
        gscReportingApiConnected: Boolean(
          process.env.GSC_SITE_URL &&
            process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
            process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
        ),
      },
      firstPartyCrm: {
        weekly: summarizeWindow(d7),
        monthly: summarizeWindow(d30),
        ninetyDays: summarizeWindow(d90),
        serviceBreakdown: Object.entries(serviceBreakdown)
          .map(([service, count]) => ({ service, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 10),
        locationBreakdown: Object.entries(locationBreakdown)
          .map(([location, count]) => ({ location, count }))
          .sort((a, b) => b.count - a.count),
      },
    });
  } catch (error) {
    console.error("GET /api/admin/seo-analytics error:", error);
    return NextResponse.json({ error: "Failed to load SEO analytics" }, { status: 500 });
  }
}
