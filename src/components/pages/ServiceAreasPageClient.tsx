"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Maximize2,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SERVICE_AREAS, SITE_INFO } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { ImageLightbox } from "@/components/ImageLightbox";

export function ServiceAreasPageClient() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const serviceAreas = SERVICE_AREAS;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: ui.nav.serviceAreas }]} variant="dark" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {SITE_INFO.licenseBadge}
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {ui.serviceAreasPage.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-on-dark-muted">
            {ui.serviceAreasPage.heroSubtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <a
                key={area.id}
                href={`#${area.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-gold hover:text-gold"
              >
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>
                  {area.city}, {area.state}
                  {area.isHeadquarters ? ` ${ui.serviceAreasPage.hqBadge}` : ""}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border-warm bg-surface py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-border-warm bg-cream/40 shadow-sm lg:grid lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {ui.serviceAreasPage.hqEyebrow} • {SITE_INFO.serviceRegion.label}
                </span>
                <h2 className="mt-2 font-heading text-2xl font-bold text-ink sm:text-3xl">
                  {SITE_INFO.address.full}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  {SITE_INFO.name} • {SITE_INFO.licenseBadge}
                </p>
                <div className="mt-4 space-y-1.5 text-xs text-ink-muted sm:text-sm">
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gold-hover" aria-hidden="true" />
                    <span>
                      {ui.contactPage.hoursDescription}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gold-hover" aria-hidden="true" />
                    <a
                      href={SITE_INFO.phoneHref}
                      className="font-semibold text-navy hover:text-gold-hover"
                    >
                      {SITE_INFO.phoneInternational}
                    </a>
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={SITE_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
                >
                  <span>{ui.home.viewMapsListing}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_INFO.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border-warm bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-gold"
                >
                  <span>{ui.home.getDirections}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-white hover:bg-gold-hover"
                >
                  <span>{ui.nav.cta}</span>
                </Link>
              </div>
            </div>

            <div className="min-h-[260px] border-t border-border-warm bg-cream lg:col-span-7 lg:border-l lg:border-t-0">
              <iframe
                title="N.J Gutters and steel work — Vosloorus"
                src={SITE_INFO.address.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[280px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        {serviceAreas.map((area, index) => (
          <article
            key={area.id}
            id={area.id}
            className="scroll-mt-28 overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden bg-cream lg:col-span-5 lg:aspect-auto lg:min-h-[360px] ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(index);
                  }}
                  aria-label={`View full photo of ${area.city}`}
                  className="group relative block h-full w-full cursor-zoom-in text-left focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <ManagedMediaImage
                    key={`${area.image.localPath}-${area.image.url}`}
                    image={area.image}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs backdrop-blur-xs">
                    <Maximize2 className="h-3 w-3 text-gold" aria-hidden="true" />
                    <span>View Photo</span>
                  </span>
                </button>
                <div className="pointer-events-none absolute bottom-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-1.5 text-xs font-bold text-ink shadow-sm">
                    <MapPin className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
                    {area.city}, {area.state}
                  </span>
                </div>
              </div>

              <div
                className={`p-6 sm:p-8 lg:col-span-7 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                  {area.region}
                </span>
                <h2 className="mt-1 font-heading text-2xl font-bold text-ink sm:text-3xl">
                  {area.headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {area.description}
                </p>

                <div className="mt-4 rounded-lg border border-border-warm bg-cream/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-ink">
                    {ui.serviceAreasPage.localFocusLabel}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {area.localFocus}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink">
                      {ui.serviceAreasPage.popularProjectsLabel}
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {area.popularProjects.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-ink sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-hover"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink">
                      {ui.serviceAreasPage.nearbyLabel}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {area.serviceCities.map((city) => (
                        <span
                          key={city}
                          className="rounded-md border border-border-warm bg-cream px-2.5 py-1 text-xs font-medium text-ink"
                        >
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-border-warm pt-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-white hover:bg-gold-hover"
                  >
                    <span>
                      {ui.serviceAreasPage.estimateIn} {area.city}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-md border border-border-warm bg-cream px-4 py-2.5 text-sm font-semibold text-ink hover:border-gold"
                  >
                    <span>{ui.serviceAreasPage.browseProjects}</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-navy py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold">
              {ui.serviceAreasPage.bottomEyebrow}
            </span>
            <h2 className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl">
              {ui.serviceAreasPage.bottomHeading}
            </h2>
            <p className="mt-2 text-sm text-on-dark-muted">
              {ui.serviceAreasPage.bottomBody}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-white hover:bg-gold-hover"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-gold"
            >
              <span>{ui.serviceAreasPage.checkAddressBtn}</span>
            </Link>
          </div>
        </div>
      </section>
      <ImageLightbox
        images={serviceAreas.map((a) => ({
          src: a.image.localPath,
          alt: a.image.alt,
          title: a.headline,
          subtitle: `${a.city}, ${a.state}`,
        }))}
        currentIndex={lightboxIndex}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
