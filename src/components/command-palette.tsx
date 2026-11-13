"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  FileText,
  FolderGit2,
  Hash,
  Mail,
  Search,
  SearchCode,
  SunMoon,
} from "lucide-react";
import { navigation, site, activeSocials } from "@/content/site";
import { projects, projectKindLabel } from "@/content/projects";
import { onOpenCommandPalette, sendExplorerCommand } from "@/lib/events";
import { toggleTheme } from "./theme-toggle";
import { socialIcon } from "./ui/brand-icons";

type Group = "Navigate" | "Projects" | "Actions" | "Links";
const groupOrder: Group[] = ["Navigate", "Projects", "Actions", "Links"];

type Item = {
  id: string;
  group: Group;
  label: string;
  hint?: string;
  keywords?: string;
  icon: React.ReactNode;
  /** Return `false` to keep the palette open after running. */
  run: () => void | false;
};

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: "start" });
  history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
}

function openExternal(href: string) {
  if (/^https?:\/\//.test(href)) window.open(href, "_blank", "noopener,noreferrer");
  else window.location.href = href;
}

function buildItems(): Item[] {
  const items: Item[] = [];

  for (const n of navigation) {
    const hasExplicitHref = "href" in n && Boolean(n.href);
    items.push({
      id: `nav-${n.id}`,
      group: "Navigate",
      label: n.path,
      hint: n.label,
      keywords: `${n.label} section go certs courses credentials awards honors achievements prestasi`,
      icon: <Hash size={15} strokeWidth={1.75} />,
      run: () => {
        if (hasExplicitHref) {
          window.location.href = n.href as string;
        } else if (window.location.pathname !== "/") {
          window.location.href = `/#${n.id}`;
        } else {
          scrollToSection(n.id);
        }
      },
    });
  }

  for (const p of projects) {
    items.push({
      id: `project-${p.slug}`,
      group: "Projects",
      label: p.title,
      hint: projectKindLabel[p.kind],
      keywords: `${p.summary} ${p.stack.join(" ")} ${p.year}`,
      icon: <FolderGit2 size={15} strokeWidth={1.75} />,
      run: () => sendExplorerCommand({ type: "reveal", slug: p.slug }),
    });
  }

  items.push({
    id: "action-search",
    group: "Actions",
    label: "Search projects",
    hint: "/",
    keywords: "filter find explorer",
    icon: <SearchCode size={15} strokeWidth={1.75} />,
    run: () => sendExplorerCommand({ type: "focus-search" }),
  });
  items.push({
    id: "action-theme",
    group: "Actions",
    label: "Toggle light / dark theme",
    keywords: "appearance mode color colour dark light",
    icon: <SunMoon size={15} strokeWidth={1.75} />,
    run: () => {
      toggleTheme();
      return false;
    },
  });
  if (site.email) {
    items.push({
      id: "action-copy-email",
      group: "Actions",
      label: "Copy email address",
      hint: site.email,
      keywords: "contact clipboard",
      icon: <Copy size={15} strokeWidth={1.75} />,
      run: () => {
        void navigator.clipboard?.writeText(site.email);
      },
    });
    items.push({
      id: "link-email",
      group: "Links",
      label: "Send an email",
      hint: site.email,
      keywords: "contact mail",
      icon: <Mail size={15} strokeWidth={1.75} />,
      run: () => openExternal(`mailto:${site.email}`),
    });
  }
  if (site.resumeUrl) {
    const url = site.resumeUrl;
    items.push({
      id: "link-resume",
      group: "Links",
      label: "Open résumé",
      keywords: "resume cv pdf",
      icon: <FileText size={15} strokeWidth={1.75} />,
      run: () => openExternal(url),
    });
  }
  for (const s of activeSocials) {
    items.push({
      id: `link-${s.label}`,
      group: "Links",
      label: s.label,
      hint: s.handle,
      keywords: "social profile",
      icon: socialIcon(s.label, 15) ?? <ArrowUpRight size={15} strokeWidth={1.75} />,
      run: () => openExternal(s.href),
    });
  }
  if (site.sourceUrl) {
    items.push({
      id: "link-source",
      group: "Links",
      label: "View this site's source",
      keywords: "github repository code",
      icon: <ArrowUpRight size={15} strokeWidth={1.75} />,
      run: () => openExternal(site.sourceUrl),
    });
  }
  return items;
}

/**
 * ⌘K / Ctrl+K command palette. Built on the native <dialog> element, so
 * focus trapping, Esc-to-close and top-layer stacking come from the browser.
 */
export function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();

  const items = useMemo(buildItems, []);

  const results = useMemo(() => {
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matched = tokens.length
      ? items.filter((it) => {
          const hay = `${it.label} ${it.hint ?? ""} ${it.keywords ?? ""} ${it.group}`.toLowerCase();
          return tokens.every((t) => hay.includes(t));
        })
      : items;
    // Stable group ordering → flat list for keyboard navigation.
    return groupOrder.flatMap((g) => matched.filter((it) => it.group === g));
  }, [items, query]);

  const activeIndex = results.length ? Math.min(active, results.length - 1) : -1;

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActive(0);
    dialog.showModal();
    inputRef.current?.focus();
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    const off = onOpenCommandPalette(open);
    return () => {
      window.removeEventListener("keydown", onKey);
      off();
    };
  }, [open, close]);

  // Keep the highlighted option visible while arrowing through the list.
  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  function runItem(item: Item | undefined) {
    if (!item) return;
    const keepOpen = item.run() === false;
    if (!keepOpen) close();
  }

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((activeIndex + 1) % results.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((activeIndex - 1 + results.length) % results.length);
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(results.length - 1);
        break;
      case "Enter":
        e.preventDefault();
        runItem(results[activeIndex]);
        break;
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      className="palette mx-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-xl border border-line-strong bg-surface p-0 text-fg shadow-[0_24px_80px_-12px_rgb(0_0_0/0.35)]"
      onClick={(e) => {
        // Clicks on the ::backdrop target the dialog element itself.
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search size={16} strokeWidth={1.75} className="shrink-0 text-fg-3" aria-hidden />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKeyDown}
          placeholder="Type a command or search…"
          aria-label="Search commands"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
          spellCheck={false}
          autoComplete="off"
          className="h-12 w-full bg-transparent font-mono text-[13.5px] text-fg placeholder:text-fg-3 focus:outline-none"
        />
        <kbd className="kbd shrink-0">esc</kbd>
      </div>

      <div ref={listRef} id={listId} role="listbox" aria-label="Commands" className="max-h-[min(24rem,55vh)] overflow-y-auto p-2">
        {results.length === 0 ? (
          <p className="px-3 py-8 text-center font-mono text-[12.5px] text-fg-3">
            command not found: <span className="text-fg-2">{query}</span>
          </p>
        ) : (
          results.map((item, i) => {
            const header =
              i === 0 || results[i - 1].group !== item.group ? (
                <div
                  key={`g-${item.group}`}
                  role="presentation"
                  className="label px-3 pt-3 pb-1.5 first:pt-1"
                >
                  {item.group}
                </div>
              ) : null;
            const selected = i === activeIndex;
            return [
              header,
              <div
                key={item.id}
                id={`${listId}-${i}`}
                data-index={i}
                role="option"
                aria-selected={selected}
                onMouseMove={() => activeIndex !== i && setActive(i)}
                onClick={() => runItem(item)}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  selected ? "bg-muted text-fg" : "text-fg-2"
                }`}
              >
                <span className={selected ? "text-accent-ink" : "text-fg-3"}>{item.icon}</span>
                <span className={`truncate ${item.group === "Navigate" ? "font-mono text-[13px]" : ""}`}>
                  {item.label}
                </span>
                {item.hint ? (
                  <span className="ml-auto truncate pl-3 font-mono text-[11px] text-fg-3">{item.hint}</span>
                ) : null}
                {selected ? (
                  <CornerDownLeft size={13} className={`shrink-0 text-fg-3 ${item.hint ? "" : "ml-auto"}`} aria-hidden />
                ) : null}
              </div>,
            ];
          })
        )}
      </div>

      <div className="flex items-center gap-4 border-t border-line bg-muted px-4 py-2 font-mono text-[11px] text-fg-3">
        <span className="flex items-center gap-1.5">
          <kbd className="kbd">↑</kbd>
          <kbd className="kbd">↓</kbd> navigate
        </span>
        <span className="flex items-center gap-1.5">
          <kbd className="kbd">↵</kbd> select
        </span>
        <span className="ml-auto hidden sm:inline">{results.length} results</span>
      </div>
    </dialog>
  );
}
