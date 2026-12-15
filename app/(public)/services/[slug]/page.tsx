import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getSEOMetadata } from "@/lib/seo";
import { DEFAULT_SERVICE_PAGES } from "@/lib/service-pages";
import { getMergedServicePages, getServicePageBySlug } from "@/lib/service-pages-server";
import { isLocationIndexable } from "@/lib/locations-data";
import { getMergedLocations } from "@/lib/locations-server";
import ServiceLandingView from "@/components/shared/service-landing-view";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DEFAULT_SERVICE_PAGES.filter((p) => p.routePrefix === "/services").map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getServicePageBySlug(slug, "/services");
  if (!page || !page.published) {
    return getSEOMetadata({
      title: "Service Not Found",
      description: "Requested service page is unavailable.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  const baseMeta = getSEOMetadata({
    title: page.seoTitle,
    description: page.metaDescription,
    path: `/services/${page.slug}`,
    ogImage: page.heroImage,
    keywords: [page.primaryKeyword, ...page.secondaryKeywords],
    noIndex: page.noIndex,
  });

  if (page.canonicalUrl) {
    baseMeta.alternates = { canonical: page.canonicalUrl };
  }
  return baseMeta;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [allPages, allLocations] = await Promise.all([
    getMergedServicePages(),
    getMergedLocations(),
  ]);
  const page = allPages.find((p) => p.slug === slug && p.routePrefix === "/services");

  if (!page || !page.published) {
    notFound();
  }

  const relatedPages = page.relatedSlugs
    .map((relSlug) => allPages.find((p) => p.slug === relSlug && p.published))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const supportedLocations = allLocations.filter(
    (loc) => isLocationIndexable(loc) && loc.supportedServices.includes(page.slug)
  );

  return (
    <ServiceLandingView
      page={page}
      relatedPages={relatedPages}
      supportedLocations={supportedLocations}
    />
  );
}
