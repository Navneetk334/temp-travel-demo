import { MetadataRoute } from "next";
import prisma from "@/lib/prisma";
import { CITIES_DATA } from "@/lib/cities-data";
import { DEFAULT_BLOG_POSTS } from "@/lib/default-blogs";
import { getMergedServicePages } from "@/lib/service-pages-server";
import { isLocationIndexable } from "@/lib/locations-data";
import { getMergedLocations } from "@/lib/locations-server";
import { getAllBlogSeoExtensions } from "@/lib/blog-seo-extensions";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;

  // Static indexable public routes (verified 200 OK)
  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1.0, freq: "daily" as const },
    { path: "/about", priority: 0.8, freq: "monthly" as const },
    { path: "/services", priority: 0.9, freq: "weekly" as const },
    { path: "/fleet", priority: 0.9, freq: "weekly" as const },
    { path: "/locations", priority: 0.9, freq: "weekly" as const },
    { path: "/tours", priority: 0.8, freq: "weekly" as const },
    { path: "/blog", priority: 0.8, freq: "daily" as const },
    { path: "/gallery", priority: 0.7, freq: "weekly" as const },
    { path: "/contact", priority: 0.8, freq: "monthly" as const },
    { path: "/corporate-inquiry", priority: 0.8, freq: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, freq: "yearly" as const },
    { path: "/terms-and-conditions", priority: 0.3, freq: "yearly" as const },
    { path: "/refund-policy", priority: 0.3, freq: "yearly" as const },
  ].map((item) => ({
    url: `${baseUrl}${item.path}`,
    lastModified: new Date(),
    changeFrequency: item.freq,
    priority: item.priority,
  }));

  // Approved location landing pages
  const cityRoutes: MetadataRoute.Sitemap = Object.keys(CITIES_DATA).map((cityKey) => ({
    url: `${baseUrl}/car-rental/${cityKey}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Published tour packages from DB
  let tourRoutes: MetadataRoute.Sitemap = [];
  try {
    const tours = await prisma.tourPackage.findMany({
      where: { status: "ACTIVE" },
      select: { slug: true, updatedAt: true },
    });
    tourRoutes = tours.map((tour) => ({
      url: `${baseUrl}/tours/${tour.slug}`,
      lastModified: tour.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  } catch (error) {
    console.error("Sitemap: Failed to load tours", error);
  }

  // Published blog posts from DB + fallback default posts (deduplicated, honoring noIndex & schedule)
  const blogMap = new Map<string, { url: string; lastModified: Date; changeFrequency: "monthly"; priority: number }>();
  const blogExts = await getAllBlogSeoExtensions();
  const now = new Date();
  try {
    const blogs = await prisma.blogPost.findMany({
      where: {
        published: true,
        OR: [{ publishedAt: null }, { publishedAt: { lte: now } }],
      },
      select: { slug: true, updatedAt: true },
    });
    blogs.forEach((blog) => {
      const ext = blogExts[blog.slug];
      if (ext?.noIndex) return;
      blogMap.set(blog.slug, {
        url: ext?.canonicalUrl || `${baseUrl}/blog/${blog.slug}`,
        lastModified: blog.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      });
    });
  } catch (error) {
    console.error("Sitemap: Failed to load blogs", error);
  }

  DEFAULT_BLOG_POSTS.forEach((post) => {
    const ext = blogExts[post.slug];
    if (ext?.noIndex) return;
    if (!blogMap.has(post.slug)) {
      blogMap.set(post.slug, {
        url: ext?.canonicalUrl || `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date || "2026-08-20"),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      });
    }
  });

  // Published & indexable Service / Tour SEO landing pages
  let serviceSeoRoutes: MetadataRoute.Sitemap = [];
  try {
    const servicePages = await getMergedServicePages();
    serviceSeoRoutes = servicePages
      .filter((p) => p.published && !p.noIndex)
      .map((p) => ({
        url: p.canonicalUrl || `${baseUrl}${p.routePrefix}/${p.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.9,
      }));
  } catch (error) {
    console.error("Sitemap: Failed to load service SEO pages", error);
  }

  // Approved, published, indexable PAN-India Location pages + approved combo pages
  let panIndiaLocationRoutes: MetadataRoute.Sitemap = [];
  try {
    const locations = await getMergedLocations();
    const indexableLocs = locations.filter((l) => isLocationIndexable(l));
    indexableLocs.forEach((loc) => {
      panIndiaLocationRoutes.push({
        url: `${baseUrl}/locations/${loc.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.85,
      });
      (loc.approvedServiceCombos || []).forEach((srv) => {
        panIndiaLocationRoutes.push({
          url: `${baseUrl}/locations/${loc.slug}/${srv}`,
          lastModified: new Date(),
          changeFrequency: "weekly" as const,
          priority: 0.8,
        });
      });
    });
  } catch (error) {
    console.error("Sitemap: Failed to load PAN-India locations", error);
  }

  return [...staticRoutes, ...serviceSeoRoutes, ...panIndiaLocationRoutes, ...cityRoutes, ...tourRoutes, ...Array.from(blogMap.values())];
}

