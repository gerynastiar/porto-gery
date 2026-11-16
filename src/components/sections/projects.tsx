"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpDown,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Lock,
  Maximize2,
  Search,
  X,
} from "lucide-react";
import {
  projects,
  projectKindLabel,
  type Project,
  type ArchitectureStage,
  type Endpoint,
} from "@/content/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionGrid } from "@/components/ui/section-grid";
import { PlaceholderTag } from "@/components/ui/placeholder-tag";
import { Reveal } from "@/components/ui/reveal";
import { pad } from "@/lib/format";
import { onExplorerCommand } from "@/lib/events";
import { site } from "@/content/site";

/* ── Types ────────────────────────────────────────── */
type Tab = "all" | "featured";

/* ── Derived data ─────────────────────────────────── */
const ALL_TECHS = Array.from(
  new Set(projects.flatMap((p) => p.stack))
).sort();

/* ── Utility ──────────────────────────────────────── */
function matchesSearch(p: Project, tokens: string[]) {
  if (!tokens.length) return true;
  const hay =
    `${p.title} ${p.summary} ${p.stack.join(" ")} ${p.kind} ${p.year}`.toLowerCase();
  return tokens.every((t) => hay.includes(t));
}

/* ══════════════════════════════════════════════════ */
/*  Section shell — receives events from the palette   */
/* ══════════════════════════════════════════════════ */
export function ProjectsSection() {
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");
  const [activeTechs, setActiveTechs] = useState<string[]>([]);
  const [highlightSlug, setHighlightSlug] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");
  const searchRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  /* Apply events from the command palette / stack chips */
  useEffect(() => {
    return onExplorerCommand((cmd) => {
      switch (cmd.type) {
        case "reveal":
          setTab("all");
          setQuery("");
          setActiveTechs([]);
          setHighlightSlug(cmd.slug);
          sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          setTimeout(() => setHighlightSlug(null), 2200);
          break;
        case "filter":
          setTab("all");
          setQuery("");
          setActiveTechs([cmd.tech]);
          sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          break;
        case "focus-search":
          setTab("all");
          sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          requestAnimationFrame(() => searchRef.current?.focus());
          break;
      }
    });
  }, []);

  const tokens = useMemo(
    () =>
      query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter(Boolean),
    [query]
  );

  const filtered = useMemo(() => {
    const base = tab === "featured" ? projects.filter((p) => p.featured) : projects;
    const matched = base
      .filter((p) => matchesSearch(p, tokens))
      .filter(
        (p) =>
          activeTechs.length === 0 ||
          activeTechs.every((t) =>
            p.stack.map((s) => s.toLowerCase()).includes(t.toLowerCase())
          )
      );

    return [...matched].sort((a, b) => {
      const yearA = parseInt(a.year, 10) || 0;
      const yearB = parseInt(b.year, 10) || 0;
      return sortOrder === "desc" ? yearB - yearA : yearA - yearB;
    });
  }, [tab, tokens, activeTechs, sortOrder]);

  const toggleTech = useCallback((tech: string) => {
    setActiveTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  }, []);

  const clearFilters = useCallback(() => {
    setQuery("");
    setActiveTechs([]);
  }, []);

  const hasFilters = query || activeTechs.length > 0;

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="px-frame section-grid relative border-t border-line py-10 md:py-14 overflow-hidden"
    >
      <SectionGrid />

      {/* ── Heading ── */}
      <SectionHeading
        id="projects-heading"
        title="Things I've built"
        intro="Production systems, data pipelines, and developer tooling across software and data engineering."
        path="~/projects"
        command="cat README.md"
      />

      {/* ── Toolbar ── */}
      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center">
        {/* Tabs */}
        <div className="flex h-9 items-center gap-px rounded-lg border border-line bg-muted p-1">
          {(["all", "featured"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`h-7 rounded-md px-3.5 font-mono text-[12.5px] transition-colors ${tab === t
                ? "bg-surface text-fg shadow-[0_1px_2px_rgb(0_0_0/0.08)]"
                : "text-fg-3 hover:text-fg"
                }`}
            >
              {t === "all" ? "All projects" : "Featured"}
            </button>
          ))}
        </div>

        {/* Search */}
        <label className="relative flex flex-1 items-center md:max-w-xs">
          <Search
            size={14}
            strokeWidth={1.75}
            className="pointer-events-none absolute left-3 text-fg-3"
            aria-hidden
          />
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects…"
            aria-label="Search projects"
            className="h-9 w-full rounded-lg border border-line bg-muted pl-8 pr-8 font-mono text-[13px] text-fg placeholder:text-fg-3 transition-[border-color] hover:border-line-strong focus:border-accent-ink focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 text-fg-3 hover:text-fg"
            >
              <X size={14} strokeWidth={1.75} />
            </button>
          ) : null}
        </label>

        {/* Sort by Year */}
        <button
          type="button"
          onClick={() => setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"))}
          aria-label={`Sort by year: ${sortOrder === "desc" ? "Newest" : "Oldest"}`}
          className="flex h-9 items-center gap-2 rounded-lg border border-line bg-muted px-3 font-mono text-[12.5px] text-fg-2 transition-colors hover:border-line-strong hover:bg-surface hover:text-fg cursor-pointer select-none"
          title={`Sort by year (${sortOrder === "desc" ? "2026 → 2023" : "2023 → 2026"})`}
        >
          <ArrowUpDown size={13} strokeWidth={1.75} className="text-accent-ink shrink-0" />
          <span>Year: {sortOrder === "desc" ? "Newest" : "Oldest"}</span>
        </button>

        {/* Sort by Year */}
        <button
          type="button"
          onClick={() => setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"))}
          aria-label={`Sort by year: ${sortOrder === "desc" ? "Newest" : "Oldest"}`}
          className="flex h-9 items-center gap-2 rounded-lg border border-line bg-muted px-3 font-mono text-[12.5px] text-fg-2 transition-colors hover:border-line-strong hover:bg-surface hover:text-fg cursor-pointer select-none"
          title={`Sort by year (${sortOrder === "desc" ? "2026 → 2023" : "2023 → 2026"})`}
        >
          <ArrowUpDown size={13} strokeWidth={1.75} className="text-accent-ink shrink-0" />
          <span>Year: {sortOrder === "desc" ? "Newest" : "Oldest"}</span>
        </button>

        {hasFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-line px-3 font-mono text-[12.5px] text-fg-3 transition-colors hover:bg-muted hover:text-fg"
          >
            <X size={13} strokeWidth={1.75} aria-hidden /> Clear filters
          </button>
        ) : null}

        <span className="ml-auto hidden font-mono text-[12px] text-fg-3 md:block" aria-live="polite">
          {filtered.length} project{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ── Tech filter chips ── */}
      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by technology">
        {ALL_TECHS.map((tech) => {
          const on = activeTechs.includes(tech);
          return (
            <button
              key={tech}
              type="button"
              onClick={() => toggleTech(tech)}
              aria-pressed={on}
              className={`inline-flex h-7 shrink-0 items-center rounded-full border px-3 font-mono text-[11.5px] transition-colors ${on
                ? "border-accent-ink/40 bg-accent-soft text-accent-ink"
                : "border-line bg-muted text-fg-3 hover:border-line-strong hover:text-fg"
                }`}
            >
              {tech}
            </button>
          );
        })}
      </div>

      {/* ── Project grid ── */}
      {filtered.length === 0 ? (
        <div className="mt-16 py-8 text-center font-mono text-[13px] text-fg-3">
          <span className="text-accent-ink">$</span> No matches.{" "}
          <button onClick={clearFilters} className="underline hover:text-fg">
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {(showAll ? filtered : filtered.slice(0, 2)).map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i}
                featured={!!project.featured}
                highlight={highlightSlug === project.slug}
              />
            ))}
          </div>

          {/* Option to see more / show fewer projects */}
          {filtered.length > 2 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="group inline-flex items-center gap-2 rounded-lg border border-line bg-muted/60 px-5 py-2.5 font-mono text-[13px] font-medium text-fg transition-all hover:border-line-strong hover:bg-muted cursor-pointer shadow-2xs"
              >
                {showAll ? (
                  <>
                    <span>Show fewer projects</span>
                    <ChevronUp
                      size={15}
                      className="text-fg-3 transition-transform group-hover:-translate-y-0.5"
                    />
                  </>
                ) : (
                  <>
                    <span>See more projects ({filtered.length - 2} more)</span>
                    <ChevronDown
                      size={15}
                      className="text-fg-3 transition-transform group-hover:translate-y-0.5"
                    />
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

/* ══════════════════════════════════════════════════ */
/*  Project card                                       */
/* ══════════════════════════════════════════════════ */
function ProjectCard({
  project,
  index,
  featured,
  highlight,
}: {
  project: Project;
  index: number;
  featured: boolean;
  highlight: boolean;
}) {
  return (
    <Reveal
      delay={Math.min(index * 0.04, 0.2)}
      as="article"
      className={`group flex h-full flex-col overflow-hidden rounded-xl border transition-[border-color,box-shadow] duration-300 ${highlight
        ? "border-accent ring-2 ring-accent/20"
        : featured
          ? "border-line hover:border-line-strong hover:shadow-[0_4px_20px_-4px_rgb(0_0_0/0.12)]"
          : "border-line hover:border-line-strong"
        }`}
    >
      {/* Preview */}
      <div className="relative bg-muted">
        <ProjectPreview project={project} large={featured} />
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col gap-4 p-5">
        {/* Meta row */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11.5px] font-semibold text-accent-ink">
            {project.year}
          </span>
          <span className="font-mono text-[11px] text-fg-4">-</span>
          <span className="font-mono text-[11px] text-fg-3">
            {projectKindLabel[project.kind]}
          </span>
        </div>

        {/* Title + summary */}
        <div>
          <h3 className="text-[1.05rem] font-semibold text-fg">{project.title}</h3>
          <p className="mt-1.5 text-[0.875rem] leading-relaxed text-fg-2">{project.summary}</p>
        </div>

        {/* Key decisions */}
        {project.decisions.length > 0 ? (
          <ul className="space-y-1.5">
            {project.decisions.slice(0, featured ? 3 : 2).map((d, i) => (
              <li key={i} className="flex gap-2 text-[13px]">
                <span className="mt-0.5 font-mono text-[11px] text-accent-ink shrink-0">
                  {pad(i + 1)}
                </span>
                <span className="text-fg-2 leading-relaxed">{d}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {/* Tags */}
        {/* <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div> */}

        {/* Links */}
        <ProjectLinks project={project} />
      </div>
    </Reveal>
  );
}

/* ── Shared sub-pieces ──────────────────────────── */

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-4">
      <a
        href={`mailto:${site.email}?subject=${encodeURIComponent(`Access Request: ${project.title}`)}&body=${encodeURIComponent(`Hi Gery,\n\nI would like to request access to the technical documentation / source code for "${project.title}".\n\nOrganization / Purpose:\n\nThank you!`)}`}
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-muted/40 px-3 text-[12px] font-mono text-fg-3 transition-colors hover:border-line-strong hover:bg-muted hover:text-fg"
        title="Source code is restricted. Click to request access via email."
      >
        <Lock size={12} className="text-fg-4 shrink-0" />
        <span>Access Available Upon Request</span>
      </a>
    </div>
  );
}

/* ── Image extraction helper ────────────────────── */

function getProjectImages(project: Project): { src: string; alt: string }[] {
  const list: { src: string; alt: string }[] = [];

  if (project.images && project.images.length > 0) {
    for (let i = 0; i < project.images.length; i++) {
      const item = project.images[i];
      if (typeof item === "string") {
        list.push({ src: item, alt: `${project.title} screenshot ${i + 1}` });
      } else if (item?.src) {
        list.push({ src: item.src, alt: item.alt || `${project.title} screenshot ${i + 1}` });
      }
    }
  } else if (project.preview.type === "image") {
    if (project.preview.images && project.preview.images.length > 0) {
      for (let i = 0; i < project.preview.images.length; i++) {
        const item = project.preview.images[i];
        if (typeof item === "string") {
          list.push({ src: item, alt: `${project.title} screenshot ${i + 1}` });
        } else if (item?.src) {
          list.push({ src: item.src, alt: item.alt || `${project.title} screenshot ${i + 1}` });
        }
      }
    } else if (project.preview.src) {
      list.push({ src: project.preview.src, alt: project.preview.alt || project.title });
    }
  }

  return list;
}

/* ── Screenshot slider with uniform screen ratio ── */

function ProjectImageSlider({
  images,
  title,
  large = false,
  headerTitle,
}: {
  images: { src: string; alt: string }[];
  title: string;
  large?: boolean;
  headerTitle: string;
}) {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchDelta, setTouchDelta] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();
    setCurrent((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();
    setCurrent((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  const goTo = (index: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();
    setCurrent(index);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      prev();
    } else if (e.key === "ArrowRight") {
      next();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
    setTouchDelta(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart !== null) {
      setTouchDelta(e.touches[0].clientX - touchStart);
    }
  };

  const handleTouchEnd = () => {
    if (touchStart !== null) {
      if (touchDelta < -40) {
        setCurrent((i) => (i === images.length - 1 ? 0 : i + 1));
      } else if (touchDelta > 40) {
        setCurrent((i) => (i === 0 ? images.length - 1 : i - 1));
      }
    }
    setTouchStart(null);
    setTouchDelta(0);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowLeft") {
        setCurrent((i) => (i === 0 ? images.length - 1 : i - 1));
      } else if (e.key === "ArrowRight") {
        setCurrent((i) => (i === images.length - 1 ? 0 : i + 1));
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = origOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen, images.length]);

  const hasMultiple = images.length > 1;

  return (
    <div>
      {/* Browser mockup header with strict uniform height */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-line bg-surface/90 px-3.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="flex shrink-0 gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-subtle" />
            <span className="size-2 rounded-full bg-subtle" />
            <span className="size-2 rounded-full bg-subtle" />
          </span>
          <span className="ml-1.5 font-mono text-[11px] text-fg-3 truncate">
            {headerTitle}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap pl-2">
          {hasMultiple && (
            <span className="font-mono text-[11px] tabular-nums text-fg-3 select-none">
              {current + 1} / {images.length}
            </span>
          )}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="View full size image"
            className="flex items-center gap-1 rounded p-1 text-fg-3 hover:text-fg hover:bg-muted transition-colors cursor-pointer"
            title="View full size image"
          >
            <Maximize2 size={12} />
          </button>
        </div>
      </div>

      {/* Screen screenshot view — adapts to actual dimensions without cropping */}
      <div
        className="group/slider relative aspect-[16/9] w-full overflow-hidden bg-muted/60 dark:bg-black/40 select-none"
        tabIndex={hasMultiple ? 0 : undefined}
        onKeyDown={hasMultiple ? handleKeyDown : undefined}
        onTouchStart={hasMultiple ? handleTouchStart : undefined}
        onTouchMove={hasMultiple ? handleTouchMove : undefined}
        onTouchEnd={hasMultiple ? handleTouchEnd : undefined}
        role={hasMultiple ? "region" : undefined}
        aria-roledescription={hasMultiple ? "carousel" : undefined}
        aria-label={`${title} screenshot gallery`}
      >
        {/* Slides strip */}
        <div
          className="flex h-full w-full transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setLightboxOpen(true)}
              className="relative h-full w-full shrink-0 flex items-center justify-center p-2 bg-transparent cursor-zoom-in"
              title="Click to view full size"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                unoptimized
                className="object-contain"
                priority={large && idx === 0}
              />
            </div>
          ))}
        </div>

        {/* Slide controls */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous screenshot"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 flex size-8 items-center justify-center rounded-full border border-line bg-surface/90 text-fg shadow-xs backdrop-blur-xs transition hover:bg-surface hover:scale-105 active:scale-95 cursor-pointer opacity-90 group-hover/slider:opacity-100"
            >
              <ChevronLeft size={16} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 flex size-8 items-center justify-center rounded-full border border-line bg-surface/90 text-fg shadow-xs backdrop-blur-xs transition hover:bg-surface hover:scale-105 active:scale-95 cursor-pointer opacity-90 group-hover/slider:opacity-100"
            >
              <ChevronRight size={16} strokeWidth={2} />
            </button>

            {/* Dots navigation */}
            <div className="absolute bottom-2.5 left-0 right-0 z-10 flex items-center justify-center pointer-events-none">
              <div className="flex items-center gap-1.5 rounded-full border border-line/70 bg-surface/90 px-2.5 py-1 backdrop-blur-xs shadow-2xs pointer-events-auto">
                {images.length <= 8 ? (
                  images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => goTo(idx, e)}
                      aria-label={`Go to screenshot ${idx + 1}`}
                      className={`transition-all duration-200 cursor-pointer ${idx === current
                        ? "h-1.5 w-4 rounded-full bg-accent-ink"
                        : "size-1.5 rounded-full bg-subtle hover:bg-fg-3"
                        }`}
                    />
                  ))
                ) : (
                  <span className="font-mono text-[10.5px] font-medium text-fg tabular-nums">
                    {current + 1} / {images.length}
                  </span>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Lightbox / Full size viewer */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} full size preview`}
          className="fixed inset-0 z-50 flex flex-col bg-black/92 backdrop-blur-md p-3 sm:p-6 text-white"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between pb-3 text-neutral-300 border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 truncate">
              <span className="font-semibold text-sm text-white truncate">{title}</span>
              <span className="text-xs text-neutral-400 font-mono">
                {current + 1} / {images.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="flex size-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
                aria-label="Close full size view"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Main Full View Stage */}
          <div
            className="relative flex-1 w-full flex items-center justify-center py-2 overflow-hidden select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full max-h-[82vh] flex items-center justify-center">
              <Image
                src={images[current].src}
                alt={images[current].alt}
                fill
                unoptimized
                className="object-contain"
                priority
              />
            </div>

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous image"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 backdrop-blur-md transition cursor-pointer shadow-lg"
                >
                  <ChevronLeft size={22} strokeWidth={2.5} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next image"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 backdrop-blur-md transition cursor-pointer shadow-lg"
                >
                  <ChevronRight size={22} strokeWidth={2.5} />
                </button>
              </>
            )}
          </div>

          {/* Caption footer */}
          <div
            className="pt-2 text-center text-xs sm:text-sm text-neutral-300 truncate"
            onClick={(e) => e.stopPropagation()}
          >
            {images[current].alt}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Preview renderers ──────────────────────────── */

function ProjectPreview({ project, large = false }: { project: Project; large?: boolean }) {
  const images = getProjectImages(project);
  const { preview } = project;

  const headerTitle =
    preview.type === "code"
      ? preview.filename
      : preview.type === "endpoints"
        ? `${project.title} / api`
        : preview.type === "architecture"
          ? `${project.title} / arch`
          : project.title.toLowerCase().replace(/\s+/g, "-");

  // If the project has screenshot images, display the slider with uniform aspect ratio
  if (images.length > 0) {
    return (
      <ProjectImageSlider
        images={images}
        title={project.title}
        large={large}
        headerTitle={headerTitle}
      />
    );
  }

  const headerBar = (
    <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-2.5">
      <span className="flex gap-1.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-subtle" />
        <span className="size-2.5 rounded-full bg-subtle" />
        <span className="size-2.5 rounded-full bg-subtle" />
      </span>
      <span className="ml-2 font-mono text-[11.5px] text-fg-3 truncate">{headerTitle}</span>
    </div>
  );

  switch (preview.type) {
    case "architecture":
      return (
        <div>
          {headerBar}
          <div className="aspect-[16/10] overflow-y-auto p-6 flex items-center justify-center bg-muted/30">
            {project.architecture ? (
              <ArchitectureDiagram stages={project.architecture} />
            ) : (
              <p className="py-6 text-center font-mono text-[12px] text-fg-3">
                Architecture diagram not yet added.
              </p>
            )}
          </div>
        </div>
      );

    case "endpoints":
      return (
        <div>
          {headerBar}
          <div className="aspect-[16/10] overflow-y-auto">
            <EndpointTable endpoints={preview.endpoints} />
          </div>
        </div>
      );

    case "code":
      return (
        <div>
          {headerBar}
          <pre className="aspect-[16/10] overflow-auto p-5 font-mono text-[12.5px] leading-relaxed text-fg-2">
            <code>{preview.code}</code>
          </pre>
        </div>
      );

    default:
      return null;
  }
}

function ArchitectureDiagram({ stages }: { stages: ArchitectureStage[] }) {
  return (
    <div className="flex flex-wrap items-start gap-y-5">
      {stages.map((stage, si) => (
        <div key={si} className="flex items-start">
          {si > 0 ? (
            <div className="mt-5 hidden w-7 shrink-0 items-center sm:flex">
              <span
                className="h-px w-full"
                style={{
                  backgroundImage: "linear-gradient(90deg,var(--line-strong) 50%,transparent 50%)",
                  backgroundSize: "6px 1px",
                  backgroundRepeat: "repeat-x",
                }}
              />
            </div>
          ) : null}
          <div className="min-w-[6.5rem]">
            <span className="label mb-2.5 block">{stage.label}</span>
            <div className="space-y-1.5">
              {stage.nodes.map((node, ni) => (
                <div
                  key={ni}
                  className={`rounded-lg border px-3 py-2 text-[13px] ${node.accent
                    ? "border-accent/30 bg-accent-soft"
                    : "border-line bg-surface"
                    }`}
                >
                  <span className="font-medium text-fg">{node.label}</span>
                  {node.sub ? (
                    <span className="mt-0.5 block font-mono text-[10.5px] text-fg-3">{node.sub}</span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function EndpointTable({ endpoints }: { endpoints: Endpoint[] }) {
  const methodColor: Record<string, string> = {
    GET: "text-signal",
    POST: "text-accent-ink",
    PUT: "text-amber-500",
    PATCH: "text-amber-500",
    DELETE: "text-red-500",
  };
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-line text-fg-3">
          <th className="label px-4 py-2 font-normal">Method</th>
          <th className="label px-4 py-2 font-normal">Path</th>
          <th className="label px-4 py-2 font-normal hidden sm:table-cell">Description</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line font-mono text-[12px]">
        {endpoints.map((ep, i) => (
          <tr key={i} className="transition-colors hover:bg-muted">
            <td className={`px-4 py-2.5 font-semibold ${methodColor[ep.method] ?? "text-fg"}`}>
              {ep.method}
            </td>
            <td className="px-4 py-2.5 text-fg">{ep.path}</td>
            <td className="px-4 py-2.5 font-sans text-fg-2 hidden sm:table-cell">{ep.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
