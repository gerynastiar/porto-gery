import { Reveal } from "./reveal";
import { Prompt } from "./prompt";

type SectionHeadingProps = {
  /** Heading id, referenced by the section's aria-labelledby. */
  id: string;
  title: string;
  intro?: string;
  /** Directory label shown above the title, e.g. "~/stack". */
  path: string;
  /**
   * Optional terminal command. When set, a full prompt line replaces the
   * plain path label — use sparingly (hero, projects, about).
   */
  command?: string;
  /** Optional element aligned to the right of the title on wide screens. */
  aside?: React.ReactNode;
};

export function SectionHeading({ id, title, intro, path, command, aside }: SectionHeadingProps) {
  return (
    <Reveal as="div" className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0 max-w-2xl">
        {command ? (
          <Prompt path={path} command={command} className="mb-3" />
        ) : (
          <p className="mb-3 font-mono text-[12.5px] leading-6 text-fg-3" aria-hidden>
            <span className="text-accent-ink">#</span> {path}
          </p>
        )}
        <h2 id={id} className="text-headline font-semibold text-balance text-fg">
          {title}
        </h2>
        {intro ? (
          <p className="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-pretty text-fg-2">{intro}</p>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </Reveal>
  );
}
