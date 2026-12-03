import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { AboutPageClient } from "@/components/pages/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | Vosloorus Gutters & Steel Services",
  description:
    "Learn about N.J Gutters and steel work in Vosloorus (and surrounding areas)—offering Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum door, Baglars, Gates motors installation, and Gates installation.",
  openGraph: {
    title: `About Us | ${SITE_INFO.name}`,
    description:
      "Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus and surrounding areas. Call 0685330689.",
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
