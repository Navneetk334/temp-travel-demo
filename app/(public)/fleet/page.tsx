import React, { Suspense } from "react";
import { Sparkles } from "lucide-react";
import prisma from "@/lib/prisma";
import Breadcrumbs from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import FleetClient, { FleetVehicle } from "@/components/shared/fleet-client";

export const revalidate = 60;

async function getInitialFleet(): Promise<FleetVehicle[]> {
  try {
    const dbVehicles = await prisma.fleetVehicle.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: true },
    });

    return dbVehicles.map((v) => {
      let meta: Record<string, any> = {};
      if (v.vehicleType && v.vehicleType.startsWith("{")) {
        try {
          meta = JSON.parse(v.vehicleType);
        } catch {
          // ignore invalid JSON metadata
        }
      }

      return {
        id: v.id,
        make: v.make,
        model: v.model,
        registrationNumber: v.registrationNumber,
        categoryName: v.category?.name || "Sedan",
        vehicleClass: v.subCategory || "Executive",
        subCategory: v.subCategory || "Executive",
        capacity: v.capacity || 4,
        fuelType: v.fuelType || "Diesel",
        transmission: v.transmission || "MANUAL",
        perKmRate: Number(v.perKmRate) || 15,
        perHourRate: Number(meta.perHourRate) || Number(v.extraHrRate) || 150,
        baseDailyRate: Number(v.baseDailyRate) || 3000,
        driverAllowance: Number(meta.driverAllowance) || 500,
        nightAllowance: Number(meta.nightAllowance) || 300,
        imageUrl: v.imageUrl || undefined,
        isFeatured: v.isFeatured ?? false,
        status: v.status || "AVAILABLE",
      };
    });
  } catch (error) {
    console.error("SSR Fleet fetch error:", error);
    return [];
  }
}

export default async function FleetPage() {
  const initialVehicles = await getInitialFleet();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Commercial & Luxury Fleet Showcase | TEMP TRAVEL CAR RENTALS PVT LTD",
    description:
      "Explore our curated commercial fleet of executive sedans, SUVs, and group vehicles with verified chauffeurs and all-India permits.",
    url: "https://www.temptravel.co.in/fleet",
    provider: {
      "@type": "Organization",
      name: "TEMP TRAVEL CAR RENTALS PVT LTD",
      url: "https://www.temptravel.co.in",
    },
  };

  return (
    <div className="bg-background min-h-screen text-slate-100 pt-32 sm:pt-36 lg:pt-40 pb-20 px-4 sm:px-8 lg:px-12 xl:px-16">
      <JsonLd data={collectionSchema} />
      <div className="max-w-[1750px] mx-auto space-y-12">
        <Breadcrumbs items={[{ label: "Fleet", path: "/fleet" }]} />

        {/* Server-Rendered Header Title & Intro Copy */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 rounded-full text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Commercial Permit &amp; Verified Chauffeurs</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-50">
            Our Commercial Fleet Showcase
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm">
            Explore our curated fleet of executive Sedans and spacious SUVs, meticulously maintained with commercial permits and trained chauffeurs for corporate travel, airport transfers, and outstation journeys.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="text-center py-12 text-xs text-slate-400">
              Loading Fleet Showcase...
            </div>
          }
        >
          <FleetClient initialVehicles={initialVehicles} />
        </Suspense>
      </div>
    </div>
  );
}
