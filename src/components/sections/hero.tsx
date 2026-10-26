import Image from "next/image";
import { ArrowDown, Download, MapPin, Terminal } from "lucide-react";
import { site, activeSocials } from "@/content/site";
import { Emphasis } from "@/lib/format";
import { ButtonLink } from "@/components/ui/button-link";
import { socialIcon } from "@/components/ui/brand-icons";
import { Prompt } from "@/components/ui/prompt";
import { HeroReveal } from "./hero-reveal";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="px-frame relative flex flex-col justify-center py-12 md:py-18"
    >
      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(var(--fg) 1px,transparent 1px),linear-gradient(90deg,var(--fg) 1px,transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-3xl">
        <HeroReveal>
          {/* Header row with Avatar + whoami prompt & Name */}
          <div className="flex items-center gap-5 sm:gap-6">
            <div className="relative size-18 sm:size-22 md:size-24 shrink-0 overflow-hidden rounded-full border border-line bg-muted shadow-xs ring-4 ring-muted/60 transition-transform duration-300 hover:scale-105">
              <Image
                src={site.avatar}
                alt={`${site.name} avatar`}
                width={120}
                height={120}
                priority
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="min-w-0">
              <Prompt path="~" command="whoami" className="mb-1 sm:mb-1.5" />
              <h1 className="text-display font-semibold tracking-tight text-fg truncate">
                {site.name}
              </h1>
            </div>
          </div>

          {/* Role + location row */}
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-mono text-[1.05rem] text-accent-ink">
              {site.role}
            </span>
            {site.location ? (
              <span className="flex items-center gap-1.5 font-mono text-[13px] text-fg-3">
                <MapPin size={12} strokeWidth={1.75} aria-hidden />
                {site.location}
              </span>
            ) : null}
          </div>

          {/* Headline */}
          <p className="mt-7 max-w-xl text-[1.15rem] font-medium leading-snug tracking-tight text-fg">
            <Emphasis
              text={site.headline}
              className="text-accent-ink font-medium"
            />
          </p>

          {/* Intro */}
          <p className="mt-4 max-w-xl text-[0.975rem] leading-relaxed text-fg-2 text-pretty">
            {site.intro}
          </p>

          {/* Output block — quick facts terminal style */}
          <div className="mt-7 inline-block rounded-lg border border-line bg-muted p-4 font-mono text-[12.5px] leading-6">
            <div className="flex items-start gap-3 text-fg-3">
              <Terminal size={14} strokeWidth={1.75} className="mt-1 shrink-0 text-accent" aria-hidden />
              <div>
                <p>
                  <span className="text-path">stack</span>
                  <span className="text-fg-3"> = </span>
                  <span className="text-fg-2">["Python", "TypeScript", "SQL", "PyTorch", "Spark", "Next.js"]</span>
                </p>
                <p>
                  <span className="text-path">focus</span>
                  <span className="text-fg-3"> = </span>
                  <span className="text-fg-2">"software engineering · big data research · data science"</span>
                </p>
                <p>
                  <span className="text-path">status</span>
                  <span className="text-fg-3"> = </span>
                  <span className={site.availability.open ? "text-signal" : "text-fg-3"}>
                    "{site.availability.label}"
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink
              href="#projects"
              icon={<ArrowDown size={15} strokeWidth={1.75} />}
              external={false}
            >
              View projects
            </ButtonLink>
            {site.resumeUrl ? (
              <ButtonLink
                href={site.resumeUrl}
                variant="secondary"
                icon={<Download size={15} strokeWidth={1.75} />}
                download
                external={false}
              >
                Download résumé
              </ButtonLink>
            ) : (
              <ButtonLink href="#contact" variant="secondary" external={false}>
                Get in touch
              </ButtonLink>
            )}
          </div>

          {/* Social row */}
          {activeSocials.length > 0 ? (
            <ul className="mt-7 flex items-center gap-4" aria-label="Social links">
              {activeSocials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-mono text-[12.5px] text-fg-3 transition-colors hover:text-fg"
                  >
                    {socialIcon(s.label, 15)}
                    <span>{s.handle || s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </HeroReveal>
      </div>
    </section>
  );
}
