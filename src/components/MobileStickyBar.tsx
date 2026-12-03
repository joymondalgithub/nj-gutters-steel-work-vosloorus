"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, ClipboardCheck } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";

export function MobileStickyBar() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const ui = getUiStrings(language);

  const handleEstimateClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", "/#contact");
    }
  };

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-border-warm bg-navy/95 px-3 py-2.5 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
        <a
          href={SITE_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-2.5 text-sm font-semibold text-white transition-colors active:bg-white/20"
        >
          <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>{SITE_INFO.phoneDisplay}</span>
        </a>
        <Link
          href="/#contact"
          onClick={handleEstimateClick}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gold-hover"
        >
          <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
          <span>{ui.nav.freeEstimates}</span>
        </Link>
      </div>
    </div>
  );
}
