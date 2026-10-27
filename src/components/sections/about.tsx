import { about } from "@/content/about";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionGrid } from "@/components/ui/section-grid";
import { Reveal } from "@/components/ui/reveal";
import { pad } from "@/lib/format";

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
        title="Who I am"
        path="~/about"
        command="cat bio.md"
      />

      <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-8">
        {/* Pull-quote */}
        <Reveal className="md:col-span-12">
          <div className="rounded-xl border border-line bg-muted/40 p-6 md:p-7">
            <p className="text-[1.05rem] md:text-[1.125rem] leading-relaxed text-fg">
              &ldquo;{about.pullQuote}&rdquo;
            </p>
          </div>
        </Reveal>

        {/* Background */}
        <Reveal className="md:col-span-7">
          <h3 className="label mb-4">Background</h3>
          <div className="space-y-4 text-[0.9375rem] leading-relaxed text-fg-2">
            {about.background.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        {/* Sidebar */}
        <Reveal delay={0.08} className="space-y-8 md:col-span-4 md:col-start-9">
          {/* Approach */}
          <div>
            <h3 className="label mb-4">Approach</h3>
            <ol className="space-y-4">
              {about.principles.map((p, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 shrink-0 font-mono text-[11px] text-accent-ink">
                    {pad(i + 1)}
                  </span>
                  <div className="text-[13.5px]">
                    <span className="font-medium text-fg">{p.title}</span>
                    <p className="mt-1 leading-relaxed text-fg-2">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Interests */}
          <div>
            <h3 className="label mb-3">Interests</h3>
            <ul className="flex flex-wrap gap-1.5">
              {about.interests.map((t) => (
                <li key={t} className="tag">{t}</li>
              ))}
            </ul>
          </div>

          {/* Off the clock */}
          {about.offTheClock && about.offTheClock.length > 0 ? (
            <div>
              <h3 className="label mb-3">Off the clock</h3>
              <ul className="space-y-1.5 text-[13.5px] text-fg-2">
                {about.offTheClock.map((item) => (
                  <li key={item} className="flex gap-2 items-start">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    {item}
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
