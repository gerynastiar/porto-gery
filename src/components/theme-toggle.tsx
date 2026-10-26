"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** Flip the theme and persist it. Shared with the command palette. */
export function toggleTheme() {
  const next: Theme = readTheme() === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

/**
 * Light / dark switch. The initial theme is applied by the inline script in
 * the root layout; this component only reads and flips it.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null);

  // React's dev-mode remount can reset <html> attributes — re-apply the
  // stored choice. No-op in production.
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "light" || stored === "dark") {
        document.documentElement.setAttribute("data-theme", stored);
      }
    } catch {}
  }, []);

  const label =
    theme === null ? "Toggle colour theme" : `Switch to ${theme === "dark" ? "light" : "dark"} theme`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`relative grid size-8 place-items-center rounded-lg border border-line text-fg-2 transition-colors hover:bg-muted hover:text-fg ${className}`}
    >
      <Sun
        size={15}
        strokeWidth={1.75}
        aria-hidden
        className="absolute transition-all duration-300 ease-out-quart dark:scale-50 dark:rotate-90 dark:opacity-0"
      />
      <Moon
        size={14}
        strokeWidth={1.75}
        aria-hidden
        className="absolute scale-50 -rotate-90 opacity-0 transition-all duration-300 ease-out-quart dark:scale-100 dark:rotate-0 dark:opacity-100"
      />
    </button>
  );
}
