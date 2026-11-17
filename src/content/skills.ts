/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SKILLS — the technology map rendered in the "Stack" section.
 *
 *  - Categorized across core engineering, systems, databases, big data,
 *    and infrastructure.
 *  - Every entry maps directly to a dedicated vector icon in TechIcon.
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
    summary: "Core programming languages for data engineering, automation, and enterprise web platforms.",
    icon: "code",
    items: [
      { name: "Python", note: "Distributed systems, RAG & data science" },
      { name: "TypeScript", note: "Type-safe full-stack engineering" },
      { name: "JavaScript", note: "Web platforms & async execution" },
      { name: "SQL", note: "Complex queries, windowing & schemas" },
      { name: "R", note: "Statistical modeling & data analysis" },
      { name: "Java", note: "Enterprise backend & JVM services" },
      { name: "PHP", note: "Laravel & web backend development" },
      { name: "Bash", note: "Shell scripting & Linux automation" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & UI/UX",
    summary: "Modern reactive frameworks, geospatial maps, accessibility, and design systems.",
    icon: "layout",
    items: [
      { name: "Next.js", note: "React 19 Server Components & App Router" },
      { name: "React", note: "Component architectures & hooks" },
      { name: "Tailwind CSS", note: "Design system & utility styling" },
      { name: "Vue", note: "Reactive interfaces & state management" },
      { name: "HTML5", note: "Semantic structure & accessibility" },
      { name: "CSS3", note: "Modern layout, grid & animations" },
      { name: "Leaflet", note: "Interactive geospatial maps & layers" },
      { name: "Figma", note: "Component systems & prototypes" },
      { name: "UI/UX Design", note: "Usability testing & user workflows" },
      { name: "Responsive Design", note: "Mobile-first adaptive layouts" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    summary: "High-concurrency microservices, AI/RAG integrations, event sockets, and robust APIs.",
    icon: "server",
    items: [
      { name: "Node.js", note: "Asynchronous runtime & WebSocket hubs" },
      { name: "FastAPI", note: "High-throughput asynchronous Python APIs" },
      { name: "Laravel", note: "MVC architecture & enterprise web apps" },
      { name: "Spring Boot", note: "Enterprise Java state machines" },
      { name: "REST APIs", note: "Contract-first OpenAPI & RESTful services" },
      { name: "WebSockets", note: "Real-time telemetry & bi-directional alerts" },
      { name: "RAG & LLMs", note: "Retrieval-augmented knowledge systems" },
      { name: "Auth & RBAC", note: "SSO integrations, JWT & role access" },
      { name: "Automation", note: "Batch pipelines & cron daemons" },
    ],
  },
  {
    id: "data-storage",
    title: "Databases & Storage",
    summary: "Relational modeling, distributed caching, vector embeddings, and type-safe ORMs.",
    icon: "database",
    items: [
      { name: "PostgreSQL", note: "Multi-schema enterprise databases" },
      { name: "MySQL", note: "Relational persistence & indexing" },
      { name: "Redis", note: "In-memory caching & session management" },
      { name: "Prisma", note: "Type-safe ORM & database migrations" },
      { name: "Vector DB", note: "ChromaDB & semantic vector search" },
      { name: "SQLite", note: "Embedded databases & local storage" },
    ],
  },
  {
    id: "data",
    title: "Data Science & Big Data",
    summary: "Large-scale telemetry processing, spatial algorithms, statistical analytics, and ML.",
    icon: "chart",
    items: [
      { name: "Apache Spark", note: "PySpark & distributed cluster computing" },
      { name: "Big Data Processing", note: "Billion-scale trajectory telemetry" },
      { name: "ETL Pipelines", note: "Extraction, cleaning & transformation" },
      { name: "Pandas", note: "Data analysis & tabular transformations" },
      { name: "GeoPandas", note: "Spatial dataframes & geometry processing" },
      { name: "Geospatial Analysis", note: "Maritime AoI, DLKr & GIS polygons" },
      { name: "Scikit-Learn", note: "Applied machine learning & classification" },
      { name: "Data Visualization", note: "Analytical charts & dashboards" },
      { name: "Data Quality", note: "Anomaly filtering & ground truth audits" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Infrastructure",
    summary: "Containerization, Linux administration, continuous deployment, and testing.",
    icon: "cloud",
    items: [
      { name: "Docker", note: "Containerized environments & multi-stage" },
      { name: "Linux", note: "Server administration & CLI workflows" },
      { name: "Git", note: "Version control & repository branching" },
      { name: "GitHub", note: "Code reviews & CI/CD workflows" },
      { name: "Nginx", note: "Reverse proxy, routing & SSL" },
      { name: "Vercel", note: "Edge hosting & production deployment" },
      { name: "Postman", note: "API testing & contract validation" },
    ],
  },
];

/** Categories with hidden items removed and empty categories dropped. */
export const visibleSkillCategories = skillCategories
  .map((c) => ({ ...c, items: c.items.filter((i) => !i.hidden) }))
  .filter((c) => c.items.length > 0);
