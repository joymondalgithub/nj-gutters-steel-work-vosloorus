"use client";

import { useState } from "react";
import {
  Calculator,
  ArrowDownRight,
  Sparkles,
  Clock,
  MessageCircle,
} from "lucide-react";
import { buildWhatsAppHref, SERVICES, type ServiceSlug } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";

type ProjectScale = "compact" | "standard" | "custom";
type FinishTier = "essential" | "signature" | "architectural";

interface ProjectEstimatorProps {
  onApplyToForm?: (
    serviceSlug: ServiceSlug,
    summaryText: string,
    budgetRange: string
  ) => void;
}

export function ProjectEstimator({ onApplyToForm }: ProjectEstimatorProps) {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const services = SERVICES;

  const [serviceSlug, setServiceSlug] =
    useState<ServiceSlug>("gutters");
  const [scale, setScale] = useState<ProjectScale>("standard");
  const [finish, setFinish] = useState<FinishTier>("signature");
  const [needsDesignPermits, setNeedsDesignPermits] = useState(true);

  const selectedService =
    services.find((s) => s.slug === serviceSlug) ?? services[0];

  const estimateLabel = "Free On-Site Quote";

  const handleApply = () => {
    const scaleLabel = ui.estimator.scales[scale].label;
    const finishLabel = ui.estimator.finishes[finish].label;
    const summary = `Scope Summary: ${selectedService.title} | Size: ${scaleLabel} | Finish: ${finishLabel} | Typical timeline: ${selectedService.timeline}`;
    onApplyToForm?.(serviceSlug, summary, estimateLabel);
  };

  const whatsappHref = buildWhatsAppHref(
    `Hello N.J Gutters and steel work, I would like a free on-site quote for ${selectedService.title} (Scale: ${ui.estimator.scales[scale].label}, Finish: ${ui.estimator.finishes[finish].label}${needsDesignPermits ? ", including full material supply & site prep" : ""}).`
  );

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#18232E]/12 bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-warm pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <Calculator className="h-4 w-4" aria-hidden="true" />
            {ui.estimator.eyebrow}
          </span>
          <h2 className="mt-1 font-heading text-2xl font-bold text-ink sm:text-3xl">
            {ui.estimator.title}
          </h2>
        </div>
        <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-ink-muted">
          {ui.estimator.badge}
        </span>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink">
            {ui.estimator.step1}
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {services.map((service) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => setServiceSlug(service.slug)}
                className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                  serviceSlug === service.slug
                    ? "border-gold bg-navy text-white shadow-sm"
                    : "border-border-warm bg-cream/50 text-ink hover:border-gold"
                }`}
              >
                <span className="block font-bold">{service.title}</span>
                <span
                  className={`mt-0.5 block text-xs ${
                    serviceSlug === service.slug
                      ? "text-on-dark-muted"
                      : "text-ink-muted"
                  }`}
                >
                  {ui.estimator.typicalLabel} {service.timeline}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink">
            {ui.estimator.step2}
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {(["compact", "standard", "custom"] as ProjectScale[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setScale(key)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  scale === key
                    ? "border-gold bg-cream ring-1 ring-gold"
                    : "border-border-warm bg-surface hover:border-gold/60"
                }`}
              >
                <span className="block text-sm font-bold text-ink">
                  {ui.estimator.scales[key].label}
                </span>
                <span className="mt-1 block text-xs leading-snug text-ink-muted">
                  {ui.estimator.scales[key].desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink">
            {ui.estimator.step3}
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {(
              ["essential", "signature", "architectural"] as FinishTier[]
            ).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFinish(key)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  finish === key
                    ? "border-gold bg-cream ring-1 ring-gold"
                    : "border-border-warm bg-surface hover:border-gold/60"
                }`}
              >
                <span className="block text-sm font-bold text-ink">
                  {ui.estimator.finishes[key].label}
                </span>
                <span className="mt-1 block text-xs leading-snug text-ink-muted">
                  {ui.estimator.finishes[key].desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-border-warm bg-cream/50 px-4 py-3">
          <div>
            <span className="block text-sm font-semibold text-ink">
              {ui.estimator.permitsTitle}
            </span>
            <span className="block text-xs text-ink-muted">
              {ui.estimator.permitsSubtitle}
            </span>
          </div>
          <input
            type="checkbox"
            checked={needsDesignPermits}
            onChange={(e) => setNeedsDesignPermits(e.target.checked)}
            className="h-5 w-5 accent-gold"
          />
        </label>

        <div className="rounded-xl bg-navy p-5 text-white sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {ui.estimator.rangeEyebrow}
              </span>
              <p className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl">
                {estimateLabel}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-on-dark-muted">
                <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {ui.estimator.durationLabel} {selectedService.timeline}
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              {onApplyToForm && (
                <button
                  type="button"
                  onClick={handleApply}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-gold px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-hover"
                >
                  <span>{ui.estimator.useInForm}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-gold hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>WhatsApp Scope</span>
              </a>
            </div>
          </div>
          <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-on-dark-muted">
            {ui.estimator.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
