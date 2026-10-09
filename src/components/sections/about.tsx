import { about } from "@/content/about";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { pad } from "@/lib/format";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="shell py-24 md:py-32">
      <SectionHeading
        index="03"
        label="About"
        id="about-heading"
        title="Who I am"
      />

      <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-8">
        {/* Pull-quote */}
        <Reveal className="md:col-span-12">
          <blockquote className="border-l-2 border-accent pl-6 font-serif text-[1.35rem] italic leading-snug text-ink md:text-[1.6rem]">
            &ldquo;{about.pullQuote}&rdquo;
          </blockquote>
        </Reveal>

        {/* Background */}
        <Reveal className="md:col-span-7">
          <h3 className="label mb-4">Background</h3>
          <div className="space-y-4 text-[1.0625rem] leading-relaxed text-ink-2">
            {about.background.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        {/* Sidebar: principles + interests */}
        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9 space-y-10">
          {/* Approach */}
          <div>
            <h3 className="label mb-5">Approach</h3>
            <ol className="space-y-5">
              {about.principles.map((p, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="mt-0.5 font-mono text-[11px] text-accent-ink shrink-0">
                    {pad(i + 1)}
                  </span>
                  <div>
                    <span className="font-medium text-ink">{p.title}</span>
                    <p className="mt-1 text-ink-2 leading-relaxed">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Interests */}
          <div>
            <h3 className="label mb-4">Interests</h3>
            <ul className="flex flex-wrap gap-1.5">
              {about.interests.map((t) => (
                <li
                  key={t}
                  className="border border-rule px-2.5 py-1 text-[12px] text-ink-2"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Off the clock */}
          {about.offTheClock && about.offTheClock.length > 0 ? (
            <div>
              <h3 className="label mb-4">Off the clock</h3>
              <ul className="space-y-1 text-sm text-ink-2">
                {about.offTheClock.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 size-1 shrink-0 bg-ink-3" aria-hidden />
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
