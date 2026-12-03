"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoveHorizontal, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import type { BeforeAfterItem } from "@/data/siteData";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";

interface BeforeAfterSliderProps {
  item: BeforeAfterItem;
}

export function BeforeAfterSlider({ item }: BeforeAfterSliderProps) {
  const pathname = usePathname();
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleQuoteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.dispatchEvent(
        new CustomEvent("nj-gutters-prefill-service", {
          detail: item.serviceSlug,
        })
      );
      window.dispatchEvent(
        new CustomEvent("nj-gutters-prefill-city", {
          detail: item.location,
        })
      );
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-border-warm bg-surface p-4 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-5">
      <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-gold-hover">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {item.location} • {item.category}
          </span>
          <h3 className="mt-1 font-heading text-xl font-bold leading-snug text-ink sm:text-2xl">
            {item.title}
          </h3>
        </div>
      </div>

      {/* Interactive Split-Slider Viewport */}
      <div
        className={`relative w-full select-none overflow-hidden rounded-xl border border-border-warm bg-cream ${
          item.afterImage.aspectClass === "aspect-[3/4]"
            ? "mx-auto aspect-[3/4] max-w-[340px]"
            : "aspect-[4/3]"
        }`}
      >
        {/* After Image (Full Base) */}
        <ManagedMediaImage
          image={item.afterImage}
          className="h-full w-full object-contain object-center"
        />

        {/* Before Image (Clipped by position%) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ManagedMediaImage
            image={item.beforeImage}
            className="h-full w-full object-contain object-center"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-md bg-navy/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
          {item.beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-md bg-gold/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
          {item.afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)]"
          style={{ left: `${position}%` }}
        >
          <div
            className={`absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-navy text-white shadow-lg transition-transform ${
              isDragging ? "scale-110 bg-gold" : ""
            }`}
          >
            <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label={`Compare before and after for ${item.title}`}
          onPointerDown={() => setIsDragging(true)}
          onPointerUp={() => setIsDragging(false)}
          onPointerCancel={() => setIsDragging(false)}
          onBlur={() => setIsDragging(false)}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>

      <div className="mt-3.5 flex flex-col gap-3 border-t border-border-warm pt-3.5">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {item.scopeHighlights.slice(0, 2).map((highlight) => (
            <div
              key={highlight}
              className="flex items-center gap-1.5 rounded-lg border border-border-warm bg-cream/70 px-3 py-2 text-[11px] font-medium text-ink"
            >
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-gold-hover"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-relaxed text-ink-muted sm:text-sm">
            {item.summary}
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsDragging(false);
                setPosition(100);
              }}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-all ${
                position >= 90
                  ? "border-gold bg-cream text-ink shadow-2xs"
                  : "border-border-warm bg-cream/60 text-ink-muted hover:border-gold hover:text-ink"
              }`}
            >
              Show Before
            </button>
            <button
              type="button"
              onClick={() => {
                setIsDragging(false);
                setPosition(50);
              }}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-all ${
                position > 10 && position < 90
                  ? "border-gold bg-cream text-ink shadow-2xs"
                  : "border-border-warm bg-cream/60 text-ink-muted hover:border-gold hover:text-ink"
              }`}
            >
              50%
            </button>
            <button
              type="button"
              onClick={() => {
                setIsDragging(false);
                setPosition(0);
              }}
              className="rounded-md bg-navy px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
            >
              Show After
            </button>
            <Link
              href={`/contact?service=${item.serviceSlug}`}
              onClick={handleQuoteClick}
              className="inline-flex items-center gap-1 rounded-md bg-gold px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-gold-hover"
            >
              <span>Quote Similar</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
