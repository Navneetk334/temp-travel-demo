import React from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import TrackedCtaLink from "@/components/shared/tracked-cta-link";
import { ServiceSeoPage } from "@/lib/service-pages";
import { LocationSeoPage } from "@/lib/locations-data";
import { SITE_URL } from "@/lib/seo";
import {
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Car,
  MapPin,
  HelpCircle,
  Sparkles,
  FileCheck,
  Users,
} from "lucide-react";

interface ServiceLandingViewProps {
  page: ServiceSeoPage;
  relatedPages: ServiceSeoPage[];
  supportedLocations?: LocationSeoPage[];
}

export default function ServiceLandingView({
  page,
  relatedPages,
  supportedLocations = [],
}: ServiceLandingViewProps) {
  const fullUrl = `${SITE_URL}${page.routePrefix}/${page.slug}`;
  const whatsappText = encodeURIComponent(
    `Hi Temp Travel, I would like to enquire about ${page.title}.`
  );
  const whatsappUrl = `https://wa.me/917011729639?text=${whatsappText}`;

  const primaryCtaHref =
    page.ctaType === "CORPORATE"
      ? "/corporate-inquiry"
      : page.ctaType === "TOUR"
      ? "/tours"
      : "/#book-widget";

  const primaryCtaLabel =
    page.ctaType === "CORPORATE"
      ? "Request Corporate Quote"
      : page.ctaType === "TOUR"
      ? "Explore Tour Packages"
      : "Book Ride Now";

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": page.title,
    "description": page.metaDescription,
    "serviceType": page.title,
    "url": fullUrl,
    "areaServed": {
      "@type": "Country",
      "name": "India",
    },
    "provider": {
      "@type": "Organization",
      "name": "TEMP TRAVEL CAR RENTALS PVT LTD",
      "url": SITE_URL,
      "logo": `${SITE_URL}/images/logo.png`,
      "telephone": "+91-7011729639",
      "email": "sales@temptravel.co.in",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Plot No. 183, Kh No. 16/2, A-Block, Qutub Vihar PH-I",
        "addressLocality": "New Delhi",
        "addressRegion": "DL",
        "postalCode": "110071",
        "addressCountry": "IN",
      },
    },
  };

  const faqSchema =
    page.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": page.faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer,
            },
          })),
        }
      : null;

  const breadcrumbs = [
    page.routePrefix === "/tours"
      ? { label: "Tour Packages", path: "/tours" }
      : { label: "Services", path: "/services" },
    { label: page.title, path: `${page.routePrefix}/${page.slug}` },
  ];

  return (
    <main className="bg-background text-slate-100 min-h-screen">
      <JsonLd data={serviceSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* Hero Section */}
      <section className="relative bg-background border-b border-border pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-slate-950/90 to-slate-950 pointer-events-none" />
        <div className="relative z-10">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 pt-4 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{page.badge}</span>
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-50 leading-tight">
              {page.h1}
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {page.subtitle}
            </p>

            {/* Primary Conversion CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <TrackedCtaLink
                href={primaryCtaHref}
                eventName="service_primary_cta"
                label={page.slug}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </TrackedCtaLink>

              <TrackedCtaLink
                href="tel:+917011729639"
                eventName="click_tel"
                label={`tel_${page.slug}`}
                external
                className="inline-flex items-center gap-2 bg-surface hover:bg-white/10 border border-border text-slate-100 font-bold px-5 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>+91 70117 29639</span>
              </TrackedCtaLink>

              <TrackedCtaLink
                href={whatsappUrl}
                eventName="click_whatsapp"
                label={`wa_${page.slug}`}
                external
                className="inline-flex items-center gap-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold px-5 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </TrackedCtaLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden border border-border shadow-2xl">
              <Image
                src={page.heroImage || "/images/hero-cover.png"}
                alt={page.heroImageAlt || page.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Suitability */}
      <section className="py-16 border-b border-border bg-surface/30">
        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-50">
              Service Overview
            </h2>
            <p className="text-slate-300 leading-relaxed text-base">{page.overview}</p>

            <div className="pt-4">
              <h3 className="text-lg font-bold text-amber-400 mb-3">Key Benefits</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {page.benefits.map((benefit, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 bg-background/80 border border-border p-3.5 rounded-xl text-xs sm:text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 bg-background/80 border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <h2>Who This Service Is Suitable For</h2>
            </div>
            <ul className="space-y-3">
              {page.suitableFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-border flex flex-wrap gap-3">
              <Link
                href="/fleet"
                className="text-xs font-bold text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                <span>Explore Full Fleet</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/corporate-inquiry"
                className="text-xs font-bold text-slate-300 hover:text-amber-400 inline-flex items-center gap-1"
              >
                <span>Corporate Inquiry Form</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Options */}
      {page.vehicles.length > 0 && (
        <section className="py-16 border-b border-border bg-background">
          <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Fleet Options
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-50 mt-1">
                  Recommended Vehicles for {page.title}
                </h2>
              </div>
              <Link
                href="/fleet"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:underline"
              >
                <span>View All Fleet Models</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {page.vehicles.map((veh, idx) => (
                <div
                  key={idx}
                  className="bg-surface/60 border border-border rounded-2xl p-5 space-y-3 hover:border-amber-400/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <Car className="w-5 h-5 text-amber-400" />
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
                      {veh.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-100">{veh.name}</h3>
                  <div className="text-xs text-slate-400 font-semibold">{veh.capacity}</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{veh.idealFor}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Booking Process, Coverage, Pricing & Safety */}
      <section className="py-16 border-b border-border bg-surface/30">
        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking Process */}
          <div className="bg-background/80 border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-wider">
              <FileCheck className="w-4 h-4" />
              <h2>How to Book</h2>
            </div>
            <ol className="space-y-3">
              {page.bookingProcess.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="w-6 h-6 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Coverage, Pricing & Safety */}
          <div className="space-y-5">
            <div className="bg-background/80 border border-border rounded-2xl p-5 space-y-2">
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Coverage & Availability</span>
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">{page.coverage}</p>
            </div>

            <div className="bg-background/80 border border-border rounded-2xl p-5 space-y-2">
              <h2 className="text-base font-bold text-slate-100">Pricing & Quotation</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{page.pricingExplanation}</p>
            </div>

            <div className="bg-background/80 border border-border rounded-2xl p-5 space-y-2">
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Safety & Service Standards</span>
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">{page.safetyInfo}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      {page.faqs.length > 0 && (
        <section className="py-16 border-b border-border bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Frequently Asked Questions
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-50">
                {page.title} — FAQs
              </h2>
            </div>

            <div className="space-y-4">
              {page.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-surface/60 border border-border rounded-2xl p-5 space-y-2"
                >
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

      {/* Related Services + Bottom CTA */}
      <section className="py-16 bg-surface/30">
        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 space-y-12">
          {supportedLocations.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-slate-50">
                  Available Locations for {page.title}
                </h2>
                <Link href="/locations" className="text-xs font-bold text-amber-400 hover:underline">
                  All Locations &rarr;
                </Link>
              </div>
              <div className="flex flex-wrap gap-3">
                {supportedLocations.map((loc) => {
                  const hasCombo = loc.approvedServiceCombos.includes(page.slug);
                  const href = hasCombo
                    ? `/locations/${loc.slug}/${page.slug}`
                    : `/locations/${loc.slug}`;
                  return (
                    <Link
                      key={loc.slug}
                      href={href}
                      className="px-4 py-2.5 bg-background border border-border hover:border-amber-400/50 rounded-xl text-xs font-bold text-slate-200 hover:text-amber-400 transition-colors"
                    >
                      {page.title} in {loc.city}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {relatedPages.length > 0 && (
            <div className="space-y-5">
              <h2 className="text-xl font-extrabold text-slate-50">Related Travel & Mobility Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedPages.map((rel) => (
                  <Link
                    key={`${rel.routePrefix}-${rel.slug}`}
                    href={`${rel.routePrefix}/${rel.slug}`}
                    className="bg-background/90 border border-border hover:border-amber-400/50 rounded-2xl p-4 space-y-2 transition-colors group"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                      {rel.badge}
                    </div>
                    <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2">{rel.subtitle}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-950 border border-amber-500/30 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl font-black text-slate-50">
                Ready to Book {page.title}?
              </h2>
              <p className="text-sm text-slate-300">
                Speak directly with our 24/7 dispatch desk at +91 70117 29639 or submit an online booking/corporate quotation request.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <TrackedCtaLink
                href={primaryCtaHref}
                eventName="service_bottom_cta"
                label={page.slug}
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-colors"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </TrackedCtaLink>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-border text-slate-100 font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition-colors"
              >
                <span>Contact Desk</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
