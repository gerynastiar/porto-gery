import { Suspense } from "react";
import { io } from "next/cache";
import { site, activeSocials } from "@/content/site";
import { socialIcon } from "@/components/ui/brand-icons";
import { LocalTime } from "@/components/local-time";

async function CopyrightYear() {
  await io();
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {

  return (
    <footer className="border-t border-rule bg-paper-2/60" aria-label="Site footer">
      <div className="shell grid gap-8 py-12 md:grid-cols-12 md:gap-6">
        {/* Branding column */}
        <div className="md:col-span-4">
          <span className="grid size-10 place-items-center border border-ink font-serif text-xl italic leading-none">
            {site.monogram}
          </span>
          <p className="mt-4 max-w-xs text-sm text-ink-2 leading-relaxed">
            {site.name} — {site.role}
          </p>
        </div>

        {/* Links */}
        <nav className="md:col-span-3" aria-label="Footer links">
          <span className="label mb-3 block">Links</span>
          <ul className="space-y-2 text-sm text-ink-2">
            <li>
              <a href="#work" className="link-underline transition-colors hover:text-ink">
                Projects
              </a>
            </li>
            <li>
              <a href="#stack" className="link-underline transition-colors hover:text-ink">
                Stack
              </a>
            </li>
            <li>
              <a href="#about" className="link-underline transition-colors hover:text-ink">
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="link-underline transition-colors hover:text-ink">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* Social */}
        <div className="md:col-span-3">
          <span className="label mb-3 block">Elsewhere</span>
          <ul className="space-y-2 text-sm text-ink-2">
            {activeSocials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-ink"
                >
                  {socialIcon(s.label, 14)}
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div className="md:col-span-2 md:text-right">
          <span className="label mb-3 block">Local time</span>
          <LocalTime timeZone={site.timezone} className="text-sm text-ink-2" />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-rule py-5 text-xs text-ink-3">
        <span>© <Suspense fallback="2026"><CopyrightYear /></Suspense> {site.name}. All rights reserved.</span>
        {site.sourceUrl ? (
          <a
            href={site.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-ink"
          >
            Source on GitHub
          </a>
        ) : null}
      </div>
    </footer>
  );
}
