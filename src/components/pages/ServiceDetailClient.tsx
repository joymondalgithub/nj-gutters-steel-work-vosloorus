"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PROJECTS, SERVICES, SITE_INFO, type ServiceSlug } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EstimateForm } from "@/components/EstimateForm";
import { ProjectsGalleryClient } from "@/components/ProjectsGalleryClient";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";

export function ServiceDetailClient({ slug }: { slug: ServiceSlug }) {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const services = SERVICES;
  const projects = PROJECTS;

  const service = services.find((s) => s.slug === slug) ?? services[0];
  const relatedProjects = projects.filter((p) => p.serviceSlug === service.slug);
  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="relative overflow-hidden bg-navy py-14 text-white sm:py-20">
        <div className="absolute inset-0">
          <ManagedMediaImage
            key={`${service.image.localPath}-${service.image.url}`}
            image={service.image}
            priority={true}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-navy/70" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: ui.nav.services, href: "/services" },
              { label: service.title },
            ]}
            variant="dark"
          />

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_INFO.licenseBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
              <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {service.timeline}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-on-dark-muted sm:text-lg">
            {service.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#service-estimate"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-gold-hover"
            >
              <span>
                {ui.serviceDetail.requestPrefix} {service.shortTitle}{" "}
                {ui.serviceDetail.estimateSuffix}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:border-gold"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-border-warm bg-surface p-6 shadow-sm sm:p-8 lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {ui.serviceDetail.scopeEyebrow}
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-ink">
              {ui.serviceDetail.scopeHeadingPrefix} {service.title}{" "}
              {ui.serviceDetail.scopeHeadingSuffix}
            </h2>
            <ul className="mt-6 space-y-3.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-hover"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-border-warm bg-surface p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>{ui.serviceDetail.idealFor}</span>
              </div>
              <ul className="mt-4 space-y-3">
                {service.idealFor.map((point) => (
                  <li
                    key={point}
                    className="rounded-lg border border-border-warm bg-cream/60 p-3.5 text-sm leading-relaxed text-ink"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-navy p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-gold">
                {ui.serviceDetail.benchmarkTitle} • {SITE_INFO.freeEstimatesOffer}
              </p>
              <p className="mt-1 font-heading text-3xl font-bold text-white">
                {service.priceRangeHint}
              </p>
              <p className="mt-1 text-xs text-on-dark-muted">
                {ui.serviceDetail.durationPrefix} {service.timeline}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-on-dark-muted">
                {ui.serviceDetail.benchmarkNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border-warm bg-surface py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {ui.serviceDetail.execEyebrow}
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-ink">
              {ui.serviceDetail.execHeadingPrefix} {service.title}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-border-warm bg-cream/40 p-5"
              >
                <span className="font-heading text-2xl font-bold text-gold-hover">
                  {step.step}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                {ui.serviceDetail.recentEyebrow}
              </span>
              <h2 className="mt-1 font-heading text-3xl font-bold text-ink">
                {ui.serviceDetail.recentHeadingPrefix} {service.title}{" "}
                {ui.serviceDetail.recentHeadingSuffix}
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover"
            >
              <span>{ui.serviceDetail.allProjectsLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ProjectsGalleryClient
            initialProjects={relatedProjects}
            showFilters={false}
          />
        </section>
      )}

      <section
        id="service-estimate"
        className="scroll-mt-24 border-t border-border-warm bg-surface py-14 lg:py-18"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {service.title} • {ui.serviceDetail.faqEyebrowSuffix}
            </span>
            <h2 className="mt-1 font-heading text-3xl font-bold text-ink">
              {ui.serviceDetail.faqHeading}
            </h2>
            <div className="mt-6">
              <FaqAccordion faqs={service.faqs} defaultOpenFirst={false} />
            </div>

            <div className="mt-8 rounded-xl border border-border-warm bg-cream/60 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {ui.serviceDetail.allServicesLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="rounded-md border border-border-warm bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-gold"
                  >
                    {other.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EstimateForm defaultService={service.slug} />
          </div>
        </div>
      </section>
    </>
  );
}
