import React from "react";
import Link from "next/link";
import { getSEOMetadata, SITE_URL } from "@/lib/seo";
import { COVERAGE_LABELS } from "@/lib/locations-data";
import { getMergedLocations } from "@/lib/locations-server";
import Breadcrumbs from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { MapPin, Plane, Building2, ArrowRight, Phone, Sparkles } from "lucide-react";

export const revalidate = 60;

export const metadata = getSEOMetadata({
  title: "PAN-India Service Locations | Corporate Cabs & Car Rentals by City",
  description:
    "Explore verified service locations of TEMP TRAVEL CAR RENTALS PVT LTD across India for corporate transportation, employee pickup & drop, airport transfers, and outstation cabs.",
  path: "/locations",
  keywords: [
    "Temp Travel locations India",
    "Corporate cab service cities India",
    "Car rental with driver by city",
  ],
});

export default async function LocationsDirectoryPage() {
  const allLocations = await getMergedLocations();
  const activeLocations = allLocations.filter(
    (l) => l.published && l.coverageStatus !== "NOT_SERVED"
  );

  const regions = Array.from(new Set(activeLocations.map((l) => l.region)));

  const directorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "TEMP TRAVEL CAR RENTALS PVT LTD — PAN-India Locations",
    "url": `${SITE_URL}/locations`,
    "description":
      "Directory of active corporate transportation, airport transfer, and car rental service locations.",
  };

  return (
    <main className="bg-background text-slate-100 min-h-screen">
      <JsonLd data={directorySchema} />

      <section className="relative bg-background border-b border-border pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="relative z-10">
          <Breadcrumbs items={[{ label: "Locations", path: "/locations" }]} />
        </div>

        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 text-center space-y-5 relative z-10 pt-4">
          <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PAN-India Mobility Network</span>
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-50">
            Active Service <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500">Locations</span>
          </h1>
          <p className="text-slate-300 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Explore our verified operational hubs and approved partner cities for corporate transportation, employee pickup &amp; drop, airport transfers, and outstation rentals.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1750px] mx-auto space-y-12">
        {regions.map((region) => {
          const cities = activeLocations.filter((l) => l.region === region);
          return (
            <div key={region} className="space-y-6">
              <div className="border-b border-border pb-3 flex items-center justify-between">
                <h2 className="text-2xl font-extrabold text-slate-50 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-amber-400" />
                  <span>{region}</span>
                </h2>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {cities.length} {cities.length === 1 ? "City" : "Cities"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cities.map((loc) => (
                  <div
                    key={loc.slug}
                    className="bg-surface/60 border border-border hover:border-amber-400/50 rounded-2xl p-6 flex flex-col justify-between space-y-4 transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          {COVERAGE_LABELS[loc.coverageStatus]}
                        </span>
                        <span className="text-xs text-slate-400 font-semibold">{loc.state}</span>
                      </div>

                      <h3 className="text-2xl font-black text-slate-50">{loc.city}</h3>
                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                        {loc.uniqueContent}
                      </p>

                      {loc.airports.length > 0 && (
                        <div className="text-xs text-slate-400 flex items-start gap-2 pt-1">
                          <Plane className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>{loc.airports[0]}</span>
                        </div>
                      )}

                      {loc.businessDistricts.length > 0 && (
                        <div className="text-xs text-slate-400 flex items-start gap-2">
                          <Building2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">
                            {loc.businessDistricts.slice(0, 3).join(", ")}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-border flex items-center justify-between">
                      <Link
                        href={`/locations/${loc.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-black text-amber-400 hover:underline uppercase tracking-wider"
                      >
                        <span>View {loc.city} Services</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[11px] text-slate-400">
                        {loc.supportedServices.length} Services
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* On-Request / Corporate Expansion Notice */}
        <div className="bg-surface/60 border border-border rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl font-extrabold text-slate-50">
              Need Corporate or Tour Mobility in Another Indian City?
            </h2>
            <p className="text-sm text-slate-300">
              Additional metropolitan and industrial hubs are available on advance corporate or tour request. Speak with our dispatch team to confirm vehicle availability in your city.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="tel:+917011729639"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+91 70117 29639</span>
            </a>
            <Link
              href="/corporate-inquiry"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-border text-slate-100 font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition-colors"
            >
              <span>Corporate Inquiry</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
