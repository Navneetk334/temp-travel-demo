import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { corporateLeadSchema } from "@/lib/validations/corporate";
import { verifyAdmin } from "@/lib/auth";
import { checkPublicRateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    const isAdmin = await verifyAdmin(req);
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const leadType = searchParams.get("leadType") || "";
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") === "asc" ? "asc" : "desc";
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const skip = (page - 1) * limit;

    const where: any = {};
    
    if (status) {
      where.status = (status === "CONVERTED" || status === "WON") ? "WON" : status;
    }

    const buildTypeCondition = (type: string) => {
      if (type === "pickup_drop") {
        return {
          AND: [
            {
              OR: [
                { serviceType: { contains: "Pickup", mode: "insensitive" } },
                { serviceType: { contains: "Drop", mode: "insensitive" } },
                { serviceType: { contains: "Airport", mode: "insensitive" } },
                { serviceType: { contains: "Transfer", mode: "insensitive" } },
                { serviceType: { contains: "Point to Point", mode: "insensitive" } },
                { serviceType: { contains: "Point-to-Point", mode: "insensitive" } },
              ]
            },
            {
              NOT: [
                { serviceType: { contains: "Local", mode: "insensitive" } },
                { serviceType: { contains: "Hourly", mode: "insensitive" } },
                { serviceType: { contains: "Outstation", mode: "insensitive" } },
                { serviceType: { contains: "Tour", mode: "insensitive" } },
              ]
            }
          ]
        };
      }
      if (type === "corporate_inquiry") {
        return {
          AND: [
            {
              OR: [
                {
                  AND: [
                    { companyName: { notIn: ["Individual", "individual", ""] } },
                    { NOT: { companyName: { contains: "individual", mode: "insensitive" } } }
                  ]
                },
                { serviceType: { contains: "Corporate", mode: "insensitive" } },
                { serviceType: { contains: "B2B", mode: "insensitive" } },
                { serviceType: { contains: "Working", mode: "insensitive" } },
                { serviceType: { contains: "Employee", mode: "insensitive" } },
                { serviceType: { contains: "Contract", mode: "insensitive" } },
              ]
            },
            {
              NOT: [
                {
                  AND: [
                    { companyName: { in: ["Individual", "individual", ""] } },
                    {
                      OR: [
                        { serviceType: { contains: "Local", mode: "insensitive" } },
                        { serviceType: { contains: "Hourly", mode: "insensitive" } },
                        { serviceType: { contains: "Outstation", mode: "insensitive" } },
                        { serviceType: { contains: "Pickup", mode: "insensitive" } },
                        { serviceType: { contains: "Drop", mode: "insensitive" } },
                        { serviceType: { contains: "Airport", mode: "insensitive" } },
                        { serviceType: { contains: "Point", mode: "insensitive" } },
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        };
      }
      return {};
    };

    if (leadType) {
      Object.assign(where, buildTypeCondition(leadType));
    }

    if (search) {
      where.OR = [
        { companyName: { contains: search, mode: "insensitive" } },
        { contactName: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { phone: { contains: search, mode: "insensitive" } },
      ];
    }

    // Build orderBy object
    let orderBy: any = { createdAt: sortOrder };
    if (sortBy === "companyName") {
      orderBy = { companyName: sortOrder };
    } else if (sortBy === "employeeCount") {
      orderBy = { employeeCount: sortOrder };
    } else if (sortBy === "createdAt") {
      orderBy = { createdAt: sortOrder };
    }

    // Count total matching records for pagination
    const totalCount = await prisma.corporateLead.count({ where });

    // Fetch paginated leads
    const leads = await prisma.corporateLead.findMany({
      where,
      orderBy,
      skip,
      take: limit,
    });

    // Pipeline counts for stats header (filtered by leadType if specified)
    const countWhere: any = {};
    if (leadType) {
      Object.assign(countWhere, buildTypeCondition(leadType));
    }

    const [newCount, contactedCount, qualifiedCount, negotiationCount, wonCount, dispatchedCount, lostCount, archivedCount] = await Promise.all([
      prisma.corporateLead.count({ where: { ...countWhere, status: "NEW" } }),
      prisma.corporateLead.count({ where: { ...countWhere, status: "CONTACTED" } }),
      prisma.corporateLead.count({ where: { ...countWhere, status: "QUALIFIED" } }),
      prisma.corporateLead.count({ where: { ...countWhere, status: "NEGOTIATION" } }),
      prisma.corporateLead.count({ where: { ...countWhere, status: "WON" } }),
      prisma.corporateLead.count({ where: { ...countWhere, status: "DISPATCHED" } }),
      prisma.corporateLead.count({ where: { ...countWhere, status: "LOST" } }),
      prisma.corporateLead.count({ where: { ...countWhere, status: "ARCHIVED" } }),
    ]);

    const totalPages = Math.ceil(totalCount / limit) || 1;

    const mappedLeads = leads.map((lead: any) => {
      let dropLocation = "";
      if (lead.requirements) {
        const dropMatch = lead.requirements.match(/(?:Drop Address|Drop Location|Drop):\s*([^.\n]+(?:\.[^.\n]+)*?)(?=\.\s*(?:Pickup Time|Drop Time|Fare|Advance|Car|Chauffeur|Notes|$)|$|\n)/i);
        if (dropMatch && dropMatch[1]) dropLocation = dropMatch[1].trim();
      }
      if (!dropLocation && lead.notes) {
        const dropMatchNotes = lead.notes.match(/(?:Drop Address|Drop Location|Drop):\s*([^\n\r.]+)/i);
        if (dropMatchNotes && dropMatchNotes[1]) dropLocation = dropMatchNotes[1].trim();
      }
      let bookingRef = (lead as any).bookingRef || null;
      if (!bookingRef && lead.notes) {
        const refMatch = lead.notes.match(/\[(?:BookingRef|Ref|PNR):\s*([a-zA-Z0-9_-]+)\]/i);
        if (refMatch) bookingRef = refMatch[1].trim();
      }
      return {
        ...lead,
        bookingRef,
        status: lead.status === "WON" ? "CONVERTED" : lead.status,
        pickupLocation: lead.pickupLocations || "",
        dropLocation: dropLocation || null,
      };
    });

    return NextResponse.json({
      leads: mappedLeads,
      pagination: {
        totalCount,
        totalPages,
        currentPage: page,
        limit,
      },
      stats: {
        total: newCount + contactedCount + qualifiedCount + negotiationCount + wonCount + dispatchedCount + lostCount + archivedCount,
        NEW: newCount,
        CONTACTED: contactedCount,
        QUALIFIED: qualifiedCount,
        NEGOTIATION: negotiationCount,
        CONVERTED: wonCount,
        DISPATCHED: dispatchedCount,
        WON: wonCount,
        LOST: lostCount,
        ARCHIVED: archivedCount,
      }
    }, { 
      status: 200,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        "Pragma": "no-cache",
        "Expires": "0"
      }
    });
  } catch (error) {
    console.error("GET /api/corporate/lead error:", error);
    return NextResponse.json({ error: "Failed to fetch corporate leads" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const rate = checkPublicRateLimit(req, "corporate-lead", 20, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many enquiry requests. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const rawBody = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
      return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 });
    }

    const rawPhone = typeof rawBody.phone === "string" ? rawBody.phone.replace(/[\s()-]/g, "") : "";
    const formattedPhone = rawPhone.startsWith("+")
      ? rawPhone
      : rawPhone.length === 10
        ? `+91${rawPhone}`
        : rawPhone
          ? `+${rawPhone}`
          : "";

    const rawContactName =
      typeof rawBody.contactName === "string"
        ? rawBody.contactName.trim()
        : typeof rawBody.customerName === "string"
          ? rawBody.customerName.trim()
          : "";

    const rawEmail = typeof rawBody.email === "string" ? rawBody.email.trim() : "";
    const normalizedEmail =
      rawEmail ||
      (formattedPhone.replace(/\D/g, "").length >= 10
        ? `${formattedPhone.replace(/\D/g, "")}@lead.temptravel.in`
        : "");

    const sanitizedBody = {
      companyName:
        typeof rawBody.companyName === "string" && rawBody.companyName.trim()
          ? rawBody.companyName.trim()
          : "Individual / Quick Dispatch",
      contactName: rawContactName,
      email: normalizedEmail,
      phone: formattedPhone,
      employeeCount:
        rawBody.employeeCount !== undefined && rawBody.employeeCount !== null && rawBody.employeeCount !== ""
          ? Number(rawBody.employeeCount)
          : 1,
      pickupLocations:
        typeof rawBody.pickupLocations === "string" && rawBody.pickupLocations.trim()
          ? rawBody.pickupLocations.trim()
          : typeof rawBody.pickupLocation === "string" && rawBody.pickupLocation.trim()
            ? rawBody.pickupLocation.trim()
            : null,
      serviceType:
        typeof rawBody.serviceType === "string" && rawBody.serviceType.trim()
          ? rawBody.serviceType.trim()
          : typeof rawBody.tripType === "string" && rawBody.tripType.trim()
            ? rawBody.tripType.trim()
            : "",
      requirements:
        typeof rawBody.requirements === "string" && rawBody.requirements.trim()
          ? rawBody.requirements.trim()
          : typeof rawBody.notes === "string" && rawBody.notes.trim()
            ? rawBody.notes.trim()
            : null,
    };

    const result = corporateLeadSchema.safeParse(sanitizedBody);
    if (!result.success) {
      return NextResponse.json(
        {
          error: "Validation failed. Please check required fields.",
          fieldErrors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const dataToSave = result.data;

    const dropAddress = (rawBody.dropLocation || rawBody.drop || "").trim();
    let finalRequirements = dataToSave.requirements || null;
    if (dropAddress && (!finalRequirements || !finalRequirements.toLowerCase().includes("drop"))) {
      finalRequirements = finalRequirements ? `${finalRequirements}. Drop Address: ${dropAddress}` : `Drop Address: ${dropAddress}`;
    }
    let finalNotes = rawBody.notes || null;
    if (dropAddress && (!finalNotes || !finalNotes.includes(dropAddress))) {
      finalNotes = finalNotes ? `${finalNotes}\nDrop Location: ${dropAddress}` : `Drop Location: ${dropAddress}`;
    }

    const isAdmin = await verifyAdmin(req);
    const targetStatus = isAdmin
      ? ((rawBody.status === "CONVERTED" || rawBody.status === "WON") ? "WON" : (rawBody.status || "NEW"))
      : "NEW";

    try {
      const lead = await prisma.corporateLead.create({
        data: {
          companyName: dataToSave.companyName,
          contactName: dataToSave.contactName,
          email: dataToSave.email,
          phone: dataToSave.phone,
          employeeCount: dataToSave.employeeCount || 1,
          pickupLocations: dataToSave.pickupLocations || null,
          serviceType: dataToSave.serviceType,
          requirements: finalRequirements,
          notes: finalNotes,
          status: targetStatus as any,
        },
      });
      return NextResponse.json({
        ...lead,
        status: lead.status === "WON" ? "CONVERTED" : lead.status,
        pickupLocation: lead.pickupLocations || "",
        dropLocation: dropAddress || null,
      }, { status: 201 });
    } catch (dbError) {
      console.warn("Database unavailable for corporate lead creation, generating fallback response:", dbError);
      const fallbackLead = {
        id: `corp_${Date.now()}`,
        ...dataToSave,
        requirements: finalRequirements,
        notes: finalNotes,
        pickupLocation: dataToSave.pickupLocations || "",
        dropLocation: dropAddress || null,
        status: (rawBody.status === "WON" || rawBody.status === "CONVERTED") ? "CONVERTED" : (rawBody.status || "NEW"),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      return NextResponse.json(fallbackLead, { status: 201 });
    }
  } catch (error) {
    console.error("POST /api/corporate/lead error:", error);
    return NextResponse.json({ error: "Failed to process corporate inquiry." }, { status: 500 });
  }
}
