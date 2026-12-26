import React from "react";
import { Camera } from "lucide-react";
import prisma from "@/lib/prisma";
import Breadcrumbs from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import GalleryClient, { GalleryItem } from "@/components/shared/gallery-client";

export const revalidate = 60;

async function getInitialGallery(): Promise<GalleryItem[]> {
  try {
    const media = await prisma.gallery.findMany({
      where: {
        isActive: true,
        NOT: {
          imageUrl: {
            startsWith: "data:",
          },
        },
      },
      orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
      take: 12,
    });

    return media.map((m) => ({
      id: m.id,
      title: m.title,
      description: m.description,
      imageUrl: m.imageUrl,
      mediaType: m.mediaType === "VIDEO" ? "VIDEO" : "IMAGE",
      category: m.category,
      location: m.location,
      year: m.year,
      isFeatured: m.isFeatured,
      isActive: m.isActive,
      altText: m.altText,
      caption: m.caption,
      sortOrder: m.sortOrder,
    }));
  } catch (error) {
    console.error("SSR Gallery fetch error:", error);
    return [];
  }
}

export default async function GalleryPage() {
  const initialItems = await getInitialGallery();

  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Fleet & Journey Photo Gallery | TEMP TRAVEL CAR RENTALS PVT LTD",
    description:
      "Curated gallery of chauffeur-driven sedans, luxury SUVs, airport transfers, corporate shuttle dispatches, and domestic and international tours.",
    url: "https://www.temptravel.co.in/gallery",
    publisher: {
      "@type": "Organization",
      name: "TEMP TRAVEL CAR RENTALS PVT LTD",
      url: "https://www.temptravel.co.in",
    },
  };

  return (
    <div className="bg-background min-h-screen w-full text-slate-100 pt-32 sm:pt-36">
      <JsonLd data={gallerySchema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 text-center">
        <div className="flex justify-center">
          <Breadcrumbs items={[{ label: "Gallery", path: "/gallery" }]} />
        </div>
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 rounded-full text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Camera className="w-3.5 h-3.5" />
          <span>Fleet &amp; Travel Moments</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-50">
          Fleet &amp; Journey Photo Gallery
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto">
          Browse real photographs of our commercial sedans, SUVs, corporate dispatches, airport transfers, and outstation tour journeys across India.
        </p>
      </div>

      <GalleryClient initialItems={initialItems} />
    </div>
  );
}
