import prisma from "@/lib/prisma";

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogSeoExtension {
  slug: string;
  featuredImageAlt?: string;
  authorName?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  faqs?: BlogFaqItem[];
  relatedServices?: string[];
  relatedLocations?: string[];
}

const SETTING_KEY = "blog_seo_extensions";

export async function getAllBlogSeoExtensions(): Promise<Record<string, BlogSeoExtension>> {
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: SETTING_KEY },
    });
    if (setting && setting.value && typeof setting.value === "object" && !Array.isArray(setting.value)) {
      return setting.value as unknown as Record<string, BlogSeoExtension>;
    }
  } catch (e) {
    console.error("Failed to load blog_seo_extensions:", e);
  }
  return {};
}

export async function getBlogSeoExtensionBySlug(slug: string): Promise<BlogSeoExtension | null> {
  const all = await getAllBlogSeoExtensions();
  return all[slug] || null;
}
