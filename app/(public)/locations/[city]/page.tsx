import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getSEOMetadata } from "@/lib/seo";
import { DEFAULT_LOCATIONS, isLocationIndexable } from "@/lib/locations-data";
import { getLocationBySlug, getMergedLocations } from "@/lib/locations-server";
import { getMergedServicePages } from "@/lib/service-pages-server";
import LocationLandingView from "@/components/shared/location-landing-view";
import { isToursEnabled } from "@/lib/feature-flags";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return DEFAULT_LOCATIONS.filter((l) => l.published && l.coverageStatus !== "NOT_SERVED").map(
    (l) => ({ city: l.slug })
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  const loc = await getLocationBySlug(city);

  if (!loc || !loc.published || loc.coverageStatus === "NOT_SERVED") {
    return getSEOMetadata({
      title: "Location Not Available",
      description: "Requested location page is not currently published.",
      path: `/locations/${city}`,
      noIndex: true,
    });
  }

  return getSEOMetadata({
    title: loc.seoTitle,
    description: loc.metaDescription,
    path: `/locations/${loc.slug}`,
    ogImage: loc.heroImage,
    keywords: [
      `Corporate Cab Service ${loc.city}`,
      `Car Rental ${loc.city}`,
      `Airport Transfer ${loc.city}`,
    ],
    noIndex: !isLocationIndexable(loc),
  });
}

export default async function LocationCityPage({ params }: PageProps) {
  const { city } = await params;
  const [allLocations, allServices] = await Promise.all([
    getMergedLocations(),
    getMergedServicePages(),
  ]);

  const loc = allLocations.find((l) => l.slug === city.toLowerCase().trim());
  if (!loc || !loc.published || loc.coverageStatus === "NOT_SERVED") {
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
    />
  );
}
