import { about } from "@/content/about";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionGrid } from "@/components/ui/section-grid";
import { Reveal } from "@/components/ui/reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="px-frame section-grid relative border-t border-line py-10 md:py-14 overflow-hidden"
    >
      <SectionGrid />
      <SectionHeading
        id="about-heading"
        title="About"
        path="~/about"
        command="cat bio.md"
      />

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-12">
        {/* Main prose */}
        <Reveal className="space-y-8 md:col-span-8">
          <div className="space-y-4 text-[15px] leading-relaxed text-fg-2">
            {about.background.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Principles - clean typographic grid without card boxes */}
          <div className="pt-6 border-t border-line">
            <h3 className="label mb-5">How I work</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {about.principles.map((p, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-accent-ink font-semibold">
                      0{i + 1}.
                    </span>
                    <span className="text-[13.5px] font-semibold text-fg">
                      {p.title}
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-fg-3">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Sidebar */}
        <Reveal delay={0.06} className="space-y-8 md:col-span-4">
          <div>
            <h3 className="label mb-3">Interests</h3>
            <ul className="flex flex-wrap gap-1.5">
              {about.interests.map((t) => (
                <li key={t} className="tag text-[12px]">{t}</li>
              ))}
            </ul>
          </div>

          {about.offTheClock && about.offTheClock.length > 0 ? (
            <div>
              <h3 className="label mb-3">Outside work</h3>
              <ul className="space-y-2 text-[13px] text-fg-2">
                {about.offTheClock.map((item) => (
                  <li key={item} className="flex gap-2 items-start">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
