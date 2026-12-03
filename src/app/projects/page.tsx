import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ProjectsPageClient } from "@/components/pages/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects & Photo Gallery | Vosloorus",
  description:
    "Browse gutters, paving, carports, gamazine, painting, aluminum door, baglars, and gate installation projects by N.J Gutters and steel work across Vosloorus and surrounding areas.",
  openGraph: {
    title: `Projects & Gallery | ${SITE_INFO.name}`,
    description:
      "Filter completed gutters, paving, carports, gamazine, painting, aluminum doors, baglars, and gate projects in Vosloorus.",
  },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
