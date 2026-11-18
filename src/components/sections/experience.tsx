import { experience, experienceTypeLabel } from "@/content/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionGrid } from "@/components/ui/section-grid";
import { PlaceholderTag } from "@/components/ui/placeholder-tag";
import { Reveal } from "@/components/ui/reveal";

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="px-frame section-grid relative border-t border-line py-10 md:py-14 overflow-hidden"
    >
      <SectionGrid />
      <SectionHeading
        id="experience-heading"
        title="Experience & Education"
        intro="Career history, engineering roles, and academic foundation in computational statistics."
        path="~/log"
        command="cat timeline.log"
      />

      <div className="mt-12 divide-y divide-line border-t border-b border-line">
        {experience.map((entry, i) => (
          <Reveal key={i} as="article" delay={i * 0.04}>
            <div className="grid gap-4 py-7 md:grid-cols-12 md:gap-8">
              {/* Date & type */}
              <div className="md:col-span-3">
                <span className="font-mono text-[12px] tabular-nums text-fg-3">
                  {entry.start}
                  {entry.end !== null ? ` – ${entry.end}` : " – Present"}
                </span>
                <span className="label mt-1 block">{experienceTypeLabel[entry.type]}</span>
              </div>

              {/* Content */}
              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-medium text-fg">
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
                  <span className="text-[13.5px] text-fg-2">@ {entry.organization}</span>
                  {entry.location ? (
                    <span className="font-mono text-[11px] text-fg-3">{entry.location}</span>
                  ) : null}
                  <PlaceholderTag show={entry.placeholder} file="experience.ts" />
                </div>

                <p className="mt-2 text-[13.5px] leading-relaxed text-fg-2">{entry.description}</p>

                {/* Tags
                {entry.tags && entry.tags.length > 0 ? (
                  <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {entry.tags.map((t, i) => (
                      <li key={`${t}-${i}`} className="tag">{t}</li>
                    ))}
                  </ul>
                ) : null} */}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
