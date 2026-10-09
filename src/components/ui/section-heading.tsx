import { Reveal } from "./reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** Optional element aligned to the right of the title on wide screens. */
  aside?: React.ReactNode;
  id?: string;
};

/**
 * Editorial section header: a ruled line, a mono section index on the left
 * column, and a serif title on the content columns.
 */
export function SectionHeading({ index, label, title, intro, aside, id }: SectionHeadingProps) {
  return (
    <header className="grid gap-y-5 border-t border-rule pt-5 md:grid-cols-12 md:gap-x-8">
      <div className="flex items-baseline gap-3 md:col-span-3">
        <span className="label text-accent-ink!">§{index}</span>
        <span className="label">{label}</span>
      </div>
      <Reveal className="md:col-span-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id={id} className="max-w-3xl font-serif text-headline text-balance">
            {title}
          </h2>
          {aside}
        </div>
        {intro ? (
          <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-2 text-pretty">
            {intro}
          </p>
        ) : null}
      </Reveal>
    </header>
  );
}
