import type { Metadata } from "next";
import { getSEOMetadata } from "@/lib/seo";

export const metadata: Metadata = getSEOMetadata({
  title: "Corporate Transportation & Employee Commute Inquiry",
  description:
    "Set up a B2B corporate car rental account or employee pickup and drop roster with TEMP TRAVEL CAR RENTALS PVT LTD. GPS-tracked fleet and GST-compliant billing.",
  path: "/corporate-inquiry",
  keywords: [
    "Corporate Transportation Inquiry",
    "Employee Pickup and Drop Proposal",
    "B2B Cab Service India",
  ],
});

export default function CorporateInquiryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
