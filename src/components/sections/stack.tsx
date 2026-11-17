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
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionGrid } from "@/components/ui/section-grid";
import { Reveal } from "@/components/ui/reveal";
import { TechIcon } from "@/components/ui/tech-icons";

const iconMap: Record<SkillIcon, React.ReactNode> = {
  code: <Code2 size={15} strokeWidth={1.5} />,
  layout: <LayoutTemplate size={15} strokeWidth={1.5} />,
  server: <Server size={15} strokeWidth={1.5} />,
  database: <Database size={15} strokeWidth={1.5} />,
  cloud: <Cloud size={15} strokeWidth={1.5} />,
  flask: <FlaskConical size={15} strokeWidth={1.5} />,
  chart: <ChartColumn size={15} strokeWidth={1.5} />,
};

export function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="px-frame section-grid relative border-t border-line py-10 md:py-14 overflow-hidden"
    >
      <SectionGrid />
      <SectionHeading
        id="stack-heading"
        title="Tools of the trade"
        intro="Organised by role, not importance. Core languages, modern frameworks, and data platforms powering my systems."
        path="~/stack"
        command="cat stack.json"
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSkillCategories.map((cat, ci) => (
          <Reveal
            key={cat.id}
            delay={ci * 0.05}
            className="flex flex-col h-full rounded-xl border border-line bg-muted/40 p-5"
          >
            {/* Category header */}
            <div className="mb-4 flex items-center gap-2.5">
              <span className="text-accent-ink">{iconMap[cat.icon]}</span>
              <h3 className="text-[13.5px] font-semibold text-fg">{cat.title}</h3>
            </div>
            <p className="mb-4 text-[12.5px] text-fg-3 leading-relaxed">{cat.summary}</p>

            {/* Tech logos flex cluster */}
            <div className="border-t border-line pt-4 mt-auto">
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group relative flex size-9 items-center justify-center rounded-lg border border-line bg-surface text-fg-2 transition-all duration-200 hover:scale-105 hover:border-accent hover:bg-muted/80 hover:text-accent cursor-pointer"
                    tabIndex={0}
                    role="img"
                    aria-label={skill.name}
                  >
                    <TechIcon name={skill.name} size={18} />

                    {/* Floating tooltip on hover */}
                    <div className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 hidden -translate-x-1/2 flex-col items-center group-hover:flex group-focus:flex">
                      <div className="whitespace-nowrap rounded-md bg-fg px-2.5 py-1 font-mono text-[11px] font-medium text-surface shadow-md">
                        <span>{skill.name}</span>
                        {skill.note ? (
                          <span className="ml-1.5 text-[10px] text-fg-3">
                            ({skill.note})
                          </span>
                        ) : null}
                      </div>
                      <div className="-mt-0.5 size-1.5 rotate-45 bg-fg" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
