import { Metadata } from "next";
import { getTourLandingMetadata, renderTourLandingPage } from "@/lib/tour-landing-helper";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getTourLandingMetadata("customized-travel-packages");
}

export default async function CustomizedTravelPackagesPage() {
  return renderTourLandingPage("customized-travel-packages");
}
