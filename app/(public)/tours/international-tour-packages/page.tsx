import { Metadata } from "next";
import { getTourLandingMetadata, renderTourLandingPage } from "@/lib/tour-landing-helper";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getTourLandingMetadata("international-tour-packages");
}

export default async function InternationalTourPackagesPage() {
  return renderTourLandingPage("international-tour-packages");
}
