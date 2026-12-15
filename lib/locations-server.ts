import prisma from "@/lib/prisma";
import { DEFAULT_LOCATIONS, LocationSeoPage } from "@/lib/locations-data";

const SETTING_KEY = "pan_india_locations";

export async function getMergedLocations(): Promise<LocationSeoPage[]> {
  let overrides: LocationSeoPage[] = [];
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: SETTING_KEY },
    });
    if (setting && Array.isArray(setting.value)) {
      overrides = setting.value as unknown as LocationSeoPage[];
    }
  } catch (e) {
    console.error("Failed to load pan_india_locations from SiteSetting:", e);
  }

  const map = new Map<string, LocationSeoPage>();
  DEFAULT_LOCATIONS.forEach((loc) => map.set(loc.slug, loc));
  overrides.forEach((o) => {
    if (o && o.slug) {
      const existing = map.get(o.slug);
      map.set(o.slug, existing ? { ...existing, ...o } : o);
    }
  });

  return Array.from(map.values());
}

export async function getLocationBySlug(slug: string): Promise<LocationSeoPage | null> {
  const normalized = slug.toLowerCase().trim();
  const all = await getMergedLocations();
  return all.find((l) => l.slug === normalized) || null;
}
