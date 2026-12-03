import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ProcessPageClient } from "@/components/pages/ProcessPageClient";

export const metadata: Metadata = {
  title: "4-Step Gutters & Steel Work Process & FAQs",
  description:
    "See how N.J Gutters and steel work delivers Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum doors, Baglars, Gate motors, and Gates in 4 clear steps across Vosloorus and surrounding areas.",
  openGraph: {
    title: `Process & FAQ | ${SITE_INFO.name}`,
    description:
      "From free on-site measurement and material selection to clean installation and final testing in Vosloorus.",
  },
};

export default function ProcessPage() {
  return <ProcessPageClient />;
}
