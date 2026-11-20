import {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Cloud,
  FlaskConical,
  ChartColumn,
  ShieldAlert,
  Network,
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
  shield: <ShieldAlert size={15} strokeWidth={1.5} />,
  network: <Network size={15} strokeWidth={1.5} />,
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
        title="Tech Stack"
        intro="Languages, frameworks, databases, and data processing tools used across software engineering and analytics."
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
            <p className="mb-4 text-[12.5px] text-fg-3 leading-relaxed sm:min-h-[4.9em]">{cat.summary}</p>

            {/* Tech logos flex cluster */}
            <div className="relative border-t border-line pt-4">
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <div key={skill.name} className="group">
                    <div
                      className="flex size-9 items-center justify-center rounded-lg border border-line bg-surface text-fg-2 transition-all duration-200 group-hover:scale-105 group-hover:border-accent group-hover:bg-muted/80 group-hover:text-accent group-focus-within:border-accent group-focus-within:text-accent cursor-pointer"
                      tabIndex={0}
                      role="img"
                      aria-label={skill.name}
                    >
                      <TechIcon name={skill.name} size={18} />
                    </div>

                    {/* Tooltip anchored to the icon cluster (outside the scaled icon) so it stays inside the card */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-full z-40 mb-2 hidden justify-center group-hover:flex group-focus-within:flex">
                      <div className="max-w-full rounded-md bg-fg px-2.5 py-1.5 text-center font-mono text-[11px] font-medium leading-snug text-surface shadow-md">
                        <div>{skill.name}</div>
                        {skill.note ? (
                          <div className="text-[10px] font-normal opacity-70">{skill.note}</div>
                        ) : null}
                      </div>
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



