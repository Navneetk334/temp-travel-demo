import React from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import TrackedCtaLink from "@/components/shared/tracked-cta-link";
import { COVERAGE_LABELS, LocationSeoPage } from "@/lib/locations-data";
import { ServiceSeoPage } from "@/lib/service-pages";
import { SITE_URL } from "@/lib/seo";
import {
  MapPin,
  Plane,
  Building2,
  Car,
  Navigation,
  Phone,
  MessageCircle,
  ArrowRight,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  Compass,
} from "lucide-react";

interface LocationLandingViewProps {
  location: LocationSeoPage;
  supportedServices: ServiceSeoPage[];
  relatedLocations: LocationSeoPage[];
  relatedTours: ServiceSeoPage[];
  focusedService?: ServiceSeoPage | null;
}

export default function LocationLandingView({
  location,
  supportedServices,
  relatedLocations,
  relatedTours,
  focusedService = null,
}: LocationLandingViewProps) {
  const isCombo = Boolean(focusedService);
  const pageUrl = isCombo
    ? `${SITE_URL}/locations/${location.slug}/${focusedService!.slug}`
    : `${SITE_URL}/locations/${location.slug}`;

  const pageTitle = isCombo
    ? `${focusedService!.title} in ${location.city}`
    : location.h1;

  const whatsappText = encodeURIComponent(
    `Hi Temp Travel, I need ${focusedService ? focusedService.title : "car rental / corporate transport"} in ${location.city}.`
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": pageTitle,
    "serviceType": focusedService ? focusedService.title : "Corporate Transportation & Chauffeur Car Rental",
    "url": pageUrl,
    "areaServed": [location.city, location.state, ...location.businessDistricts],
    "description": isCombo ? focusedService!.overview : location.uniqueContent,
    "provider": {
      "@type": "Organization",
      "name": "TEMP TRAVEL CAR RENTALS PVT LTD",
      "url": SITE_URL,
      "logo": `${SITE_URL}/images/logo.png`,
      "telephone": "+91-7011729639",
      "email": "sales@temptravel.co.in",
    },
  };

  // Emit LocalBusiness ONLY if genuine verified local contact address exists (e.g. Delhi HQ)
  const localBusinessSchema =
    location.localContactDetails?.address
      ? {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": `TEMP TRAVEL CAR RENTALS PVT LTD — ${location.city}`,
          "url": pageUrl,
          "telephone": location.localContactDetails.phone || "+91-7011729639",
          "email": location.localContactDetails.email || "sales@temptravel.co.in",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": location.localContactDetails.address,
            "addressLocality": location.city,
            "addressRegion": location.state,
            "addressCountry": "IN",
          },
        }
      : null;

  const combinedFaqs = isCombo
    ? [...location.faqs, ...focusedService!.faqs.slice(0, 2)]
    : location.faqs;

  const faqSchema =
    combinedFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": combinedFaqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer,
            },
          })),
        }
      : null;

  const breadcrumbs = isCombo
    ? [
        { label: "Locations", path: "/locations" },
        { label: location.city, path: `/locations/${location.slug}` },
        { label: focusedService!.title, path: `/locations/${location.slug}/${focusedService!.slug}` },
      ]
    : [
        { label: "Locations", path: "/locations" },
        { label: location.city, path: `/locations/${location.slug}` },
      ];

  return (
    <main className="bg-background text-slate-100 min-h-screen">
      <JsonLd data={serviceSchema} />
      {localBusinessSchema && <JsonLd data={localBusinessSchema} />}
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* Hero */}
      <section className="relative bg-background border-b border-border pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-slate-950/90 to-slate-950 pointer-events-none" />
        <div className="relative z-10">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 pt-4 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{COVERAGE_LABELS[location.coverageStatus]}</span>
              </span>
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                {location.city}, {location.state}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-50 leading-tight">
              {pageTitle}
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {isCombo ? focusedService!.subtitle : location.metaDescription}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <TrackedCtaLink
                href={focusedService?.ctaType === "CORPORATE" ? "/corporate-inquiry" : "/#book-widget"}
                eventName="location_primary_cta"
                label={`${location.slug}_${focusedService?.slug || "hub"}`}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all"
              >
                <span>{focusedService?.ctaType === "CORPORATE" ? "Request Corporate Quote" : "Book Ride / Get Quote"}</span>
                <ArrowRight className="w-4 h-4" />
              </TrackedCtaLink>

              <TrackedCtaLink
                href="tel:+917011729639"
                eventName="click_tel"
                label={`tel_${location.slug}`}
                external
                className="inline-flex items-center gap-2 bg-surface hover:bg-white/10 border border-border text-slate-100 font-bold px-5 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>+91 70117 29639</span>
              </TrackedCtaLink>

              <TrackedCtaLink
                href={`https://wa.me/917011729639?text=${whatsappText}`}
                eventName="click_whatsapp"
                label={`wa_${location.slug}`}
                external
                className="inline-flex items-center gap-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold px-5 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </TrackedCtaLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden border border-border shadow-2xl">
              <Image
                src={(isCombo ? focusedService!.heroImage : location.heroImage) || "/images/hero-cover.png"}
                alt={location.heroImageAlt || `${location.city} car rental and corporate transport`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Local Overview, Transport Requirements & Availability Notes */}
      <section className="py-16 border-b border-border bg-surface/30">
        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-50">
              {isCombo
                ? `${focusedService!.title} Operations in ${location.city}`
                : `Mobility & Fleet Operations in ${location.city}`}
            </h2>
            <p className="text-slate-300 leading-relaxed text-base">{location.uniqueContent}</p>
            {isCombo && (
              <p className="text-slate-300 leading-relaxed text-base">{focusedService!.overview}</p>
            )}
            <div className="bg-background/80 border border-border rounded-2xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Local Transport &amp; Compliance Notes</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {location.localTransportRequirements}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-background/80 border border-border rounded-2xl p-6 space-y-3">
              <h2 className="text-base font-bold text-slate-100">
                Actual Coverage &amp; Availability
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {location.availabilityNotes}
              </p>
              {location.localContactDetails?.address ? (
                <div className="pt-3 border-t border-border text-xs text-slate-300 space-y-1">
                  <div className="font-bold text-amber-400 uppercase tracking-wider">Verified Head Office</div>
                  <div>{location.localContactDetails.address}</div>
                </div>
              ) : (
                <div className="pt-3 border-t border-border text-xs text-slate-400 space-y-1">
                  <div className="font-bold text-amber-400 uppercase tracking-wider">
                    {location.coverageStatus === "VERIFIED_PARTNER"
                      ? "Verified Local Fleet Partner Fulfilment"
                      : "Central Dispatch Coordination"}
                  </div>
                  <div>
                    Bookings in {location.city} are coordinated centrally by TEMP TRAVEL CAR RENTALS PVT LTD (New Delhi HQ: +91 70117 29639 | sales@temptravel.co.in) and fulfilled through verified local fleet partners, subject to advance vehicle availability confirmation.
                  </div>
                </div>
              )}
            </div>

            <div className="bg-background/80 border border-border rounded-2xl p-6 space-y-3">
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Car className="w-4 h-4 text-amber-400" />
                <span>Available Vehicle Categories</span>
              </h2>
              <ul className="space-y-2 text-sm text-slate-300">
                {location.availableVehicleCategories.map((vc, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{vc}</span>
                  </li>
                ))}
              </ul>
              <Link href="/fleet" className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:underline pt-1">
                <span>Browse Fleet Roster</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Airports, Business Districts, Pickup/Drop & Intercity Routes */}
      <section className="py-16 border-b border-border bg-background">
        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface/60 border border-border rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Plane className="w-4 h-4" />
              <span>Airports Served</span>
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {location.airports.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>

          <div className="bg-surface/60 border border-border rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              <span>Business Districts</span>
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {location.businessDistricts.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="bg-surface/60 border border-border rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Pickup &amp; Nearby Areas</span>
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {[...location.popularPickupDrop, ...location.nearbyAreas].map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="bg-surface/60 border border-border rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Navigation className="w-4 h-4" />
              <span>Intercity Routes</span>
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {location.intercityRoutes.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services in this Location */}
      <section className="py-16 border-b border-border bg-surface/30">
        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 space-y-8">
          <div className="space-y-1">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Available Offerings
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-50">
              Services Available in {location.city}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {supportedServices.map((srv) => {
              const hasComboPage = location.approvedServiceCombos.includes(srv.slug);
              const href = hasComboPage
                ? `/locations/${location.slug}/${srv.slug}`
                : `${srv.routePrefix}/${srv.slug}`;
              return (
                <Link
                  key={srv.slug}
                  href={href}
                  className="bg-background/90 border border-border hover:border-amber-400/50 rounded-2xl p-4 space-y-2 transition-colors group"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                    {hasComboPage ? `${location.city} Dedicated Guide` : srv.badge}
                  </div>
                  <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors">
                    {srv.title} {hasComboPage ? `in ${location.city}` : ""}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">{srv.subtitle}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {combinedFaqs.length > 0 && (
        <section className="py-16 border-b border-border bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-50 text-center">
              {location.city} Service FAQs
            </h2>
            <div className="space-y-4">
              {combinedFaqs.map((faq, idx) => (
                <div key={idx} className="bg-surface/60 border border-border rounded-2xl p-5 space-y-2">
                  <h3 className="text-base font-bold text-slate-100 flex items-start gap-2.5">
                    <HelpCircle className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed pl-6">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Tours & Locations */}
      <section className="py-16 bg-surface/30">
        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {relatedLocations.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-slate-50 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Nearby &amp; Connected Locations</span>
              </h2>
              <div className="flex flex-wrap gap-3">
                {relatedLocations.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/locations/${rel.slug}`}
                    className="px-4 py-2.5 bg-background border border-border hover:border-amber-400/50 rounded-xl text-xs font-bold text-slate-200 hover:text-amber-400 transition-colors"
                  >
                    {rel.city}, {rel.state}
                  </Link>
                ))}
                <Link
                  href="/locations"
                  className="px-4 py-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs font-bold text-amber-400 hover:bg-amber-500/20 transition-colors"
                >
                  All Locations Directory
                </Link>
              </div>
            </div>
          )}

          {relatedTours.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-slate-50 flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Popular Tour Packages from {location.city}</span>
              </h2>
              <div className="flex flex-wrap gap-3">
                {relatedTours.map((t) => (
                  <Link
                    key={t.slug}
                    href={`${t.routePrefix}/${t.slug}`}
                    className="px-4 py-2.5 bg-background border border-border hover:border-amber-400/50 rounded-xl text-xs font-bold text-slate-200 hover:text-amber-400 transition-colors"
                  >
                    {t.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
