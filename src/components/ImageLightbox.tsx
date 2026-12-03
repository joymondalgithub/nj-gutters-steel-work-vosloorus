"use client";

import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImageItem {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

interface ImageLightboxProps {
  images: LightboxImageItem[];
  currentIndex: number | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (index: number) => void;
}

export function ImageLightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const validIndex =
    currentIndex !== null && currentIndex >= 0 && currentIndex < images.length
      ? currentIndex
      : null;

  const activeItem =
    isOpen && validIndex !== null ? images[validIndex] : null;
  const hasMultiple = images.length > 1 && validIndex !== null;

  useEffect(() => {
    if (!activeItem || validIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && hasMultiple && onNavigate) {
        event.preventDefault();
        onNavigate((validIndex - 1 + images.length) % images.length);
      } else if (event.key === "ArrowRight" && hasMultiple && onNavigate) {
        event.preventDefault();
        onNavigate((validIndex + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeItem, validIndex, hasMultiple, images.length, onClose, onNavigate]);

  if (!activeItem || validIndex === null) return null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNavigate) {
      onNavigate((validIndex - 1 + images.length) % images.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNavigate) {
      onNavigate((validIndex + 1) % images.length);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title ?? activeItem.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs"
    >
      {/* Top-right Close button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close image viewer"
        className="fixed right-4 top-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition-colors hover:border-white hover:bg-black/80"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Previous Button */}
      {hasMultiple && onNavigate && (
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous photo"
          className="fixed left-3 top-1/2 z-50 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition-colors hover:border-white hover:bg-black/80 sm:left-5"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
      )}

      {/* Main Uncropped Photo + Caption */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-full max-w-full flex-col items-center justify-center"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={activeItem.src}
          alt={activeItem.alt}
          className="h-auto max-h-[84vh] w-auto max-w-[92vw] rounded-lg object-contain shadow-2xl"
        />

        {(activeItem.title || activeItem.subtitle || hasMultiple) && (
          <div className="mt-3 max-w-2xl text-center text-white">
            {activeItem.title && (
              <p className="font-heading text-lg font-bold leading-snug sm:text-xl">
                {activeItem.title}
              </p>
            )}
            <p className="mt-0.5 text-xs text-white/75">
              {activeItem.subtitle ? `${activeItem.subtitle} • ` : ""}
              {hasMultiple ? `${validIndex + 1} / ${images.length}` : ""}
            </p>
          </div>
        )}
      </div>

      {/* Next Button */}
      {hasMultiple && onNavigate && (
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next photo"
          className="fixed right-3 top-1/2 z-50 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition-colors hover:border-white hover:bg-black/80 sm:right-5"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
