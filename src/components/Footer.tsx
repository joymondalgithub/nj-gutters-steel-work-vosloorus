"use client";

import Link from "next/link";
import {
  Phone,
  MapPin,
  ShieldCheck,
  Globe,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { SITE_INFO, SERVICES, SERVICE_AREAS } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const services = SERVICES;
  const serviceAreas = SERVICE_AREAS;

  return (
    <footer className="border-t border-white/10 bg-navy text-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Credentials */}
          <div className="space-y-4">
            <div>
              <BrandLogo variant="dark" />
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gold">
                {SITE_INFO.licenseBadge}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-on-dark-muted">
              {ui.footer.summary}
            </p>
            <div className="inline-flex items-center gap-2 rounded-md border border-gold/30 bg-white/5 px-3 py-2 text-xs font-semibold text-gold">
              <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {SITE_INFO.freeEstimatesOffer} • {SITE_INFO.bilingualTagline}
              </span>
            </div>
          </div>

          {/* Column 2: Exact 5 Business Card Services */}
          <div>
            <h2 className="font-heading text-base font-bold uppercase tracking-wider text-gold">
              {ui.footer.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-on-dark-muted transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 font-medium text-gold hover:text-white"
                >
                  <span>{ui.footer.exploreAllServices}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Service Areas */}
          <div>
            <h2 className="font-heading text-base font-bold uppercase tracking-wider text-gold">
              {ui.footer.companyTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/projects"
                  className="text-on-dark-muted transition-colors hover:text-white"
                >
                  {ui.nav.projects}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-on-dark-muted transition-colors hover:text-white"
                >
                  {ui.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/process"
                  className="text-on-dark-muted transition-colors hover:text-white"
                >
                  {ui.nav.process}
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="text-on-dark-muted transition-colors hover:text-white"
                >
                  {ui.nav.serviceAreas}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-on-dark-muted transition-colors hover:text-white"
                >
                  {ui.nav.contact}
                </Link>
              </li>
            </ul>
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="flex items-start gap-2 text-xs text-on-dark-muted">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {serviceAreas.map((a) => `${a.city}, ${a.state}`).join(" • ")}
                </span>
              </p>
            </div>
          </div>

          {/* Column 4: Verified Contact, Address & Hours */}
          <div>
            <h2 className="font-heading text-base font-bold uppercase tracking-wider text-gold">
              {ui.footer.contactTitle}
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-on-dark-muted">
                  {ui.footer.leaderLabel}
                </p>
                <p className="font-semibold text-white">
                  {SITE_INFO.shortName}
                </p>
              </div>
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={SITE_INFO.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-xs text-on-dark-muted transition-colors hover:text-gold"
              >
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {SITE_INFO.address.full} ({ui.footer.viewMaps} •{" "}
                  {SITE_INFO.serviceRegion.label})
                </span>
              </a>
              <div className="flex items-start gap-2 text-xs text-on-dark-muted">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <p>{ui.contactPage.hoursDescription}</p>
              </div>
              <Link
                href="/contact"
                className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gold-hover"
              >
                {ui.footer.scheduleBtn}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-on-dark-muted sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_INFO.shortName}. {ui.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {SITE_INFO.licenseBadge}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
