import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ServicesPageClient } from "@/components/pages/ServicesPageClient";

export const metadata: Metadata = {
  title: "Services | Gutters, Paving, Carports, Gamazine, Painting, Aluminum Doors, Baglars & Gates",
  description:
    "Explore all 9 services by N.J Gutters and steel work: Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum door, Baglars, Gates motors installation, and Gates installation in Vosloorus.",
  openGraph: {
    title: `Services | ${SITE_INFO.name}`,
    description:
      "Gutters, Paving, Carports, Gamazine, Painting, Aluminum doors, Baglars, Gate motors & Gates in Vosloorus. Call 0685330689 for a free quote.",
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
