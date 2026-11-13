import { Suspense } from "react";
import { io } from "next/cache";
import { navigation, site, activeSocials } from "@/content/site";
import { socialIcon } from "@/components/ui/brand-icons";
import { LocalTime } from "@/components/local-time";
import { Prompt } from "@/components/ui/prompt";

async function CopyrightYear() {
  await io();
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line" aria-label="Site footer">
      <div className="px-frame grid gap-8 py-10 md:grid-cols-12 md:gap-8 md:py-12">
        {/* Brand column */}
        <div className="md:col-span-4">
          {/* Terminal mark */}
          <div className="mb-4 flex items-center gap-2.5">
            <span
              aria-hidden
              className="grid size-8 place-items-center rounded-md bg-fg font-mono text-[11px] font-bold text-surface"
            >
              <span className="-mt-px">
                &gt;<span className="text-accent">_</span>
              </span>
            </span>
            <span className="font-mono text-[13px] font-medium text-fg">
              {site.prompt.host}
              <span className="text-fg-3">.info</span>
            </span>
          </div>
          <p className="max-w-xs text-[13.5px] leading-relaxed text-fg-2">
            {site.name} &mdash; {site.role}
          </p>
          <div className="mt-5">
            <Prompt
              path="~"
              command="echo $TIMEZONE"
              className="mb-2"
            />
            <LocalTime timeZone={site.timezone} className="font-mono text-[12.5px] text-fg-3" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="md:col-span-3 md:col-start-6" aria-label="Footer navigation">
          <span className="label mb-3 block">Navigate</span>
          <ul className="space-y-2">
            {navigation.map((item) => {
              const hasExplicitHref = "href" in item && Boolean(item.href);
              const href = hasExplicitHref ? (item.href as string) : `/#${item.id}`;
              return (
                <li key={item.id}>
                  <a
                    href={href}
                    className="group flex items-center gap-2 font-mono text-[13px] text-fg-2 transition-colors hover:text-fg"
                  >
                    <span className="text-[10px] text-fg-3 transition-colors group-hover:text-accent-ink">
                      ›
                    </span>
                    {item.path}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Social */}
        <div className="md:col-span-3">
          <span className="label mb-3 block">Elsewhere</span>
          <ul className="space-y-2">
            {activeSocials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[13px] text-fg-2 transition-colors hover:text-fg"
                >
                  {socialIcon(s.label, 14)}
                  <span>{s.handle || s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-frame flex flex-wrap items-center justify-between gap-4 border-t border-line py-5">
        <span className="font-mono text-[11.5px] text-fg-3">
          &copy;{" "}
          <Suspense fallback="2026">
            <CopyrightYear />
          </Suspense>{" "}
          {site.name}. All rights reserved.
        </span>
        {/* {site.sourceUrl ? (
          <a
            href={site.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11.5px] text-fg-3 link-underline hover:text-fg"
          >
            View source
          </a>
        ) : null} */}
      </div>
    </footer>
  );
}
