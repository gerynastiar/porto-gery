import { experience, experienceTypeLabel } from "@/content/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { PlaceholderTag } from "@/components/ui/placeholder-tag";
import { Reveal } from "@/components/ui/reveal";

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <section id="experience" aria-labelledby="experience-heading" className="shell py-24 md:py-32">
      <SectionHeading
        index="04"
        label="Log"
        id="experience-heading"
        title="Where I've been"
        intro="Employment, education and significant projects — in reverse chronological order."
      />

      <div className="mt-14 divide-y divide-rule border-t border-b border-rule">
        {experience.map((entry, i) => (
          <Reveal key={i} as="article" className="grid gap-4 py-6 md:grid-cols-12 md:gap-8">
            {/* Date & type */}
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 md:col-span-3">
              <span className="font-mono text-xs tabular-nums text-ink-3">
                {entry.start}
                {entry.end !== null ? ` – ${entry.end}` : " – Present"}
              </span>
              <span className="label">{experienceTypeLabel[entry.type]}</span>
            </div>

            {/* Content */}
            <div className="md:col-span-9">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-sm font-medium">
                  {entry.href ? (
                    <a
                      href={entry.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline"
                    >
                      {entry.role}
                    </a>
                  ) : (
                    entry.role
                  )}
                </h3>
                <span className="text-sm text-ink-2">@ {entry.organization}</span>
                {entry.location ? (
                  <span className="font-mono text-[10px] text-ink-3">{entry.location}</span>
                ) : null}
                <PlaceholderTag show={entry.placeholder} file="experience.ts" />
              </div>

              <p className="mt-2 text-sm text-ink-2 leading-relaxed">{entry.description}</p>

              {entry.tags && entry.tags.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {entry.tags.map((t) => (
                    <li
                      key={t}
                      className="border border-rule px-2 py-px font-mono text-[10px] text-ink-3"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
