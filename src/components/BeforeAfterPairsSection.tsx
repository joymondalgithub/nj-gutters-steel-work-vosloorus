"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronUp, Layers } from "lucide-react";
import type { BeforeAfterItem } from "@/data/siteData";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

interface BeforeAfterPairsSectionProps {
  items: BeforeAfterItem[];
}

export function BeforeAfterPairsSection({
  items,
}: BeforeAfterPairsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const prefersReduced = useReducedMotion();

  const visibleItems = showAll ? items : items.slice(0, 2);
  const remainingCount = Math.max(0, items.length - 2);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {visibleItems.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.48,
              delay: prefersReduced ? 0 : Math.min(idx * 0.08, 0.24),
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <BeforeAfterSlider item={item} />
          </motion.div>
        ))}
      </div>

      {remainingCount > 0 && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border-warm bg-surface p-5 shadow-2xs sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-cream text-navy">
              <Layers className="h-5 w-5 text-gold-hover" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink sm:text-base">
                {showAll
                  ? `Showing all ${items.length} Before & After transformations`
                  : `${remainingCount} more Before & After transformations available`}
              </p>
              <p className="text-xs text-ink-muted">
                Drag any 50% slider left or right to inspect the full before and after installation.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-navy-deep sm:text-sm"
          >
            <span>
              {showAll ? "Show Less" : `See More (${remainingCount})`}
            </span>
            {showAll ? (
              <ChevronUp className="h-4 w-4 text-gold" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gold" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
