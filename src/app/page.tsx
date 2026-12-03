import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { HomePageClient } from "@/components/pages/HomePageClient";

export const metadata: Metadata = {
  title: `${SITE_INFO.name} | Gutters, Paving & Steel Services in Vosloorus`,
  description:
    "N.J Gutters and steel work provides Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus (and surrounding areas): Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum door, Baglars, Gates motors installation, and Gates installation. Call 0685330689.",
};

export default function HomePage() {
  return <HomePageClient />;
}
