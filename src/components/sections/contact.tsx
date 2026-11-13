"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
} from "lucide-react";
import { site, activeSocials } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionGrid } from "@/components/ui/section-grid";
import { Reveal } from "@/components/ui/reveal";
import {
  GitHubIcon,
  LinkedInIcon,
  InstagramIcon,
  TikTokIcon,
  socialIcon,
} from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!site.email) return;
    void navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const githubSocial = activeSocials.find((s) => s.label.toLowerCase() === "github");
  const linkedinSocial = activeSocials.find((s) => s.label.toLowerCase() === "linkedin");
  const instagramSocial = activeSocials.find((s) => s.label.toLowerCase() === "instagram");
  const tiktokSocial = activeSocials.find((s) => s.label.toLowerCase() === "tiktok");
  const otherSocials = activeSocials.filter(
    (s) => !["github", "linkedin", "instagram", "tiktok"].includes(s.label.toLowerCase())
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="px-frame section-grid relative border-t border-line py-10 md:py-14 overflow-hidden"
    >
      <SectionGrid />
      <SectionHeading
        id="contact-heading"
        title="Get in touch"
        intro="Open to full-time roles, engineering collaborations, or technical research discussions. Reach out directly through any of my channels."
        path="~/contact"
        command="cat channels.json"
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* ── GitHub Card ── */}
        {githubSocial && (
          <Reveal delay={0.04} className="h-full">
            <a
              href={githubSocial.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col justify-between rounded-xl border border-line bg-surface/80 p-6 transition-all duration-200 hover:border-line-strong hover:bg-surface hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-lg border border-line bg-muted text-fg transition-colors group-hover:border-line-strong">
                    <GitHubIcon size={20} />
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-fg-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                  />
                </div>
                <h3 className="mt-4 text-[1.05rem] font-semibold text-fg">
                  GitHub
                </h3>
                <p className="mt-1 font-mono text-[12px] text-accent-ink">
                  {githubSocial.handle || "@gerynastiar"}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-fg-2">
                  Repositories, distributed systems experiments, ETL pipelines, and open-source contributions.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 font-mono text-[12px] font-medium text-fg-3 group-hover:text-fg transition-colors">
                <span>View repositories</span>
                <span className="text-accent-ink">→</span>
              </div>
            </a>
          </Reveal>
        )}

        {/* ── LinkedIn Card ── */}
        {linkedinSocial && (
          <Reveal delay={0.08} className="h-full">
            <a
              href={linkedinSocial.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col justify-between rounded-xl border border-line bg-surface/80 p-6 transition-all duration-200 hover:border-line-strong hover:bg-surface hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-lg border border-line bg-muted text-[#0a66c2] transition-colors group-hover:border-line-strong">
                    <LinkedInIcon size={20} />
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-fg-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                  />
                </div>
                <h3 className="mt-4 text-[1.05rem] font-semibold text-fg">
                  LinkedIn
                </h3>
                <p className="mt-1 font-mono text-[12px] text-accent-ink">
                  {linkedinSocial.handle || "in/gerynastiar"}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-fg-2">
                  Professional timeline, work history, endorsements, and software engineering career updates.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 font-mono text-[12px] font-medium text-fg-3 group-hover:text-fg transition-colors">
                <span>Connect on LinkedIn</span>
                <span className="text-accent-ink">→</span>
              </div>
            </a>
          </Reveal>
        )}

        {/* ── Instagram Card ── */}
        {instagramSocial && (
          <Reveal delay={0.12} className="h-full">
            <a
              href={instagramSocial.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col justify-between rounded-xl border border-line bg-surface/80 p-6 transition-all duration-200 hover:border-line-strong hover:bg-surface hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-lg border border-line bg-muted text-[#e1306c] transition-colors group-hover:border-line-strong">
                    <InstagramIcon size={20} />
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-fg-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                  />
                </div>
                <h3 className="mt-4 text-[1.05rem] font-semibold text-fg">
                  Instagram
                </h3>
                <p className="mt-1 font-mono text-[12px] text-accent-ink">
                  {instagramSocial.handle || "@grynstr"}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-fg-2">
                  Personal updates, engineering lifestyle, visual highlights, and creative side projects.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 font-mono text-[12px] font-medium text-fg-3 group-hover:text-fg transition-colors">
                <span>Follow on Instagram</span>
                <span className="text-accent-ink">→</span>
              </div>
            </a>
          </Reveal>
        )}

        {/* ── TikTok Card ── */}
        {tiktokSocial && (
          <Reveal delay={0.16} className="h-full">
            <a
              href={tiktokSocial.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full flex-col justify-between rounded-xl border border-line bg-surface/80 p-6 transition-all duration-200 hover:border-line-strong hover:bg-surface hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-lg border border-line bg-muted text-fg transition-colors group-hover:border-line-strong">
                    <TikTokIcon size={20} />
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-fg-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                  />
                </div>
                <h3 className="mt-4 text-[1.05rem] font-semibold text-fg">
                  TikTok
                </h3>
                <p className="mt-1 font-mono text-[12px] text-accent-ink">
                  {tiktokSocial.handle || "@ygerrrrrr"}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-fg-2">
                  Short-form tech content, coding breakdowns, project demos, and developer culture.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 font-mono text-[12px] font-medium text-fg-3 group-hover:text-fg transition-colors">
                <span>Watch on TikTok</span>
                <span className="text-accent-ink">→</span>
              </div>
            </a>
          </Reveal>
        )}

        {/* ── Direct Email Card ── */}
        {site.email && (
          <Reveal delay={0.2} className="h-full">
            <div className="group relative flex h-full flex-col justify-between rounded-xl border border-line bg-surface/80 p-6 transition-all duration-200 hover:border-line-strong hover:bg-surface hover:shadow-xs">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-lg border border-accent/25 bg-accent-soft text-accent-ink">
                    <Mail size={19} strokeWidth={1.75} />
                  </div>
                  {/* <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/25 bg-signal-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-signal">
                    <span className="size-1.5 rounded-full bg-signal animate-pulse" />
                    Direct
                  </span> */}
                </div>
                <h3 className="mt-4 text-[1.05rem] font-semibold text-fg">
                  Email
                </h3>
                <p className="mt-1 font-mono text-[12px] text-accent-ink truncate">
                  {site.email}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-fg-2">
                  The most reliable way to reach me for opportunities, contract work, or technical consulting.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <ButtonLink
                  href={`mailto:${site.email}`}
                  size="sm"
                  variant="primary"
                  icon={<Mail size={13} strokeWidth={1.75} />}
                >
                  Write email
                </ButtonLink>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-muted/60 px-3 font-mono text-[12px] font-medium text-fg-2 hover:bg-muted hover:text-fg transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-signal" />
                      <span className="text-signal font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      {/* ── Status & Location terminal bar ── */}
      <Reveal delay={0.16} className="mt-6">
        <div className="flex flex-col gap-4 rounded-xl border border-line bg-muted/50 p-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            {/* <span className="flex size-2 rounded-full bg-signal" /> */}
            <span className="font-mono text-[13px] text-fg font-medium">
              {site.availability.label}
            </span>
            <span className="hidden sm:inline font-mono text-[12px] text-fg-3">
              - Typically responds within 24 hours
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[12px] text-fg-3">
            {site.location && (
              <span className="flex items-center gap-1.5">
                <MapPin size={13} strokeWidth={1.75} className="text-accent-ink" />
                <span>{site.location} ({site.timezone})</span>
              </span>
            )}
            {otherSocials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-fg transition-colors"
              >
                {socialIcon(s.label, 13)}
                <span>{s.label}</span>
                {s.handle ? <span className="text-accent-ink">{s.handle}</span> : null}
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
