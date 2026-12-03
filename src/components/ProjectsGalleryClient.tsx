"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  RotateCcw,
  Filter,
  ChevronDown,
  ChevronUp,
  Layers,
  CheckCircle2,
  Clock,
  Wrench,
  Maximize2,
} from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
  type ServiceLocation,
  type ServiceSlug,
} from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { ImageLightbox } from "@/components/ImageLightbox";

const CATEGORY_FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Gutters",
  "Paving",
  "Carports",
  "Gamazine & Painting",
  "Aluminum & Baglars",
  "Gates & Motors",
];

const LOCATION_FILTERS: Array<"All Locations" | ServiceLocation> = [
  "All Locations",
  "Vosloorus",
  "Surrounding Areas",
];

const PROJECT_GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const PROJECT_CARD_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

interface ProjectsGalleryClientProps {
  initialProjects?: ProjectItem[];
  showFilters?: boolean;
  defaultShowAllArchive?: boolean;
}

export function ProjectsGalleryClient({
  initialProjects,
  showFilters = true,
  defaultShowAllArchive = false,
}: ProjectsGalleryClientProps) {
  const pathname = usePathname();
  const { language } = useLanguage();
  const ui = getUiStrings(language);

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [selectedLocation, setSelectedLocation] = useState<
    "All Locations" | ServiceLocation
  >("All Locations");
  const [showAllArchive, setShowAllArchive] = useState(defaultShowAllArchive);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featuredSource = useMemo(
    () => initialProjects ?? PROJECTS,
    [initialProjects]
  );

  const archiveSource = useMemo(
    () => (initialProjects ? [] : ARCHIVE_PROJECTS),
    [initialProjects]
  );

  const matchesFilter = (project: ProjectItem) => {
    const matchesCat =
      selectedCategory === "All" || project.category === selectedCategory;
    const matchesLoc =
      selectedLocation === "All Locations" ||
      project.location === selectedLocation;
    return matchesCat && matchesLoc;
  };

  const filteredFeatured = useMemo(
    () => featuredSource.filter(matchesFilter),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [featuredSource, selectedCategory, selectedLocation]
  );

  const filteredArchive = useMemo(
    () => archiveSource.filter(matchesFilter),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [archiveSource, selectedCategory, selectedLocation]
  );

  const filteredProjects = useMemo(
    () =>
      showAllArchive
        ? [...filteredFeatured, ...filteredArchive]
        : filteredFeatured,
    [filteredArchive, filteredFeatured, showAllArchive]
  );

  const isFiltered =
    selectedCategory !== "All" || selectedLocation !== "All Locations";

  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedLocation("All Locations");
  };

  const handleEstimateSimilarClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    serviceSlug: ServiceSlug,
    location: string
  ) => {
    if (pathname === "/") {
      event.preventDefault();
      window.dispatchEvent(
        new CustomEvent("nj-gutters-prefill-service", { detail: serviceSlug })
      );
      window.dispatchEvent(
        new CustomEvent("nj-gutters-prefill-city", { detail: location })
      );
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div>
      {showFilters && (
        <div className="mb-8 space-y-4 rounded-2xl border border-[#18232E]/12 bg-surface p-5 shadow-2xs">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
                <Filter className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
                {ui.projects.filterByService}:
              </span>
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    selectedCategory === cat
                      ? "bg-navy text-white shadow-2xs"
                      : "border border-border-warm bg-cream text-ink-muted hover:border-gold hover:text-ink"
                  }`}
                >
                  {ui.categoryLabels[cat]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {ui.projects.filterByLocation}:
              </span>
              {LOCATION_FILTERS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setSelectedLocation(loc)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    selectedLocation === loc
                      ? "bg-gold text-white shadow-2xs"
                      : "border border-border-warm bg-cream text-ink-muted hover:border-gold hover:text-ink"
                  }`}
                >
                  {loc === "All Locations" ? ui.projects.allLocationsLabel : loc}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-warm pt-3 text-xs text-ink-muted">
            <p>
              {ui.projects.showing}{" "}
              <strong className="text-ink">{filteredProjects.length}</strong>{" "}
              {filteredProjects.length === 1
                ? ui.projects.completedProject
                : ui.projects.completedProjects}
            </p>
            {isFiltered && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-gold-hover hover:text-navy"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.projects.resetFilters}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-border-warm bg-surface p-8 text-center">
          <p className="font-heading text-2xl font-bold text-ink">
            {ui.projects.noMatchTitle}
          </p>
          <p className="mt-2 text-sm text-ink-muted">{ui.projects.noMatchBody}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
          >
            <RotateCcw className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{ui.projects.resetFilters}</span>
          </button>
        </div>
      ) : (
        <motion.div
          key={`${selectedCategory}-${selectedLocation}-${showAllArchive ? "expanded" : "featured"}`}
          variants={PROJECT_GRID_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                variants={PROJECT_CARD_VARIANTS}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-2xs transition-all duration-200 hover:border-gold hover:shadow-md"
              >
                <div className="p-4 pb-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(idx);
                    }}
                    aria-label={`View full photo of ${project.title}`}
                    className="relative block aspect-[16/10] max-h-[210px] w-full cursor-zoom-in overflow-hidden rounded-xl border border-border-warm bg-cream text-left focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    <ManagedMediaImage
                      image={project.image}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white opacity-90 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3 text-gold" aria-hidden="true" />
                      <span>View Photo</span>
                    </span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-cream px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">
                        <Wrench className="h-3 w-3 text-gold" aria-hidden="true" />
                        {ui.categoryLabels[project.category]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted">
                        <MapPin className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
                        {project.location}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-ink sm:text-2xl">
                      {project.title}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2.5 text-xs text-ink-muted">
                      <span className="font-semibold text-ink">{project.sqftOrScale}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
                        {project.duration}
                      </span>
                      <span>•</span>
                      <span>{project.year}</span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {project.scopeSummary}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-md border border-border-warm bg-cream/70 px-2.5 py-1 text-[11px] font-semibold text-ink"
                        >
                          <CheckCircle2 className="h-3 w-3 text-gold-hover" aria-hidden="true" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    {isExpanded && (
                      <div className="mt-3.5 space-y-2 border-t border-border-warm pt-3.5 text-xs leading-relaxed text-ink-muted">
                        <div>
                          <p className="font-bold uppercase tracking-wider text-ink">
                            {ui.projects.siteChallenge}
                          </p>
                          <p className="mt-0.5">{project.challenge}</p>
                        </div>
                        <div>
                          <p className="font-bold uppercase tracking-wider text-ink">
                            {ui.projects.solution}
                          </p>
                          <p className="mt-0.5">{project.craftsmanshipSolution}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-warm pt-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((prev) =>
                          prev === project.id ? null : project.id
                        )
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-navy hover:text-gold-hover"
                    >
                      <span>
                        {isExpanded ? "Hide Details" : ui.projects.viewCaseStudy}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>

                    <Link
                      href={`/contact?service=${project.serviceSlug}`}
                      onClick={(event) =>
                        handleEstimateSimilarClick(
                          event,
                          project.serviceSlug,
                          project.location
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-md bg-gold px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-gold-hover"
                    >
                      <span>{ui.projects.estimateSimilar}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      )}

      {!initialProjects && filteredArchive.length > 0 && (
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border-warm bg-surface p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-cream text-navy shadow-2xs">
              <Layers className="h-5 w-5 text-gold-hover" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink sm:text-base">
                {showAllArchive
                  ? `Showing all ${filteredProjects.length} Vosloorus projects`
                  : `${filteredArchive.length} more completed Vosloorus projects available`}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                Includes gutters, paving, carports, gamazine, painting, aluminum doors, baglars, and gates across Vosloorus and surrounding areas.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAllArchive((prev) => !prev)}
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-border-warm bg-cream px-4 py-2.5 text-xs font-bold text-navy transition-colors hover:border-gold hover:text-gold-hover"
          >
            <span>
              {showAllArchive
                ? ui.projects.seeLessBtn
                : `${ui.projects.seeMoreBtn} (${filteredArchive.length})`}
            </span>
            {showAllArchive ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
      <ImageLightbox
        images={filteredProjects.map((p) => ({
          src: p.image.localPath,
          alt: p.image.alt,
          title: p.title,
          subtitle: `${p.location} • ${ui.categoryLabels[p.category]}`,
        }))}
        currentIndex={lightboxIndex}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
