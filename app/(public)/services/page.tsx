import React from "react";
import { getSEOMetadata } from "@/lib/seo";
import { isToursEnabled } from "@/lib/feature-flags";
import Breadcrumbs from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import Link from "next/link";
import Image from "next/image";
import { DEFAULT_SERVICE_PAGES } from "@/lib/service-pages";
import { 
  Building2, 
  Clock, 
  Plane, 
  MapPin, 
  Compass, 
  Globe, 
  Settings, 
  ArrowUpRight, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2 
} from "lucide-react";

export const metadata = getSEOMetadata({
  title: "Our Services - Corporate Cabs, Airport Transfers & Holiday Tours",
  description: "Browse premium transit services from TEMP TRAVEL. We offer corporate logistics, employee transit, local car rentals, outstation trips, and custom domestic/international holiday packages.",
  path: "/services",
});

export default function ServicesPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Car Rental & Corporate Transit Services",
    "areaServed": {
      "@type": "Country",
      "name": "India"
    },
    "provider": {
      "@type": "Organization",
      "name": "TEMP TRAVEL CAR RENTALS PVT LTD",
      "url": "https://www.temptravel.co.in",
      "logo": "https://www.temptravel.co.in/images/logo.png",
      "telephone": "+91-7011729639",
      "email": "sales@temptravel.co.in",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Plot No. 183, Kh No. 16/2, A-Block, Qutub Vihar PH-I",
        "addressLocality": "New Delhi",
        "addressRegion": "DL",
        "postalCode": "110071",
        "addressCountry": "IN"
      }
    }
  };

  const breadcrumbsList = [
    { label: "Services", path: "/services" },
  ];

  const services = [
    {
      id: "1",
      title: "Corporate Transportation",
      category: "B2B Transit & Roster Planning",
      image: "/images/services/corporate-transportation.webp",
      icon: Building2,
      accentBorder: "border-amber-400/40 hover:border-amber-400",
      accentGlow: "from-amber-500/20 to-transparent",
      badge: "CORPORATE SLA READY",
      description: "End-to-end employee transit roster planning, executive rides, and custom logistics solutions for enterprise clients.",
      features: ["24/7 Command Center support", "Verified commercial permit fleet", "Automated monthly invoice audits"],
      ctaText: "Explore Corporate Mobility",
      ctaLink: "/services/corporate-transportation"
    },
    {
      id: "2",
      title: "Pickup & Drop",
      category: "Shift Commute & Cabs",
      image: "/images/services/employee-commutes.webp",
      icon: Clock,
      accentBorder: "border-blue-400/40 hover:border-blue-400",
      accentGlow: "from-blue-500/20 to-transparent",
      badge: "24/7 SHIFT DISPATCH",
      description: "Optimized route planning, bulk shift schedules, and safety-audited cab operations for individual and corporate staff commutes.",
      features: ["Real-time GPS tracking logs", "Late-night security escort protocols", "Roster optimization & fuel savings"],
      ctaText: "Explore Pickup & Drop",
      ctaLink: "/services/employee-pickup-drop"
    },
    {
      id: "3",
      title: "Airport Transfer",
      category: "Metropolitan Terminal Transit",
      image: "/images/services/airport-transfers.webp",
      icon: Plane,
      accentBorder: "border-cyan-400/40 hover:border-cyan-400",
      accentGlow: "from-cyan-500/20 to-transparent",
      badge: "FLIGHT SYNCED",
      description: "Timely airport pick-ups and drops at major metropolitan terminals with flight delay monitoring systems.",
      features: ["Complimentary flight tracking adjust", "Paging/meet-and-greet on request", "Fixed, transparent pricing models"],
      ctaText: "Explore Airport Transfers",
      ctaLink: "/services/airport-transfers"
    },
    {
      id: "4",
      title: "Local Car Rentals",
      category: "Chauffeur Hourly Packages",
      image: "/images/services/local-rentals.webp",
      icon: Clock,
      accentBorder: "border-emerald-400/40 hover:border-emerald-400",
      accentGlow: "from-emerald-500/20 to-transparent",
      badge: "HOURLY SLABS",
      description: "Chauffeur-driven local hourly packages (e.g. 8 Hrs / 80 Kms) for city shopping, business meetings, and event travels.",
      features: ["Choose hatchbacks, sedans, or SUVs", "Professional driver navigations", "Flexible extra hour/km billing"],
      ctaText: "Explore Local Rentals",
      ctaLink: "/services/local-car-rentals"
    },
    {
      id: "5",
      title: "Outstation Car Rentals",
      category: "One-Way & Round Trips",
      image: "/images/services/outstation-cabs.webp",
      icon: MapPin,
      accentBorder: "border-purple-400/40 hover:border-purple-400",
      accentGlow: "from-purple-500/20 to-transparent",
      badge: "STATE PERMIT INCLUDED",
      description: "Comfortable commercial vehicles with outstation licenses for intercity business trips, family trips, and weekend getaways.",
      features: ["One-way and round-trip routes", "Verified highway-trained drivers", "Toll/permit inclusive options"],
      ctaText: "Explore Outstation Cabs",
      ctaLink: "/services/outstation-car-rentals"
    },
    {
      id: "6",
      title: "Domestic Tour Packages",
      category: "Indian Destinations & Trails",
      image: "/images/services/domestic-tours.webp",
      icon: Compass,
      accentBorder: "border-rose-400/40 hover:border-rose-400",
      accentGlow: "from-rose-500/20 to-transparent",
      badge: "CURATED TOURS",
      description: "Curated domestic holiday itineraries covering hill stations, beaches, heritage spots, and pilgrimage trails across India.",
      features: ["Includes transport, stay, and breakfast", "Flexible itinerary alterations", "Local sightseeing guides included"],
      ctaText: "Explore Domestic Tours",
      ctaLink: "/tours/domestic-tour-packages"
    },
    {
      id: "7",
      title: "International Tour Packages",
      category: "Global Destinations & Flights",
      image: "/images/services/international-tours.webp",
      icon: Globe,
      accentBorder: "border-indigo-400/40 hover:border-indigo-400",
      accentGlow: "from-indigo-500/20 to-transparent",
      badge: "FLIGHTS & HOTELS",
      description: "Premium international tour itineraries covering popular destinations with flights, luxury hotels, and local ground transfers.",
      features: ["Visa and insurance documentation assist", "Handpicked 4-star and 5-star hotels", "Bilingual tour guides"],
      ctaText: "Explore International Tours",
      ctaLink: "/tours/international-tour-packages"
    },
    {
      id: "8",
      title: "Customized Travel Solution",
      category: "VIP & Group Bus Hire",
      image: "/images/services/customized-travel.webp",
      icon: Settings,
      accentBorder: "border-amber-300/40 hover:border-amber-300",
      accentGlow: "from-amber-400/20 to-transparent",
      badge: "BESPOKE FLEET",
      description: "Tailor-made itineraries, VIP event fleets, and bespoke transport packages designed to meet your specific travel ideas.",
      features: ["Dedicated tour desk counselor", "Custom hotel and transport configs", "Group travel and bus coach hires"],
      ctaText: "Explore Custom Packages",
      ctaLink: "/tours/customized-travel-packages"
    }
  ];

  return (
    <>
      <JsonLd data={serviceSchema} />

      <div className="bg-background text-slate-100 min-h-screen">
        {/* Combined Page Header & Breadcrumbs Section */}
        <section className="relative bg-background overflow-hidden border-b border-border pb-16">
          <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-slate-950 to-slate-950 pointer-events-none" />
          
          <div className="relative z-10">
            <Breadcrumbs items={breadcrumbsList} />
          </div>

          <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 text-center space-y-6 relative z-10 pt-4">
            <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.3em] text-amber-400 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Fleet & Tour Offerings</span>
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-50">
              Corporate & Leisure <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">Transit Offerings</span>
            </h1>
            <p className="text-slate-300 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed font-medium">
              Explore our comprehensive range of commercial fleet rentals, daily employee shuttles, airport transit transfers, and customized holiday packages.
            </p>
          </div>
        </section>

        {/* Services Bento Grid */}
        <section className="py-20 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1750px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {services
            .filter((item) => isToursEnabled || !item.ctaLink.startsWith("/tours"))
            .map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className={`group bg-surface/60 backdrop-blur-xl border rounded-3xl p-6 transition-all duration-500 shadow-2xl relative overflow-hidden flex flex-col justify-between h-full hover:-translate-y-2.5 ${item.accentBorder}`}
              >
                {/* Radial Accent Glow */}
                <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${item.accentGlow} rounded-full blur-3xl pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="space-y-4 relative z-10 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header Badge */}
                    <div className="flex justify-between items-center mb-3">
                      <div className="p-2.5 rounded-xl bg-background border border-border text-amber-400 group-hover:border-amber-400/40 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
                        {item.badge}
                      </span>
                    </div>

                    {/* Service Image Banner */}
                    <div className="relative h-44 w-full rounded-2xl overflow-hidden border border-border my-3">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-3 text-[10px] font-mono text-slate-300 uppercase tracking-widest">
                        {item.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-slate-50 group-hover:text-amber-400 transition-colors">{item.title}</h3>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed min-h-[48px]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Always-Visible Specifications & Inclusions List */}
                  <div className="space-y-2 pt-3 border-t border-border my-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Included Specs</span>
                    {item.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-[11px] text-slate-200 bg-background/90 p-2.5 rounded-lg border border-border group-hover:border-border transition-colors">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button at Bottom */}
                <div className="pt-4 relative z-10">
                  <Link
                    href={item.ctaLink}
                    className="flex items-center justify-between w-full bg-background hover:bg-amber-400 hover:text-slate-950 border border-border px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 group/btn shadow-lg"
                  >
                    <span>{item.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4 text-amber-400 group-hover/btn:text-slate-950 transition-colors" />
                  </Link>
                </div>
              </div>
            );
          })}
        </section>

        {/* Specialized Services Directory */}
        <section className="pb-20 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1750px] mx-auto space-y-6">
          <div className="border-t border-border pt-12 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Dedicated Service Guides
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-50">
              All Specialized Mobility &amp; Tour Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DEFAULT_SERVICE_PAGES.filter((p) => p.published).map((sp) => (
              <Link
                key={`${sp.routePrefix}-${sp.slug}`}
                href={`${sp.routePrefix}/${sp.slug}`}
                className="bg-surface/60 border border-border hover:border-amber-400/50 rounded-2xl p-4 space-y-1.5 transition-all group"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  {sp.badge}
                </div>
                <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors flex items-center justify-between gap-2">
                  <span>{sp.title}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-amber-400" />
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2">{sp.subtitle}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

