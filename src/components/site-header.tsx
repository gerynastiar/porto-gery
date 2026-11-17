"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { site } from "@/content/site";
import { openCommandPalette } from "@/lib/events";
import { ThemeToggle } from "./theme-toggle";
import { CommandPalette } from "./command-palette";

const noopSubscribe = () => () => {};

/** "⌘" on Apple platforms, "Ctrl" elsewhere. Server snapshot is neutral. */
function useModifierKey() {
  return useSyncExternalStore(
    noopSubscribe,
    () => (/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent) ? "⌘" : "Ctrl"),
    () => "Ctrl",
  );
}

export function SiteHeader() {
  const modKey = useModifierKey();
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/80 backdrop-blur-md">
      <div className="px-frame flex h-14 items-center justify-between">
        {/* Brand mark */}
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

        {/* Actions */}
        <div className="flex items-center gap-2">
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

          <ThemeToggle />
        </div>
      </div>

      <CommandPalette />
    </header>
  );
}
