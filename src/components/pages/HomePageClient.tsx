"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Hammer,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import {
  ALL_FAQS,
  BEFORE_AFTER_PAIRS,
  buildWhatsAppHref,
  PROCESS_STEPS,
  SERVICE_AREAS,
  SITE_INFO,
  SITE_MEDIA,
  TRUST_HIGHLIGHTS,
} from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { CountUpMetric, SectionReveal } from "@/components/SectionReveal";
import { ServicesInteractiveSection } from "@/components/ServicesInteractiveSection";
import { ProjectsGalleryClient } from "@/components/ProjectsGalleryClient";
import { BeforeAfterPairsSection } from "@/components/BeforeAfterPairsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { ContactWorkspace } from "@/components/ContactWorkspace";
import { ImageLightbox, type LightboxImageItem } from "@/components/ImageLightbox";

const PILLAR_ICONS = [Hammer, ShieldCheck, Globe, Award] as const;

export function HomePageClient() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const trustHighlights = TRUST_HIGHLIGHTS;
  const processSteps = PROCESS_STEPS;
  const serviceAreas = SERVICE_AREAS;
  const faqs = ALL_FAQS;

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(heroScroll, [0, 1], ["0%", "12%"]);

  const [focusedAreaId, setFocusedAreaId] = useState<string>(
    serviceAreas[0]?.id ?? "area-vosloorus"
  );
  const [lightboxItems, setLightboxItems] = useState<LightboxImageItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `/#${sectionId}`);
    }
  };

  const triggerCityEstimate = (cityLabel: string) => {
    window.dispatchEvent(
      new CustomEvent("nj-gutters-prefill-city", { detail: cityLabel })
    );
    scrollToSection("contact");
  };

  const directContactCard = (
    <div className="rounded-2xl border border-[#18232E]/12 bg-[#FAF8F5] p-6 shadow-2xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-gold-hover">
          Direct Contact &amp; Service Area
        </p>
        <span className="text-xs font-medium text-ink-muted">
          Vosloorus &amp; Surrounding Areas
        </span>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#18232E]/12 bg-surface p-4 transition-all duration-200 hover:border-gold">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.contactPage.phoneTitle}</span>
          </div>
          <a
            href={SITE_INFO.phoneHref}
            className="mt-1.5 block font-heading text-xl font-bold text-ink hover:text-navy"
          >
            {SITE_INFO.phoneDisplay}
          </a>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-ink-muted">{ui.contactPage.phoneSub}</span>
            <a
              href={buildWhatsAppHref(
                `Hello ${SITE_INFO.name}, I would like to request a free quote.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-gold-hover hover:text-navy"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-[#18232E]/12 bg-surface p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.contactPage.emailsTitle}</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-ink">
            Vosloorus &amp; Surrounding Areas
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {SITE_INFO.bilingualTagline}
          </p>
        </div>

        <div className="rounded-xl border border-[#18232E]/12 bg-surface p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.contactPage.leaderTitle}</span>
          </div>
          <p className="mt-1.5 font-heading text-base font-bold text-ink">
            {SITE_INFO.name}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-ink-muted">
            {SITE_INFO.address.short}
          </p>
        </div>

        <div className="rounded-xl border border-[#18232E]/12 bg-surface p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.contactPage.hoursTitle}</span>
          </div>
          <p className="mt-1.5 text-xs font-bold text-ink">
            {ui.contactPage.hoursDescription}
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {SITE_INFO.address.short}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. #home — BRIGHT, AIRY EDITORIAL HERO + CRYSTAL-CLEAR ARCHITECTURE */}
      <section
        ref={heroRef}
        id="home"
        className="relative scroll-mt-28 overflow-hidden border-b border-[#18232E]/12 bg-[#FAF8F5]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <motion.div
            style={{ y: heroParallaxY }}
            className="relative -top-[5%] h-[110%] w-full will-change-transform"
          >
            <ManagedMediaImage
              image={SITE_MEDIA.hero}
              priority={true}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
          {/* Bright airy ivory editorial sweep: crisp readability on left, clear unobstructed architecture on right */}
          <div className="absolute inset-0 bg-[#FAF8F5]/86 backdrop-blur-[1px] md:hidden" />
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              backgroundImage:
                "linear-gradient(100deg, rgba(250, 248, 245, 0.97) 0%, rgba(250, 248, 245, 0.92) 42%, rgba(250, 248, 245, 0.28) 68%, rgba(250, 248, 245, 0) 100%), linear-gradient(to bottom, rgba(250, 248, 245, 0.4) 0%, transparent 18%, transparent 76%, rgba(250, 248, 245, 0.95) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-18 lg:px-8 lg:pt-22">
          <div className="max-w-2xl text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy shadow-2xs">
                <ShieldCheck className="h-4 w-4 text-gold-hover" aria-hidden="true" />
                {SITE_INFO.licenseBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#18232E]/12 bg-white px-4 py-1.5 text-xs font-semibold text-ink shadow-2xs">
                <Globe className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
                {SITE_INFO.freeEstimatesOffer} • {SITE_INFO.bilingualTagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: -22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-[#18232E] sm:text-5xl lg:text-6xl"
            >
              {ui.home.heroTitle}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#18232E] sm:text-lg"
            >
              <strong>{SITE_INFO.name}</strong>{" "}
              <span className="text-ink-muted">{ui.home.heroSubtitle}</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-gold px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-hover sm:text-base"
              >
                <span>{ui.home.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#18232E] bg-[#18232E] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep sm:text-base"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{ui.home.heroCallCta}</span>
              </a>
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#18232E]/15 bg-white px-5 py-3 text-sm font-semibold text-[#18232E] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold sm:text-base"
              >
                <span>{ui.home.showcaseBtn}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-gold-hover" aria-hidden="true" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#18232E]/12 pt-5 text-xs font-semibold text-[#18232E] sm:text-sm"
            >
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="h-4 w-4 text-gold-hover" aria-hidden="true" />
                {SITE_INFO.bilingualShort}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold-hover" aria-hidden="true" />
                {ui.contactPage.hoursDescription}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-gold-hover" aria-hidden="true" />
                Vosloorus &amp; Surrounding Areas
              </span>
            </motion.div>
          </div>

          {/* Authority Highlights Bar */}
          <div className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-[#18232E]/12 bg-white p-6 shadow-md sm:grid-cols-2 lg:grid-cols-4">
            {trustHighlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-l-2 border-gold pl-4"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-gold-hover">
                  {item.label}
                </p>
                <p className="mt-0.5 font-heading text-xl font-bold text-ink">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. #services — COMPLETE SERVICES EXPERIENCE */}
      <section
        id="services"
        className="scroll-mt-28 bg-cream"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <SectionReveal
            direction="down"
            className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                {ui.home.servicesEyebrow}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {ui.home.servicesHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {ui.servicesPage.heroSubtitle}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-gold-hover"
            >
              <span>{ui.home.servicesCompareLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </SectionReveal>

          <ServicesInteractiveSection />
        </div>
      </section>

      {/* 3. #projects — COMPLETED WORK ACROSS ALL 9 SERVICES */}
      <section
        id="projects"
        className="scroll-mt-28 border-y border-border-warm bg-surface py-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal
            direction="down"
            className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                {ui.home.portfolioEyebrow}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {ui.home.portfolioHeading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                {ui.home.portfolioSubheading}
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover"
            >
              <span>{ui.home.portfolioAllLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </SectionReveal>

          <ProjectsGalleryClient defaultShowAllArchive={false} />
        </div>
      </section>

      {/* 3b. #before-after — 2 FEATURED COMPARISONS + "SEE MORE" */}
      <section
        id="before-after"
        className="scroll-mt-28 border-b border-border-warm bg-cream py-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionReveal direction="down" className="mb-10 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {ui.home.baEyebrow}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Before &amp; After Transformations
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
              Inspect real Vosloorus &amp; surrounding area installations from frame fabrication and ground prep to finished gutters, carports, and paving.
            </p>
          </SectionReveal>

          <BeforeAfterPairsSection items={BEFORE_AFTER_PAIRS} />
        </div>
      </section>

      {/* 4. #about — STICKY SPLIT-SCREEN EXECUTIVE PROFILE + COUNT-UP METRICS */}
      <section
        id="about"
        className="scroll-mt-28 border-b border-border-warm bg-surface py-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Sticky Left Editorial & Credentials Rail */}
            <SectionReveal
              direction="left"
              className="space-y-6 lg:sticky lg:top-28 lg:col-span-5"
            >
              <div className="relative aspect-[4/3] max-h-[320px] overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxItems([
                      {
                        src: SITE_MEDIA.aboutTeamBanner.localPath,
                        alt: SITE_MEDIA.aboutTeamBanner.alt,
                        title: SITE_INFO.name,
                        subtitle: SITE_INFO.licenseBadge,
                      },
                    ]);
                    setLightboxIndex(0);
                  }}
                  aria-label="View full steel fabrication photo"
                  className="group relative block h-full w-full cursor-zoom-in text-left focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <ManagedMediaImage
                    image={SITE_MEDIA.aboutTeamBanner}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs backdrop-blur-xs">
                    <Maximize2 className="h-3 w-3 text-gold" aria-hidden="true" />
                    <span>View Photo</span>
                  </span>
                </button>
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 rounded-xl border border-border-warm bg-white/95 p-4 text-ink shadow-lg backdrop-blur-xs">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
                    <UserCheck className="h-4 w-4" aria-hidden="true" />
                    <span>{ui.aboutPage.execLabel}</span>
                  </div>
                  <p className="mt-1 font-heading text-xl font-bold text-ink">
                    {SITE_INFO.shortName}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {ui.aboutPage.execNote}
                  </p>
                </div>
              </div>

              {/* Count-Up Authority Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border-warm bg-surface p-4 shadow-2xs">
                  <p className="font-heading text-3xl font-bold text-navy">
                    <CountUpMetric target={9} />
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-gold-hover">
                    Core Specialties
                  </p>
                </div>
                <div className="rounded-xl border border-border-warm bg-surface p-4 shadow-2xs">
                  <p className="font-heading text-3xl font-bold text-navy">
                    <CountUpMetric target={1} />
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-gold-hover">
                    Vosloorus Local Team
                  </p>
                </div>
                <div className="rounded-xl border border-border-warm bg-surface p-4 shadow-2xs">
                  <p className="font-heading text-3xl font-bold text-navy">
                    <CountUpMetric target={100} suffix="%" />
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-gold-hover">
                    Free On-Site Quotes
                  </p>
                </div>
                <div className="rounded-xl border border-border-warm bg-surface p-4 shadow-2xs">
                  <p className="font-heading text-3xl font-bold text-navy">
                    <CountUpMetric target={4} />
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-gold-hover">
                    Step Work Process
                  </p>
                </div>
              </div>

              {/* Business & Office Card */}
              <div className="rounded-2xl border border-border-warm bg-surface p-5 shadow-2xs">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                  {ui.aboutPage.cardTitle}
                </p>
                <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-ink-muted">
                      {ui.aboutPage.licenseLabel}
                    </dt>
                    <dd className="font-heading text-lg font-bold text-ink">
                      {SITE_INFO.licenseBadge}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">
                      {ui.aboutPage.leaderLabel}
                    </dt>
                    <dd className="font-heading text-base font-bold text-ink">
                      {SITE_INFO.shortName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">
                      {ui.aboutPage.phoneLabel}
                    </dt>
                    <dd className="font-semibold text-navy">
                      <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">
                      {ui.aboutPage.emailLabel}
                    </dt>
                    <dd className="font-semibold text-navy">
                      {SITE_INFO.bilingualShort}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-ink-muted">
                      {ui.aboutPage.officeLabel}
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-ink">
                      <a
                        href={SITE_INFO.address.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-gold-hover"
                      >
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-gold-hover"
                          aria-hidden="true"
                        />
                        <span>
                          {SITE_INFO.address.short} • Mon–Sat: 7 AM – 6 PM
                        </span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </SectionReveal>

            {/* Scrolling Right Story, Values, Profile Link & Bilingual Standards */}
            <div className="space-y-10 lg:col-span-7">
              <SectionReveal direction="down">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                  {ui.aboutPage.whoEyebrow}
                </span>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                  {ui.aboutPage.whoHeading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {ui.aboutPage.whoP1}
                </p>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {ui.aboutPage.whoP2}
                </p>
              </SectionReveal>

              <div>
                <SectionReveal direction="down">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                    {ui.aboutPage.standardsEyebrow}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-ink sm:text-3xl">
                    {ui.aboutPage.standardsHeading}
                  </h3>
                </SectionReveal>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {ui.aboutPage.pillars.map((pillar, idx) => {
                    const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                    return (
                      <SectionReveal
                        key={pillar.title}
                        direction="up"
                        delay={idx * 0.06}
                        className="rounded-2xl border border-border-warm bg-surface p-6 shadow-2xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-gold">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h4 className="mt-4 font-heading text-xl font-bold text-ink">
                          {pillar.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          {pillar.description}
                        </p>
                      </SectionReveal>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-border-warm bg-surface p-6 shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                  Google Maps Business Profile
                </span>
                <h3 className="mt-2 font-heading text-2xl font-bold text-ink">
                  View our Vosloorus service area on Google Maps
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {SITE_INFO.name} • {SITE_INFO.address.full}
                </p>
                <a
                  href={SITE_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
                >
                  Open Google Maps profile
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <SectionReveal direction="down">
                <div className="rounded-2xl bg-navy p-7 text-white shadow-md sm:p-9">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    {SITE_INFO.freeEstimatesOffer} • {SITE_INFO.bilingualTagline}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                    {ui.aboutPage.bilingualHeading}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-on-dark-muted sm:text-base">
                    {ui.aboutPage.bilingualBody}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 text-xs text-white sm:grid-cols-2 sm:text-sm">
                    {ui.aboutPage.bilingualBullets.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToSection("contact")}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-hover"
                    >
                      <span>{ui.aboutPage.scheduleBtn}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold"
                    >
                      <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>{SITE_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. #process — 4-STEP DESIGN-BUILD WORKFLOW & COLLAPSED SEARCHABLE FAQ */}
      <section id="process" className="scroll-mt-28">
        <div className="bg-navy py-20 text-white lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionReveal
              direction="down"
              className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
            >
              <div className="max-w-3xl">
                <span className="text-xs font-bold uppercase tracking-wider text-gold">
                  {ui.home.processEyebrow}
                </span>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {ui.processPage.heroTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-on-dark-muted sm:text-base">
                  {ui.processPage.heroSubtitle}
                </p>
              </div>
              <Link
                href="/process"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-gold hover:text-white"
              >
                <span>{ui.home.processLink}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </SectionReveal>

            <div className="mt-10 space-y-5">
              {processSteps.map((step, idx) => (
                <SectionReveal
                  key={step.number}
                  direction="up"
                  delay={idx * 0.06}
                >
                  <article className="rounded-2xl border border-white/15 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 sm:p-8">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-7">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 font-heading text-lg font-bold text-gold">
                            {step.number}
                          </span>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-gold">
                              {step.subtitle}
                            </p>
                            <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                              {step.title}
                            </h3>
                          </div>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-on-dark-muted sm:text-base">
                          {step.description}
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/15 bg-white/5 p-5 lg:col-span-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-gold">
                          {ui.processPage.deliverablesLabel}
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {step.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-white"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Searchable & Categorized FAQ — ALL items COLLAPSED/CLOSED by default */}
        <div className="border-b border-border-warm bg-surface py-20 lg:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionReveal direction="down" className="mb-8 text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                {ui.processPage.faqEyebrow}
              </span>
              <h3 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {ui.processPage.faqHeading}
              </h3>
              <p className="mt-2 text-sm text-ink-muted sm:text-base">
                {ui.processPage.faqSubtitle}
              </p>
            </SectionReveal>

            <SectionReveal direction="left">
              <FaqAccordion faqs={faqs} showFilters={true} defaultOpenFirst={false} />
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* 6. #service-areas — COMPLETE INTERACTIVE SERVICE AREA MAP & COVERAGE */}
      <section
        id="service-areas"
        className="scroll-mt-28 border-b border-border-warm bg-cream py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionReveal
            direction="down"
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                {ui.home.areasEyebrow}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {ui.serviceAreasPage.heroTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {ui.serviceAreasPage.heroSubtitle}
              </p>
            </div>
            <Link
              href="/service-areas"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover"
            >
              <span>{ui.home.areasAllLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </SectionReveal>

          <div className="flex flex-wrap gap-2">
            {serviceAreas.map((area) => {
              const isSelected = focusedAreaId === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => {
                    setFocusedAreaId(area.id);
                    scrollToSection(area.id);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold shadow-2xs transition-all duration-200 ${
                    isSelected
                      ? "bg-navy text-white"
                      : "border border-border-warm bg-surface text-ink hover:-translate-y-0.5 hover:border-gold hover:text-gold-hover"
                  }`}
                >
                  <MapPin
                    className={`h-3.5 w-3.5 ${
                      isSelected ? "text-gold" : "text-gold-hover"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {area.city}, {area.state}
                    {area.isHeadquarters ? ` ${ui.serviceAreasPage.hqBadge}` : ""}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Embedded Interactive Google Maps Headquarters Coverage */}
          <SectionReveal direction="left">
            <div className="overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm lg:grid lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    {ui.serviceAreasPage.hqEyebrow} • {SITE_INFO.serviceRegion.label}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-ink sm:text-3xl">
                    {SITE_INFO.address.full}
                  </h3>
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

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={SITE_INFO.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
                  >
                    <span>{ui.home.viewMapsListing}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_INFO.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border-warm bg-cream px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold"
                  >
                    <span>{ui.home.getDirections}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => triggerCityEstimate("Vosloorus")}
                    className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gold-hover"
                  >
                    <span>{ui.nav.cta}</span>
                  </button>
                </div>
              </div>

              <div className="min-h-[280px] border-t border-border-warm bg-cream lg:col-span-7 lg:border-l lg:border-t-0">
                <iframe
                  title="N.J Gutters and steel work — Vosloorus"
                  src={SITE_INFO.address.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[300px] w-full border-0"
                />
              </div>
            </div>
          </SectionReveal>

          {/* Complete 5 Regional City Breakdown Cards */}
          <div className="space-y-8">
            {serviceAreas.map((area, index) => {
              const isFocused = focusedAreaId === area.id;
              return (
                <SectionReveal
                  key={area.id}
                  direction="left"
                  delay={Math.min(index * 0.05, 0.2)}
                >
                  <article
                    id={area.id}
                    className={`scroll-mt-28 overflow-hidden rounded-2xl border bg-surface shadow-sm transition-all duration-300 ${
                      isFocused
                        ? "border-gold shadow-md"
                        : "border-border-warm hover:border-gold/70 hover:shadow-md"
                    }`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div
                        className={`relative aspect-[16/10] max-h-[300px] w-full overflow-hidden bg-cream lg:col-span-5 lg:aspect-auto lg:min-h-[260px] ${
                          index % 2 === 1 ? "lg:order-2" : ""
                        }`}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxItems(
                              serviceAreas.map((a) => ({
                                src: a.image.localPath,
                                alt: a.image.alt,
                                title: a.headline,
                                subtitle: `${a.city}, ${a.state}`,
                              }))
                            );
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
                            <MapPin
                              className="h-3.5 w-3.5 text-gold-hover"
                              aria-hidden="true"
                            />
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
                        <h3 className="mt-1 font-heading text-2xl font-bold text-ink sm:text-3xl">
                          {area.headline}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                          {area.description}
                        </p>

                        <div className="mt-4 rounded-xl border border-border-warm bg-cream/70 p-4">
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
                          <button
                            type="button"
                            onClick={() =>
                              triggerCityEstimate(`${area.city}, ${area.state}`)
                            }
                            className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gold-hover"
                          >
                            <span>
                              {ui.serviceAreasPage.estimateIn} {area.city}
                            </span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => scrollToSection("projects")}
                            className="inline-flex items-center gap-2 rounded-md border border-border-warm bg-cream px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold"
                          >
                            <span>{ui.serviceAreasPage.browseProjects}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </SectionReveal>
              );
            })}
          </div>

          <SectionReveal direction="down">
            <div className="rounded-2xl bg-navy p-8 text-white shadow-sm">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold">
                    {ui.serviceAreasPage.bottomEyebrow}
                  </span>
                  <h3 className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl">
                    {ui.serviceAreasPage.bottomHeading}
                  </h3>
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
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-gold"
                  >
                    <span>{ui.serviceAreasPage.checkAddressBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 7. #contact — UNIFIED TWO-COLUMN ESTIMATE STUDIO & DIRECT CONTACT */}
      <section id="contact" className="scroll-mt-28 bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionReveal direction="down" className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {SITE_INFO.freeEstimatesOffer} • {SITE_INFO.bilingualTagline}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {ui.contactPage.heroTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {ui.contactPage.heroSubtitle}
            </p>
          </SectionReveal>

          <SectionReveal direction="left">
            <ContactWorkspace directContactSlot={directContactCard} />
          </SectionReveal>
        </div>
      </section>
      <ImageLightbox
        images={lightboxItems}
        currentIndex={lightboxIndex}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
