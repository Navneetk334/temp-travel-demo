import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getSEOMetadata } from "@/lib/seo";
import { DEFAULT_LOCATIONS, isLocationIndexable } from "@/lib/locations-data";
import { getMergedLocations } from "@/lib/locations-server";
import { getMergedServicePages } from "@/lib/service-pages-server";
import LocationLandingView from "@/components/shared/location-landing-view";
import { isToursEnabled } from "@/lib/feature-flags";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ city: string; service: string }>;
}

export async function generateStaticParams() {
  const combos: { city: string; service: string }[] = [];
  DEFAULT_LOCATIONS.filter((l) => isLocationIndexable(l)).forEach((loc) => {
    (loc.approvedServiceCombos || []).forEach((srv) => {
      combos.push({ city: loc.slug, service: srv });
    });
  });
  return combos;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city, service } = await params;
  const [allLocations, allServices] = await Promise.all([
    getMergedLocations(),
    getMergedServicePages(),
  ]);

  const loc = allLocations.find((l) => l.slug === city.toLowerCase().trim());
  const srv = allServices.find((s) => s.slug === service.toLowerCase().trim() && s.published);

  if (
    !loc ||
    !srv ||
    !loc.published ||
    loc.coverageStatus === "NOT_SERVED" ||
    !loc.approvedServiceCombos.includes(srv.slug)
  ) {
    return getSEOMetadata({
      title: "Service Location Not Available",
      description: "Requested location service combination is not available.",
      path: `/locations/${city}/${service}`,
      noIndex: true,
    });
  }

  return getSEOMetadata({
    title: `${srv.title} in ${loc.city} (${loc.state})`,
    description: `Book ${srv.title.toLowerCase()} in ${loc.city} serving ${loc.businessDistricts.slice(0, 2).join(", ")} and ${loc.airports[0] || loc.city}. Verified chauffeurs & GST billing.`,
    path: `/locations/${loc.slug}/${srv.slug}`,
    ogImage: srv.heroImage || loc.heroImage,
    keywords: [`${srv.primaryKeyword} ${loc.city}`, `${srv.title} ${loc.city}`],
    noIndex: !isLocationIndexable(loc) || srv.noIndex,
  });
}

export default async function LocationServiceComboPage({ params }: PageProps) {
  const { city, service } = await params;
  const [allLocations, allServices] = await Promise.all([
    getMergedLocations(),
    getMergedServicePages(),
  ]);

  const loc = allLocations.find((l) => l.slug === city.toLowerCase().trim());
  const srv = allServices.find((s) => s.slug === service.toLowerCase().trim() && s.published);

  if (
    !loc ||
    !srv ||
    !loc.published ||
    loc.coverageStatus === "NOT_SERVED" ||
    !loc.approvedServiceCombos.includes(srv.slug)
  ) {
    notFound();
  }

  const supportedServices = allServices.filter(
    (s) => s.published && loc.supportedServices.includes(s.slug)
  );
  const relatedLocations = allLocations.filter(
    (l) => l.published && l.coverageStatus !== "NOT_SERVED" && loc.relatedLocationSlugs.includes(l.slug)
  );
  const relatedTours = isToursEnabled
    ? allServices.filter(
        (s) => s.published && s.routePrefix === "/tours" && loc.relatedTourSlugs.includes(s.slug)
      )
    : [];

  return (
    <LocationLandingView
      location={loc}
      supportedServices={supportedServices}
      relatedLocations={relatedLocations}
      relatedTours={relatedTours}
      focusedService={srv}
    />
  );
}
