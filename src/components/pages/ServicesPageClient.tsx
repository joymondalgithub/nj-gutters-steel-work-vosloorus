"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Maximize2, Phone, ShieldCheck } from "lucide-react";
import { SERVICES, SITE_INFO } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { ImageLightbox } from "@/components/ImageLightbox";

export function ServicesPageClient() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const services = SERVICES;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: ui.nav.services }]} variant="dark" />
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_INFO.licenseBadge}
            </span>
            <span className="text-xs font-medium text-on-dark-muted">
              {SITE_INFO.freeEstimatesOffer} • {SITE_INFO.bilingualTagline}
            </span>
          </div>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {ui.servicesPage.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-on-dark-muted">
            {ui.servicesPage.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {services.map((service, index) => (
          <article
            key={service.slug}
            className="overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden bg-cream lg:col-span-5 lg:aspect-auto lg:min-h-[380px] ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(index);
                  }}
                  aria-label={`View full photo of ${service.title}`}
                  className="group relative block h-full w-full cursor-zoom-in text-left focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <ManagedMediaImage
                    key={`${service.image.localPath}-${service.image.url}`}
                    image={service.image}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs backdrop-blur-xs">
                    <Maximize2 className="h-3 w-3 text-gold" aria-hidden="true" />
                    <span>View Photo</span>
                  </span>
                </button>
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-1.5 text-ink shadow-sm">
                    <Clock className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
                    {service.timeline}
                  </span>
                  <span className="rounded-md bg-navy/95 px-3 py-1.5 text-white shadow-sm">
                    {service.priceRangeHint}
                  </span>
                </div>
              </div>

              <div
                className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                    0{index + 1} • {SITE_INFO.licenseBadge}
                  </span>
                  <h2 className="mt-1.5 font-heading text-3xl font-bold text-ink sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
                      {ui.servicesPage.scopeTitle}
                    </h3>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-snug text-ink sm:text-sm"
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
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border-warm pt-5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
                  >
                    <span>
                      {ui.servicesPage.exploreDetails} — {service.shortTitle}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gold-hover"
                  >
                    <span>{ui.servicesPage.requestEstimate}</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-navy py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              {ui.servicesPage.bottomTitle}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-on-dark-muted">
              {ui.servicesPage.bottomBody}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-white hover:bg-gold-hover"
            >
              <span>{ui.servicesPage.launchEstimator}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-gold"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
      <ImageLightbox
        images={services.map((s) => ({
          src: s.image.localPath,
          alt: s.image.alt,
          title: s.title,
          subtitle: `${SITE_INFO.name} • ${s.timeline}`,
        }))}
        currentIndex={lightboxIndex}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
