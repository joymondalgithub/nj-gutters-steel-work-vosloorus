"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Maximize2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SERVICES, SITE_INFO, type ServiceSlug } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { ImageLightbox } from "@/components/ImageLightbox";

const CASCADE_GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const CASCADE_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function ServicesInteractiveSection() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const services = SERVICES;

  const [activeSlug, setActiveSlug] =
    useState<ServiceSlug>("gutters");
  const [expandedCardSlug, setExpandedCardSlug] = useState<ServiceSlug | null>(
    null
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const detail = (event as CustomEvent<ServiceSlug>).detail;
      if (detail) {
        setActiveSlug(detail);
        setExpandedCardSlug(detail);
      }
    };
    window.addEventListener("nj-gutters-select-service", onSelectService);
    return () =>
      window.removeEventListener("nj-gutters-select-service", onSelectService);
  }, []);

  const activeService =
    services.find((s) => s.slug === activeSlug) ?? services[0];

  const scrollToContactWithService = (slug: ServiceSlug) => {
    window.dispatchEvent(
      new CustomEvent("nj-gutters-prefill-service", { detail: slug })
    );
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="space-y-10">
      {/* Interactive Service Selector Tabs */}
      <div className="rounded-2xl border border-border-warm bg-surface p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8">
        <div
          role="tablist"
          aria-label={ui.home.servicesHeading}
          className="flex flex-wrap gap-2 border-b border-border-warm pb-5"
        >
          {services.map((service) => {
            const isSelected = service.slug === activeSlug;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSlug(service.slug)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? "bg-navy text-white shadow-sm"
                    : "border border-border-warm bg-cream/70 text-ink-muted hover:border-gold hover:text-ink"
                }`}
              >
                {service.title}
              </button>
            );
          })}
        </div>

        {/* Active Service Full Detail Panel with Image Scale Settle */}
        <motion.div
          key={activeService.slug}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
        >
          <div className="space-y-4 lg:col-span-5">
            <motion.div
              initial={{ scale: 1.04 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="group/img relative aspect-[16/10] max-h-[280px] w-full overflow-hidden rounded-xl border border-border-warm bg-cream transition-colors duration-300 hover:border-gold/60"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const idx = services.findIndex(
                    (s) => s.slug === activeService.slug
                  );
                  setLightboxIndex(idx >= 0 ? idx : 0);
                }}
                aria-label={`View full photo of ${activeService.title}`}
                className="relative block h-full w-full cursor-zoom-in text-left focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <ManagedMediaImage
                  key={`${activeService.image.localPath}-${activeService.image.url}`}
                  image={activeService.image}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover/img:scale-105"
                />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white opacity-90 shadow-xs backdrop-blur-xs transition-opacity group-hover/img:opacity-100">
                  <Maximize2 className="h-3 w-3 text-gold" aria-hidden="true" />
                  <span>View Photo</span>
                </span>
              </button>
            </motion.div>

            <div className="rounded-xl bg-navy p-5 text-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-gold">
                  {ui.serviceDetail.benchmarkTitle} • {SITE_INFO.licenseBadge}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-on-dark-muted">
                  <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {activeService.timeline}
                </span>
              </div>
              <p className="mt-1 font-heading text-2xl font-bold text-white">
                {activeService.priceRangeHint}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-on-dark-muted">
                {ui.serviceDetail.benchmarkNote}
              </p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {activeService.tagline}
              </span>
              <h3 className="mt-1.5 font-heading text-3xl font-bold text-ink">
                {activeService.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                {activeService.description}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
                {ui.servicesPage.scopeTitle}
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activeService.deliverables.map((item) => (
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

            <div className="rounded-xl border border-border-warm bg-cream/60 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>{ui.serviceDetail.idealFor}</span>
              </div>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {activeService.idealFor.map((point) => (
                  <li key={point} className="text-xs leading-relaxed text-ink">
                    • {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToContactWithService(activeService.slug)}
                className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-hover"
              >
                <span>{ui.servicesPage.requestEstimate}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href={`/services/${activeService.slug}`}
                className="inline-flex items-center gap-2 rounded-md border border-border-warm bg-cream px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-gold"
              >
                <span>{ui.servicesPage.exploreDetails}</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Symmetrical 3-Column 9-Service Directory (3 full rows of 3) */}
      <motion.div
        variants={CASCADE_GRID_VARIANTS}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {services.map((service, index) => {
          const isExpanded = expandedCardSlug === service.slug;

          return (
            <motion.article
              key={service.slug}
              variants={CASCADE_ITEM_VARIANTS}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
            >
              <div className="p-4 pb-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(index);
                  }}
                  aria-label={`View full photo of ${service.title}`}
                  className="relative block aspect-[16/10] max-h-[200px] w-full cursor-zoom-in overflow-hidden rounded-xl border border-border-warm bg-cream text-left transition-colors duration-300 hover:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <ManagedMediaImage
                    key={`card-${service.image.localPath}-${service.image.url}`}
                    image={service.image}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white opacity-90 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3 text-gold" aria-hidden="true" />
                    <span>View Photo</span>
                  </span>
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                      0{index + 1} • {service.shortTitle}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-border-warm bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-muted">
                        <Clock className="h-3 w-3 text-gold-hover" aria-hidden="true" />
                        {service.timeline}
                      </span>
                      <span className="rounded-full border border-border-warm bg-cream px-3 py-1 text-xs font-semibold text-ink">
                        {service.priceRangeHint}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-border-warm pt-4">
                    {service.deliverables
                      .slice(0, isExpanded ? service.deliverables.length : 3)
                      .map((item) => (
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

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isExpanded
                        ? "mt-4 grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 gap-3 border-t border-border-warm pt-4 sm:grid-cols-2">
                        {service.processSteps.map((st) => (
                          <div
                            key={st.step}
                            className="rounded-lg border border-border-warm bg-cream/60 p-3 text-xs"
                          >
                            <p className="font-bold text-navy">
                              {st.step}. {st.title}
                            </p>
                            <p className="mt-1 text-ink-muted">{st.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-warm pt-4">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedCardSlug(isExpanded ? null : service.slug)
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-gold-hover sm:text-sm"
                  >
                    <span>
                      {isExpanded ? "Hide Scope Details" : "Expand Scope & Steps"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ease-out ${
                        isExpanded ? "rotate-180" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToContactWithService(service.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-hover transition-colors hover:text-ink sm:text-sm"
                  >
                    <span>{ui.home.freeEstimateLink}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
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
    </div>
  );
}
