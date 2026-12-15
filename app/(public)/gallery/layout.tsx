import type { Metadata } from "next";
import { getSEOMetadata } from "@/lib/seo";

export const metadata: Metadata = getSEOMetadata({
  title: "Fleet & Journey Gallery - Corporate & Leisure Travel Moments",
  description:
    "View our curated gallery of chauffeur-driven sedans, luxury SUVs, airport transfers, corporate shuttle dispatches, and domestic & international tours.",
  path: "/gallery",
  keywords: [
    "Temp Travel Gallery",
    "Corporate Car Rental Fleet Photos",
    "Luxury Chauffeur Cars India",
  ],
});

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
