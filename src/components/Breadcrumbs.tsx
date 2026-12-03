"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getUiStrings } from "@/data/uiStrings";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: "light" | "dark";
}

export function Breadcrumbs({ items, variant = "dark" }: BreadcrumbsProps) {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const isDark = variant === "dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm ${
          isDark ? "text-on-dark-muted" : "text-ink-muted"
        }`}
      >
        <li className="inline-flex items-center">
          <Link
            href="/"
            className={`inline-flex items-center gap-1 transition-colors ${
              isDark ? "hover:text-white" : "hover:text-ink"
            }`}
          >
            <Home className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{ui.nav.home}</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    isDark ? "hover:text-white" : "hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isDark ? "font-semibold text-gold" : "font-semibold text-ink"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
