import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ContactPageClient } from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Free Quotes & Contact | Vosloorus",
  description:
    "Request a FREE QUOTE from N.J Gutters and steel work. Call 0685330689. Serving Vosloorus and surrounding areas for Gutters, Paving, Carports, Gamazine, Painting, Aluminum doors, Baglars, Gate motors & Gates.",
  openGraph: {
    title: `Free Quotes & Contact | ${SITE_INFO.name}`,
    description:
      "Call 0685330689 or use our interactive scope planner to request a free on-site quote in Vosloorus or surrounding areas.",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
