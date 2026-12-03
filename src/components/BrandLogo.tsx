"use client";

import { useState } from "react";
import { SITE_INFO } from "@/data/siteData";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BrandLogo({
  variant = "light",
  compact = false,
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isDark = variant === "dark";

  const sizeClass = compact
    ? "h-10 w-10"
    : isDark
      ? "h-14 w-14"
      : "h-11 w-11 sm:h-12 sm:w-12";

  return (
    <div className="inline-flex shrink-0 items-center gap-3">
      <div
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-[1.03] ${
          isDark
            ? "border-white/20 ring-1 ring-gold/40"
            : "border-border-warm ring-1 ring-navy/10"
        } ${sizeClass}`}
      >
        {imgFailed ? (
          <span className="font-heading text-sm font-extrabold tracking-tight text-navy">
            {SITE_INFO.monogram}
          </span>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={SITE_INFO.logoUrl}
            alt={SITE_INFO.shortName}
            width={990}
            height={978}
            loading="eager"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full rounded-lg object-contain object-center"
          />
        )}
      </div>

      {!compact && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-heading text-base font-extrabold tracking-tight sm:text-lg ${
              isDark ? "text-white" : "text-navy"
            }`}
          >
            N.J
          </span>
          <span
            className={`text-[10px] font-bold uppercase tracking-[0.14em] sm:text-[11px] ${
              isDark ? "text-gold" : "text-gold-hover"
            }`}
          >
            Gutters &amp; Steel Work
          </span>
        </div>
      )}
    </div>
  );
}
