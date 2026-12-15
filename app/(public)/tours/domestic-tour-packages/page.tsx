import { Metadata } from "next";
import { getTourLandingMetadata, renderTourLandingPage } from "@/lib/tour-landing-helper";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return getTourLandingMetadata("domestic-tour-packages");
}

export default async function DomesticTourPackagesPage() {
  return renderTourLandingPage("domestic-tour-packages");
}
