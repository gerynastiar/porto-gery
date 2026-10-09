/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ABOUT — who you are beyond the stack.
 *
 *  The philosophy and approach copy is written as a starting point in a
 *  first-person voice. Rewrite it until it sounds like you — that's what
 *  makes this section work. Bracketed text is a placeholder for facts only
 *  you can supply.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Principle = {
  title: string;
  body: string;
};

export const about = {
  /** Big pull-quote at the top of the section. Keep it short. */
  pullQuote: "Good software is mostly good decisions, written down clearly.",

  /** 1–3 short paragraphs. */
  background: [
    "I'm a software engineer based in Indonesia. [Add a sentence on where you started — a degree, a first job, a project that hooked you.]",
    "Most of my work sits where products meet data: web applications, the APIs behind them, and the automation that moves information between systems people already depend on. I like the unglamorous middle of a system — the schema, the edge cases, the error message someone reads at 2 a.m.",
  ],

  /** How you approach problems — rendered as a numbered list. */
  principles: [
    {
      title: "Understand the workflow first",
      body: "Before writing code I want to know who touches the data, what they do with it, and where it currently breaks. The best fix is often smaller than the first idea.",
    },
    {
      title: "Boring, explicit, observable",
      body: "I prefer well-understood tools, explicit state over clever abstractions, and systems that tell you what they're doing when something goes wrong.",
    },
    {
      title: "Leave it easier to change",
      body: "Readable code, typed boundaries and a few meaningful tests. Whoever touches it next — including me — should be able to move fast without fear.",
    },
  ] satisfies Principle[],

  /** Areas you're actively exploring. */
  interests: [
    "System design & data modelling",
    "Developer experience",
    "Process automation",
    "Data pipelines & quality",
  ],

  /** Optional — things outside of work. Remove the array to hide it. */
  offTheClock: [
    "[A hobby]",
    "[Something you're reading or learning]",
    "[Something you make or play]",
  ],
};
