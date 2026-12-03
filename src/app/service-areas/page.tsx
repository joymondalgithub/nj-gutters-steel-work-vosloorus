import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ServiceAreasPageClient } from "@/components/pages/ServiceAreasPageClient";

export const metadata: Metadata = {
  title: "Service Areas | Vosloorus & Surrounding Areas",
  description:
    "N.J Gutters and steel work is based in Vosloorus and serves Vosloorus and surrounding areas with gutters, paving, carports, gamazine, painting, aluminum doors, baglars, and gate installations.",
  openGraph: {
    title: `Service Areas | ${SITE_INFO.name}`,
    description:
      "Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus and surrounding areas.",
  },
};

export default function ServiceAreasPage() {
  return <ServiceAreasPageClient />;
}
