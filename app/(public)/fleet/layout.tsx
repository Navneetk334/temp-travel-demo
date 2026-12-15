import type { Metadata } from "next";
import { getSEOMetadata } from "@/lib/seo";

export const metadata: Metadata = getSEOMetadata({
  title: "Commercial & Luxury Fleet Showcase - Sedans, SUVs & Tempo Travellers",
  description:
    "Explore TEMP TRAVEL CAR RENTALS PVT LTD's verified commercial fleet including executive sedans, Innova Crysta, Fortuner, luxury cars, and Tempo Travellers across India.",
  path: "/fleet",
  keywords: [
    "Car Rental Fleet India",
    "Innova Crysta Rental",
    "Luxury Sedan Rental with Driver",
    "Corporate Cab Fleet",
  ],
});

export default function FleetLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
