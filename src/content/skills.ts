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
    summary: "What I think and write in.",
    icon: "code",
    items: [
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Python" },
      { name: "SQL" },
      { name: "Go" },
      { name: "PHP" },
      { name: "Java" },
      { name: "C++", hidden: true },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    summary: "Interfaces that are fast, accessible and responsive.",
    icon: "layout",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Vue" },
      { name: "Tailwind CSS" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Responsive Design" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    summary: "APIs, services and the rules that keep data correct.",
    icon: "server",
    items: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "NestJS" },
      { name: "FastAPI" },
      { name: "Django" },
      { name: "Laravel" },
      { name: "REST APIs" },
      { name: "Auth & Authorization" },
    ],
  },
  {
    id: "data-storage",
    title: "Databases",
    summary: "Modelling, querying and caching data.",
    icon: "database",
    items: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "Redis" },
      { name: "MongoDB" },
      { name: "SQLite" },
      { name: "Supabase" },
      { name: "Firebase" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    summary: "Shipping, hosting and keeping things running.",
    icon: "cloud",
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Linux" },
      { name: "CI/CD" },
      { name: "Nginx" },
      { name: "Vercel" },
      { name: "AWS" },
      { name: "Google Cloud" },
    ],
  },
  {
    id: "testing",
    title: "Tools & Testing",
    summary: "Confidence before merge, consistency after.",
    icon: "flask",
    items: [
      { name: "Vitest" },
      { name: "Jest" },
      { name: "Playwright" },
      { name: "Postman" },
      { name: "ESLint" },
      { name: "Prettier" },
      { name: "VS Code" },
    ],
  },
  {
    id: "data",
    title: "Data Science & Big Data",
    summary: "Distributed computing, analytical modeling and ETL pipelines.",
    icon: "chart",
    items: [
      { name: "Python" },
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "PyTorch" },
      { name: "Scikit-Learn" },
      { name: "Apache Spark" },
      { name: "ETL Pipelines" },
      { name: "SQL & Analytics" },
      { name: "Data Visualization" },
      { name: "Big Data Processing" },
    ],
  },
];

/** Categories with hidden items removed and empty categories dropped. */
export const visibleSkillCategories = skillCategories
  .map((c) => ({ ...c, items: c.items.filter((i) => !i.hidden) }))
  .filter((c) => c.items.length > 0);
