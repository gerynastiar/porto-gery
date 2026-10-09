import {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Cloud,
  FlaskConical,
  ChartColumn,
} from "lucide-react";
import { visibleSkillCategories, type SkillIcon } from "@/content/skills";
import { projectCountFor } from "@/content/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const iconMap: Record<SkillIcon, React.ReactNode> = {
  code: <Code2 size={16} strokeWidth={1.5} />,
  layout: <LayoutTemplate size={16} strokeWidth={1.5} />,
  server: <Server size={16} strokeWidth={1.5} />,
  database: <Database size={16} strokeWidth={1.5} />,
  cloud: <Cloud size={16} strokeWidth={1.5} />,
  flask: <FlaskConical size={16} strokeWidth={1.5} />,
  chart: <ChartColumn size={16} strokeWidth={1.5} />,
};

export function StackSection() {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="shell py-24 md:py-32">
      <SectionHeading
        index="02"
        label="Stack"
        id="stack-heading"
        title="Tools of the trade"
        intro="The technologies I reach for most often. Arranged by role, not importance — every layer matters."
      />

      <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleSkillCategories.map((cat, ci) => (
          <Reveal key={cat.id} delay={ci * 0.06} className="group">
            {/* Category header */}
            <div className="mb-4 flex items-center gap-2.5 text-ink-3">
              {iconMap[cat.icon]}
              <h3 className="text-sm font-medium text-ink">{cat.title}</h3>
            </div>
            <p className="mb-5 text-[13px] text-ink-3 leading-relaxed">{cat.summary}</p>

            {/* Skill list */}
            <ul className="space-y-1 border-t border-rule pt-4">
              {cat.items.map((skill) => {
                const count = projectCountFor(skill.name);
                return (
                  <li
                    key={skill.name}
                    className="flex items-baseline justify-between py-1 text-sm text-ink-2 transition-colors hover:text-ink"
                  >
                    <span>
                      {skill.name}
                      {skill.note ? (
                        <span className="ml-1 font-mono text-[10px] text-ink-3">
                          {skill.note}
                        </span>
                      ) : null}
                    </span>
                    {count > 0 ? (
                      <span
                        className="font-mono text-[10px] text-accent-ink"
                        title={`Used in ${count} project${count > 1 ? "s" : ""} on this site`}
                      >
                        ×{count}
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>

      <p className="mt-10 text-xs text-ink-3 max-w-xl">
        The <span className="text-accent-ink font-mono">×n</span> next to a technology counts how
        many projects on this site list it — evidence rather than self-assessment.
      </p>
    </section>
  );
}
