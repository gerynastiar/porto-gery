"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { FileText, Menu, Search, X } from "lucide-react";
import { navigation, site, type SectionId } from "@/content/site";
import { openCommandPalette } from "@/lib/events";
import { ThemeToggle } from "./theme-toggle";
import { CommandPalette } from "./command-palette";

function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("top");
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/certifications") {
      setActive("certifications");
      return;
    }

    const targets = navigation
      .filter((n) => !("href" in n && Boolean(n.href)))
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      // A thin band across the upper-middle of the viewport decides the active section.
      { rootMargin: "-35% 0px -60% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [pathname]);

  return active;
}

const noopSubscribe = () => () => { };

/** "⌘" on Apple platforms, "Ctrl" elsewhere. Server snapshot is neutral. */
function useModifierKey() {
  return useSyncExternalStore(
    noopSubscribe,
    () => (/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent) ? "⌘" : "Ctrl"),
    () => "Ctrl",
  );
}

export function SiteHeader() {
  const active = useActiveSection();
  const modKey = useModifierKey();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  function toggleMenu() {
    const next = !open;
    setOpen(next);
    if (next) requestAnimationFrame(() => firstLink.current?.focus());
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/80 backdrop-blur-md">
      <div className="px-frame flex h-14 items-center gap-3">
        {/* Mark */}
        <a
          href={isHome ? "#top" : "/"}
          className="group flex shrink-0 items-center gap-2.5 rounded-md"
          aria-label={`${site.name} — back to top`}
        >
          <span
            aria-hidden
            className="grid size-7 place-items-center rounded-md bg-fg font-mono text-[12px] font-bold text-surface transition-transform duration-200 group-hover:-rotate-6"
          >
            <span className="-mt-px">
              &gt;<span className="text-accent">_</span>
            </span>
          </span>
          <span className="font-mono text-[13px] font-medium text-fg">
            {site.prompt.host}
            <span className="text-fg-3">.info</span>
          </span>
        </a>

        {/* Desktop navigation - aligned to the right next to actions */}
        <nav aria-label="Primary" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navigation.map((item) => {
              const isActive = active === item.id;
              const hasExplicitHref = "href" in item && Boolean(item.href);
              const href = hasExplicitHref
                ? (item.href as string)
                : isHome
                  ? `#${item.id}`
                  : `/#${item.id}`;
              return (
                <li key={item.id}>
                  <a
                    href={href}
                    aria-current={isActive ? "location" : undefined}
                    aria-label={item.label}
                    className={`relative block rounded-md px-2.5 py-1.5 font-mono text-[12.5px] transition-colors ${isActive ? "text-fg" : "text-fg-3 hover:text-fg"
                      }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-md border border-line bg-muted"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    ) : null}
                    <span className="relative">{item.path}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Divider between nav and actions on desktop */}
        <span className="hidden lg:block h-4 w-px bg-line" aria-hidden />

        {/* Actions */}
        <div className="flex items-center gap-2 max-lg:ml-auto">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            aria-keyshortcuts="Control+K Meta+K"
            className="hidden h-8 w-40 items-center gap-2 rounded-lg border border-line bg-muted px-2.5 text-[13px] text-fg-3 transition-colors hover:border-line-strong hover:text-fg-2 md:flex"
          >
            <Search size={14} strokeWidth={1.75} aria-hidden />
            <span>Search…</span>
            <span className="ml-auto flex items-center gap-0.5" aria-hidden>
              <kbd className="kbd">{modKey}</kbd>
              <kbd className="kbd">K</kbd>
            </span>
          </button>
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="grid size-8 place-items-center rounded-lg border border-line text-fg-2 transition-colors hover:bg-muted hover:text-fg md:hidden"
          >
            <Search size={15} strokeWidth={1.75} aria-hidden />
          </button>

          {/* {site.resumeUrl ? (
            <a
              href={site.resumeUrl}
              download
              className="hidden h-8 items-center gap-1.5 rounded-lg bg-fg px-3 font-mono text-[12px] font-medium text-surface transition-colors hover:bg-fg/85 sm:flex"
            >
              <FileText size={13} strokeWidth={2} aria-hidden />
              resume.pdf
            </a>
          ) : (
            <a
              href="#contact"
              className="hidden h-8 items-center gap-1.5 rounded-lg bg-fg px-3 text-[13px] font-medium text-surface transition-colors hover:bg-fg/85 sm:flex"
            >
              Get in touch
            </a>
          )} */}

          <ThemeToggle />

          <button
            ref={menuButton}
            type="button"
            onClick={toggleMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-8 place-items-center rounded-lg border border-line text-fg transition-colors hover:bg-muted lg:hidden"
          >
            {open ? <X size={16} strokeWidth={1.75} /> : <Menu size={16} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="px-frame py-2">
              {navigation.map((item, i) => {
                const hasExplicitHref = "href" in item && Boolean(item.href);
                const href = hasExplicitHref
                  ? (item.href as string)
                  : isHome
                    ? `#${item.id}`
                    : `/#${item.id}`;
                return (
                  <li key={item.id}>
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.id ? "location" : undefined}
                      className={`flex items-center justify-between rounded-md px-2 py-3 font-mono text-[14px] transition-colors hover:bg-muted ${active === item.id ? "text-fg" : "text-fg-2"
                        }`}
                    >
                      <span>
                        <span className="mr-2 text-accent-ink">{active === item.id ? "›" : " "}</span>
                        {item.path}
                      </span>
                      <span className="text-[11px] text-fg-3">{item.label}</span>
                    </a>
                  </li>
                );
              })}
              <li className="mt-2 border-t border-line pt-3 pb-1 sm:hidden">
                {site.resumeUrl ? (
                  <a
                    href={site.resumeUrl}
                    download
                    className="flex h-10 items-center justify-center gap-2 rounded-lg bg-fg font-mono text-[13px] text-surface"
                  >
                    <FileText size={14} aria-hidden /> resume.pdf
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="flex h-10 items-center justify-center rounded-lg bg-fg text-sm font-medium text-surface"
                  >
                    Get in touch
                  </a>
                )}
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      <CommandPalette />
    </header>
  );
}
