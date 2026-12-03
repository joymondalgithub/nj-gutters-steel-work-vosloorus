"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { ALL_FAQS, PROCESS_STEPS, SITE_INFO } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";

export function ProcessPageClient() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const processSteps = PROCESS_STEPS;
  const faqs = ALL_FAQS;

  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: ui.nav.process }]} variant="dark" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {SITE_INFO.licenseBadge}
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {ui.processPage.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-on-dark-muted">
            {ui.processPage.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="space-y-6">
          {processSteps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-border-warm bg-surface p-6 shadow-sm sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy font-heading text-lg font-bold text-gold">
                      {step.number}
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                        {step.subtitle}
                      </p>
                      <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                        {step.title}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {step.description}
                  </p>
                </div>

                <div className="rounded-xl border border-border-warm bg-cream/50 p-5 lg:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-ink">
                    {ui.processPage.deliverablesLabel}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink"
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
            </article>
          ))}
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-24 border-t border-border-warm bg-surface py-14 lg:py-18"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {ui.processPage.faqEyebrow}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
              {ui.processPage.faqHeading}
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              {ui.processPage.faqSubtitle}
            </p>
          </div>

          <FaqAccordion faqs={faqs} showFilters={true} defaultOpenFirst={false} />
        </div>
      </section>

      <section className="bg-navy py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              {ui.processPage.ctaHeading}
            </h2>
            <p className="mt-1.5 text-sm text-on-dark-muted">
              {SITE_INFO.freeEstimatesOffer} • {SITE_INFO.bilingualTagline} •{" "}
              {SITE_INFO.shortName}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-white hover:bg-gold-hover"
            >
              <span>{ui.processPage.bookBtn}</span>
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
    </>
  );
}
