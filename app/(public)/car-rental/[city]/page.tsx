import { notFound, permanentRedirect } from "next/navigation";
import { Metadata } from "next";
import { getSEOMetadata } from "@/lib/seo";
import { isLocationIndexable } from "@/lib/locations-data";
import { getMergedLocations } from "@/lib/locations-server";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ city: string }>;
}

function normalizeLegacyCitySlug(raw: string): string {
  const lower = raw.toLowerCase().trim();
  if (lower === "bangalore") return "bengaluru";
  if (lower === "delhi-ncr") return "delhi";
  return lower;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  const targetSlug = normalizeLegacyCitySlug(city);
  const allLocations = await getMergedLocations();
  const matched = allLocations.find((l) => l.slug === targetSlug && isLocationIndexable(l));

  if (!matched) {
    return getSEOMetadata({
      title: "Location Not Available",
      description: "Requested location page is not currently published.",
      path: `/car-rental/${city}`,
      noIndex: true,
    });
  }

  return getSEOMetadata({
    title: matched.seoTitle,
    description: matched.metaDescription,
    path: `/locations/${matched.slug}`,
  });
}

export default async function LegacyCityRedirectPage({ params }: PageProps) {
  const { city } = await params;
  const targetSlug = normalizeLegacyCitySlug(city);
  const allLocations = await getMergedLocations();
  const matched = allLocations.find((l) => l.slug === targetSlug && isLocationIndexable(l));

  if (matched) {
    permanentRedirect(`/locations/${matched.slug}`);
  }

  notFound();
}
