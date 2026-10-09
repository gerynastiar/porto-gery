import { ArrowDown, Download } from "lucide-react";
import { site, activeSocials } from "@/content/site";
import { Emphasis } from "@/lib/format";
import { ButtonLink } from "@/components/ui/button-link";
import { MonogramFigure } from "@/components/monogram-figure";
import { socialIcon } from "@/components/ui/brand-icons";
import { HeroReveal } from "./hero-reveal";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="shell relative flex min-h-dvh flex-col pt-28 pb-16 lg:pt-36"
    >
      {/* ── Grid layout ── */}
      <div className="flex flex-1 flex-col gap-12 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
        {/* Copy column */}
        <div className="lg:col-span-7 xl:col-span-6">
          <HeroReveal>
            {/* Kicker */}
            <p className="label mb-6 flex items-center gap-2">
              <span className="inline-block size-1.5 bg-accent" aria-hidden />
              {site.tagline}
            </p>

            {/* Headline */}
            <h1 className="font-serif text-display text-balance">
              <Emphasis
                text={site.headline}
                className="text-accent-ink not-italic font-serif italic"
              />
            </h1>

            {/* Intro */}
            <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-ink-2 text-pretty">
              {site.intro}
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="#work" icon={<ArrowDown size={16} strokeWidth={1.75} />} external={false}>
                View projects
              </ButtonLink>
              {site.resumeUrl ? (
                <ButtonLink
                  href={site.resumeUrl}
                  variant="secondary"
                  icon={<Download size={16} strokeWidth={1.75} />}
                  download
                  external={false}
                >
                  Résumé
                </ButtonLink>
              ) : (
                <ButtonLink href="#contact" variant="secondary" external={false}>
                  Get in touch
                </ButtonLink>
              )}
            </div>

            {/* Social row */}
            {activeSocials.length > 0 ? (
              <ul className="mt-8 flex items-center gap-5" aria-label="Social links">
                {activeSocials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-ink-3 transition-colors hover:text-ink"
                    >
                      {socialIcon(s.label, 16)}
                      <span>{s.handle || s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </HeroReveal>
        </div>

        {/* Monogram column */}
        <div className="lg:col-span-5 xl:col-start-8 xl:col-span-5">
          <HeroReveal delay={0.18}>
            <MonogramFigure />
          </HeroReveal>
        </div>
      </div>

      {/* Scroll indicator — purely decorative, hidden on mobile. */}
      <div className="hidden justify-center pt-8 lg:flex" aria-hidden>
        <span className="flex flex-col items-center gap-2 text-ink-3">
          <span className="font-mono text-[10px] uppercase tracking-widest">scroll</span>
          <span className="h-8 w-px bg-ink-3/40" />
        </span>
      </div>
    </section>
  );
}
