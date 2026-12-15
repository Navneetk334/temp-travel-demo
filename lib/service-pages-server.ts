import prisma from "@/lib/prisma";
import { DEFAULT_SERVICE_PAGES, ServiceSeoPage } from "@/lib/service-pages";

const SETTING_KEY = "service_seo_pages";

export async function getMergedServicePages(): Promise<ServiceSeoPage[]> {
  let overrides: ServiceSeoPage[] = [];
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: SETTING_KEY },
    });
    if (setting && Array.isArray(setting.value)) {
      overrides = setting.value as unknown as ServiceSeoPage[];
    }
  } catch (e) {
    console.error("Failed to load service_seo_pages from SiteSetting:", e);
  }

  const map = new Map<string, ServiceSeoPage>();
  DEFAULT_SERVICE_PAGES.forEach((p) => map.set(`${p.routePrefix}:${p.slug}`, p));
  overrides.forEach((o) => {
    if (o && o.slug) {
      const prefix = o.routePrefix || "/services";
      const existing = map.get(`${prefix}:${o.slug}`);
      map.set(`${prefix}:${o.slug}`, existing ? { ...existing, ...o } : o);
    }
  });

  return Array.from(map.values());
}

export async function getServicePageBySlug(
  slug: string,
  routePrefix: "/services" | "/tours"
): Promise<ServiceSeoPage | null> {
  const all = await getMergedServicePages();
  return all.find((p) => p.slug === slug && p.routePrefix === routePrefix) || null;
}
