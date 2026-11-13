"use client";

import { useEffect, useState } from "react";
import { navigation, type SectionId } from "@/content/site";

export function CanvasSidebars() {
  const [activeSection, setActiveSection] = useState<SectionId>("top");
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const percent = Math.min(100, Math.max(0, Math.round((window.scrollY / totalHeight) * 100)));
        setScrollPercent(percent);
      }

      // Determine active section based on scroll position
      const scrollPos = window.scrollY + 200;
      const sectionElements = navigation
        .map((item) => ({
          id: item.id,
          element: document.getElementById(item.id),
        }))
        .filter((item): item is { id: SectionId; element: HTMLElement } => item.element !== null);

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i].element;
        if (el.offsetTop <= scrollPos) {
          setActiveSection(sectionElements[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (item: (typeof navigation)[number]) => {
    if ("href" in item && Boolean(item.href)) {
      window.location.href = item.href as string;
      return;
    }
    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${item.id}`;
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 hidden min-[1300px]:block select-none overflow-hidden">
      <div className="relative mx-auto h-full w-full max-w-[68rem]">
        {/* ── Corner Crosshairs at Window Boundaries ──────────────── */}
        <span className="absolute -left-2 top-2 font-mono text-[10px] text-fg-3/40">+</span>
        <span className="absolute -right-2 top-2 font-mono text-[10px] text-fg-3/40">+</span>
        <span className="absolute -left-2 bottom-2 font-mono text-[10px] text-fg-3/40">+</span>
        <span className="absolute -right-2 bottom-2 font-mono text-[10px] text-fg-3/40">+</span>

        {/* ── Left Gutter: Section Navigator / Minimap ─────────────── */}
        <aside className="pointer-events-auto absolute right-full top-0 bottom-0 mr-2 xl:mr-3 2xl:mr-6 w-36 xl:w-40 2xl:w-48 max-w-[calc((100vw-68rem)/2-1.75rem)] flex flex-col justify-between py-10 pl-3 2xl:pl-4 pr-1">
          {/* Header */}
          <div className="flex flex-col gap-1 border-b border-line/60 pb-3">
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-fg-3">
              <span className="font-semibold text-fg-2 truncate">navigator.ts</span>
            </div>
          </div>

          {/* Section Tree */}
          <nav aria-label="Section shortcuts" className="my-auto flex flex-col gap-1 py-4">
            <span className="mb-1 font-mono text-[10px] text-fg-3/60">
              // outline
            </span>
            {navigation.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item)}
                  className={`group flex items-center justify-between rounded px-2 py-1 text-left font-mono text-[11px] transition-all cursor-pointer border ${isActive
                    ? "bg-muted text-fg font-medium border-line"
                    : "border-transparent text-fg-3 hover:text-fg hover:bg-muted/50"
                    }`}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <span
                      className={`text-[9.5px] shrink-0 ${isActive ? "text-accent font-semibold" : "text-fg-3/60 group-hover:text-fg-3"
                        }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{item.path}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Footer Metadata */}
          <div className="flex flex-col gap-1 border-t border-line/60 pt-3 font-mono text-[10px] text-fg-3">
            <div className="flex items-center justify-between gap-1">
              <span className="text-fg-3/60 shrink-0">loc</span>
              <span className="text-fg-2 truncate text-right">Indonesia</span>
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className="text-fg-3/60 shrink-0">frame</span>
              <span className="text-fg-2 text-right">1088px</span>
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className="text-fg-3/60 shrink-0">tz</span>
              <span className="text-fg-2 text-right">UTC+07</span>
            </div>
          </div>
        </aside>

        {/* ── Right Gutter: Reading Progress & Telemetry ───────────── */}
        <aside className="pointer-events-auto absolute left-full top-0 bottom-0 ml-2 xl:ml-3 2xl:ml-6 w-36 xl:w-40 2xl:w-48 max-w-[calc((100vw-68rem)/2-1rem)] flex flex-col justify-between py-10">
          {/* Header: Status */}
          <div className="flex flex-col gap-1 border-b border-line/60 pb-3 font-mono text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-fg text-[11px] truncate">
                status: ok
              </span>
              <span className="ml-auto text-[9px] text-signal font-mono shrink-0">200</span>
            </div>
          </div>

          {/* Center: Scroll progress rail */}
          <div className="my-auto flex flex-col gap-2.5 py-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-fg-3">
              <span className="text-[10px] text-fg-3/70">reading</span>
              <span className="text-accent font-semibold">{scrollPercent}%</span>
            </div>

            {/* Vertical hairline track */}
            <div className="relative h-28 w-1 rounded-full bg-line overflow-hidden">
              <div
                className="w-full bg-accent transition-[height] duration-150 ease-out"
                style={{ height: `${scrollPercent}%` }}
              />
            </div>

            {/* Back to top button */}
            {scrollPercent > 12 && (
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="mt-1 inline-flex items-center gap-1.5 rounded border border-line bg-surface px-2 py-1 font-mono text-[10px] text-fg-2 hover:bg-muted hover:text-fg transition-colors cursor-pointer w-fit"
                title="Scroll to top"
              >
                <span>↑</span>
                <span>TOP</span>
              </button>
            )}
          </div>

          {/* Footer: Environment info */}
          <div className="flex flex-col gap-1 border-t border-line/60 pt-3 font-mono text-[10px] text-fg-3">
            <div className="flex items-center justify-between gap-1">
              <span className="text-fg-3/60 shrink-0">stack</span>
              <span className="text-fg-2 truncate text-right">Python · TS</span>
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className="text-fg-3/60 shrink-0">encoding</span>
              <span className="text-fg-2 text-right">UTF-8</span>
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className="text-fg-3/60 shrink-0">client</span>
              <span className="text-fg-2 text-right">Ready</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
