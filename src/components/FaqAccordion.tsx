"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { FaqItem } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { getUiStrings } from "@/data/uiStrings";

interface FaqAccordionProps {
  faqs: FaqItem[];
  showFilters?: boolean;
  defaultOpenFirst?: boolean;
}

export function FaqAccordion({
  faqs,
  showFilters = false,
  defaultOpenFirst = false,
}: FaqAccordionProps) {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenFirst && faqs[0] ? faqs[0].id : null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(faqs.map((item) => item.category)));
    return ["All", ...unique];
  }, [faqs]);

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return faqs.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        query === "" ||
        item.question.toLowerCase().includes(query) ||
        item.leadAnswer.toLowerCase().includes(query) ||
        item.details.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [faqs, searchQuery, activeCategory]);

  const getCategoryLabel = (cat: string) => {
    if (cat === "All") return ui.faq.allCategory;
    return (
      ui.faq.categoryMap[cat as keyof typeof ui.faq.categoryMap] ?? cat
    );
  };

  return (
    <div className="space-y-5">
      {showFilters && (
        <div className="space-y-4 rounded-xl border border-border-warm bg-surface p-4 shadow-2xs sm:p-5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.faq.searchPlaceholder}
              aria-label={ui.faq.searchPlaceholder}
              className="w-full rounded-md border border-border-warm bg-cream/70 py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-gold focus:bg-surface focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-navy text-white shadow-2xs"
                    : "border border-border-warm bg-cream text-ink-muted hover:border-gold hover:text-ink"
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>
      )}

      {filteredFaqs.length === 0 ? (
        <div className="rounded-xl border border-border-warm bg-surface p-8 text-center">
          <p className="font-heading text-lg font-bold text-ink">
            {ui.faq.noResultsTitle}
          </p>
          <p className="mt-1 text-sm text-ink-muted">{ui.faq.noResultsBody}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-xl border bg-surface transition-all duration-300 ${
                  isOpen
                    ? "border-gold/60 shadow-sm"
                    : "border-border-warm hover:border-gold/40"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-cream/40 sm:px-6 sm:py-5"
                >
                  <div>
                    <span className="mb-1 inline-block text-[11px] font-semibold uppercase tracking-wider text-gold-hover">
                      {getCategoryLabel(item.category)}
                    </span>
                    <h4 className="font-heading text-lg font-bold text-ink sm:text-xl">
                      {item.question}
                    </h4>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-gold-hover transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-border-warm bg-cream/40 px-5 py-4 sm:px-6 sm:py-5">
                      <p className="text-sm font-semibold leading-relaxed text-ink sm:text-base">
                        {item.leadAnswer}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {item.details}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
