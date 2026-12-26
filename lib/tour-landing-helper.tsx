import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getSEOMetadata } from "@/lib/seo";
import { getMergedServicePages, getServicePageBySlug } from "@/lib/service-pages-server";
import ServiceLandingView from "@/components/shared/service-landing-view";
import { isToursEnabled } from "@/lib/feature-flags";

export async function getTourLandingMetadata(slug: string): Promise<Metadata> {
  if (!isToursEnabled) {
    return getSEOMetadata({
      title: "Tour Category Not Found",
      description: "Requested tour package category is unavailable.",
      path: `/tours/${slug}`,
      noIndex: true,
    });
  }
  const page = await getServicePageBySlug(slug, "/tours");
  if (!page || !page.published) {
    return getSEOMetadata({
      title: "Tour Category Not Found",
      description: "Requested tour package category is unavailable.",
      path: `/tours/${slug}`,
      noIndex: true,
    });
  }

  const baseMeta = getSEOMetadata({
    title: page.seoTitle,
    description: page.metaDescription,
    path: `/tours/${page.slug}`,
    ogImage: page.heroImage,
    keywords: [page.primaryKeyword, ...page.secondaryKeywords],
    noIndex: page.noIndex,
  });

  if (page.canonicalUrl) {
    baseMeta.alternates = { canonical: page.canonicalUrl };
  }
  return baseMeta;
}

export async function renderTourLandingPage(slug: string) {
  if (!isToursEnabled) {
    notFound();
  }
  const allPages = await getMergedServicePages();
  const page = allPages.find((p) => p.slug === slug && p.routePrefix === "/tours");

  if (!page || !page.published) {
    notFound();
  }

  const relatedPages = page.relatedSlugs
    .map((relSlug) => allPages.find((p) => p.slug === relSlug && p.published))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return <ServiceLandingView page={page} relatedPages={relatedPages} />;
}
