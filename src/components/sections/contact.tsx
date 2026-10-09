import { Mail, ArrowUpRight, Download } from "lucide-react";
import { site, activeSocials } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { socialIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="shell py-24 md:py-32">
      <SectionHeading
        index="05"
        label="Contact"
        id="contact-heading"
        title="Let's talk"
        intro="Got a project idea, an open role, or just want to say hello? I'm always happy to hear from people who build things."
      />

      <Reveal className="mt-14 grid gap-12 md:grid-cols-12 md:gap-8">
        {/* Email CTA */}
        <div className="md:col-span-7">
          {site.email ? (
            <>
              <span className="label mb-4 block">Email</span>
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-3 font-serif text-[1.4rem] leading-tight italic text-ink transition-colors hover:text-accent-ink md:text-[1.8rem]"
              >
                {site.email}
                <Mail size={20} strokeWidth={1.5} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              </a>
            </>
          ) : (
            <p className="text-ink-2 text-sm">Email not yet configured — update <code className="font-mono text-xs">src/content/site.ts</code>.</p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {site.email ? (
              <ButtonLink href={`mailto:${site.email}`} icon={<Mail size={16} strokeWidth={1.5} />}>
                Send an email
              </ButtonLink>
            ) : null}
            {site.resumeUrl ? (
              <ButtonLink
                href={site.resumeUrl}
                variant="secondary"
                icon={<Download size={16} strokeWidth={1.5} />}
                download
                external={false}
              >
                Download résumé
              </ButtonLink>
            ) : null}
          </div>
        </div>

        {/* Social links */}
        <div className="md:col-span-4 md:col-start-9">
          <span className="label mb-4 block">Elsewhere</span>
          <ul className="divide-y divide-rule border-t border-b border-rule">
            {activeSocials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-3.5 text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  <span className="flex items-center gap-2.5">
                    {socialIcon(s.label, 16)}
                    {s.label}
                  </span>
                  <ArrowUpRight size={14} className="text-ink-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
