/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SKILLS — the technology map rendered in the "Stack" section.
 *
 *  - Add / remove items freely. Set `hidden: true` to keep an entry in the
 *    file without showing it.
 *  - Remove a whole category by deleting it (or hiding all of its items).
 *  - No proficiency levels on purpose. The small number next to an item is
 *    computed from `projects.ts`: it counts the projects on this site that
 *    list that technology in their `stack`. Evidence, not self-rating.
 *    Keep names identical in both files for the count to match
 *    (matching is case-insensitive).
 *
 *  NOTE: the list below is a broad starter set — trim it to what you actually
 *  use or want to be hired for.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type SkillIcon =
  | "code"
  | "layout"
  | "server"
  | "database"
  | "cloud"
  | "flask"
  | "chart";

export type Skill = {
  name: string;
  /** Optional short qualifier, e.g. "App Router" or "ES2023+". */
  note?: string;
  hidden?: boolean;
};

export type SkillCategory = {
  id: string;
  title: string;
  /** One line describing what you do with this group. */
  summary: string;
  icon: SkillIcon;
  items: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    summary: "Core programming languages for data engineering, automation and web platforms.",
    icon: "code",
    items: [
      { name: "Python", note: "Distributed systems, RAG & data" },
      { name: "TypeScript", note: "Type-safe full-stack" },
      { name: "JavaScript", note: "Web platforms & ExtendScript" },
      { name: "Java", note: "Enterprise backend" },
      { name: "SQL", note: "PostgreSQL & MySQL" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & UI/UX",
    summary: "Responsive, accessible user interfaces and empirical design systems.",
    icon: "layout",
    items: [
      { name: "Tailwind CSS", note: "Design system & utilities" },
      { name: "Next.js", note: "React 19 Server Components" },
      { name: "React", note: "Interactive web applications" },
      { name: "Responsive Design", note: "Mobile-first & adaptive layout" },
      { name: "UI/UX Design", note: "UEQ benchmarking & usability" },
      { name: "Figma", note: "Wireframing & component specs" },
      { name: "Vue", note: "Interactive prototypes" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    summary: "High-concurrency services, event-driven sockets and deterministic state machines.",
    icon: "server",
    items: [
      { name: "REST APIs", note: "Service contracts & controllers" },
      { name: "Node.js", note: "Asynchronous WebSocket gateway" },
      { name: "Laravel", note: "Full-stack web service" },
      { name: "Spring Boot", note: "B2B state machine core" },
      { name: "Auth & Authorization", note: "BPS SSO & granular RBAC" },
      { name: "Automation", note: "Batch pipelines & cron daemons" },
    ],
  },
  {
    id: "data-storage",
    title: "Databases & ORM",
    summary: "Relational modeling, multi-schema partitioning and type-safe persistence.",
    icon: "database",
    items: [
      { name: "PostgreSQL", note: "Multi-schema enterprise database" },
      { name: "Prisma", note: "Type-safe ORM & migrations" },
      { name: "MySQL", note: "Relational persistence" },
    ],
  },
  {
    id: "data",
    title: "Data Science & Big Data",
    summary: "Large-scale telemetry processing, spatial algorithms and automated pipelines.",
    icon: "chart",
    items: [
      { name: "Apache Spark", note: "PySpark & distributed AIS clusters" },
      { name: "Big Data Processing", note: "Billion-scale trajectory telemetry" },
      { name: "ETL Pipelines", note: "Batch extraction & cleaning" },
      { name: "SQL & Analytics", note: "Aggregation & official statistics" },
      { name: "Pandas", note: "Analytical tabulations" },
      { name: "Geospatial Analysis", note: "Maritime AoI, DLKr & GIS" },
      { name: "Data Visualization", note: "Leaflet GIS & analytical charts" },
      { name: "Data Quality", note: "Anomaly pruning & ground truth" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Infrastructure",
    summary: "Containerization, version control workflows and deployment pipelines.",
    icon: "cloud",
    items: [
      { name: "Docker", note: "Containerized environments" },
      { name: "Git", note: "Trunk-based version control" },
      { name: "GitHub", note: "Code review & CI workflows" },
      { name: "Vercel", note: "Production edge hosting" },
    ],
  },
];

/** Categories with hidden items removed and empty categories dropped. */
export const visibleSkillCategories = skillCategories
  .map((c) => ({ ...c, items: c.items.filter((i) => !i.hidden) }))
  .filter((c) => c.items.length > 0);
