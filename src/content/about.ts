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
  pullQuote: "Good software is reliable; great data systems turn complexity into clarity.",

  /** 1–3 short paragraphs. */
  background: [
    "I'm a software engineer and data scientist / big data researcher based in Indonesia.",
    "My work bridges production software architecture and large-scale data science — from engineering clean full-stack applications and high-throughput APIs to designing distributed data pipelines, statistical analysis, and machine learning models for research and real-world impact.",
    "Whether architecting big data processing pipelines, running analytical experiments, or deploying production-ready services, I prioritize clean architecture, reproducibility, and systems that withstand real-world demands.",
  ],

  /** How you approach problems — rendered as a numbered list. */
  principles: [
    {
      title: "Workflow rigor & deep data understanding",
      body: "Before writing code or training models, I map the domain workflow and data lineage. Clean data contracts and robust architecture always precede complex algorithms.",
    },
    {
      title: "Reproducible, explicit, observable",
      body: "In both software systems and research experiments, reproducibility is paramount. I prioritize explicit data schemas, typed interfaces, and transparent telemetry so pipelines and findings can be audited with confidence.",
    },
    {
      title: "Engineering that scales from research to production",
      body: "Research shouldn't stay trapped in notebooks. I engineer systems with modular pipelines, typed boundaries, and performance benchmarks that deploy seamlessly into production.",
    },
  ] satisfies Principle[],

  /** Areas you're actively exploring. */
  interests: [
    "Big data architectures & distributed computing",
    "Data science, statistics & machine learning",
    "Full-stack software engineering & backend systems",
    "ETL pipelines, data quality & streaming analytics",
    "Applied research & computational modeling",
  ],

  /** Optional — things outside of work. */
  offTheClock: [
    "Reading research papers & data publications",
    "Exploring open-source datasets & tools",
    "Coffee brewing & side coding experiments",
  ],
};
