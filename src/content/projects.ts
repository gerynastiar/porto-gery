/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PROJECTS — the centrepiece of the site.
 *
 *  ⚠️  Every entry below is a SAMPLE (flagged `placeholder: true`) that shows
 *  how each project type renders. Replace them with your real work, then
 *  delete the `placeholder` flag. Never add numbers you can't back up —
 *  `outcome` is optional for a reason.
 *
 *  Layout rules:
 *  - The first project with `featured: true` gets the large lead slot.
 *  - The next two featured projects render as a side-by-side pair.
 *  - Everything else goes into the filterable index below them.
 *
 *  Previews — pick whichever fits the project:
 *  - "image"        a screenshot in /public/projects
 *  - "architecture" draws `architecture` as a flow diagram
 *                   (ideal for backends, pipelines, private repos)
 *  - "endpoints"    an API surface overview
 *  - "code"         a short real snippet (config, CLI usage, schema…)
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type ProjectKind =
  | "fullstack"
  | "frontend"
  | "backend"
  | "data"
  | "automation"
  | "devtool"
  | "oss";

export const projectKindLabel: Record<ProjectKind, string> = {
  fullstack: "Full-stack",
  frontend: "Frontend",
  backend: "Backend / API",
  data: "Data engineering",
  automation: "Automation",
  devtool: "Developer tool",
  oss: "Open source",
};

export type ProjectStatus = "live" | "in-progress" | "private" | "archived";

export const projectStatusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "in-progress": "In progress",
  private: "Private",
  archived: "Archived",
};

export type ArchitectureStage = {
  /** Column heading, e.g. "Sources", "Ingest", "Storage". */
  label: string;
  nodes: { label: string; sub?: string; accent?: boolean }[];
};

export type Endpoint = {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  description: string;
};

export type ProjectImage = {
  src: string;
  alt?: string;
};

export type ProjectPreview =
  | {
      type: "image";
      src?: string;
      alt?: string;
      /** Array of screenshot images for sliding (unlimited) */
      images?: (string | ProjectImage)[];
    }
  | { type: "architecture" }
  | { type: "endpoints"; endpoints: Endpoint[] }
  | { type: "code"; filename: string; language: string; code: string };

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  year: string;
  status: ProjectStatus;
  featured?: boolean;
  /** Solo, team size, or your role on the team. */
  role: string;
  /** One sentence: what it is. */
  summary: string;
  /** The problem, in plain language. */
  problem: string;
  /** What *you* did. */
  contribution: string;
  /** 2–4 engineering decisions and why you made them. */
  decisions: string[];
  /** Only real, verifiable results. Leave undefined otherwise. */
  outcome?: string;
  /** Names should match skills.ts for the evidence counter. */
  stack: string[];
  links: {
    demo?: string;
    repo?: string;
    /** Longer write-up, blog post, or docs. */
    writeup?: string;
  };
  /**
   * Screenshots / photos of the project (unlimited count).
   * Renders as a screen-screenshot slider with uniform aspect ratio.
   */
  images?: (string | ProjectImage)[];
  preview: ProjectPreview;
  /** Optional — shown in the expanded notes (and as preview if chosen). */
  architecture?: ArchitectureStage[];
  /** Marks example content. Remove once the entry is real. */
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    slug: "relay",
    title: "Relay",
    kind: "fullstack",
    year: "2026",
    status: "in-progress",
    featured: true,
    role: "Solo — design, frontend, backend",
    summary:
      "A dashboard for defining, scheduling and auditing multi-step internal workflows.",
    problem:
      "Recurring operational tasks lived in personal scripts and chat threads. Nobody could see what ran, when it failed, or why — and re-running a single step meant re-running everything.",
    contribution:
      "Designed the data model and job state machine, built the NestJS API and worker, and the Next.js interface for run history, step logs and manual retries.",
    decisions: [
      "Modelled each run as an explicit state machine (queued → running → done / failed) so retries resume from the failed step instead of starting over.",
      "Kept the queue in Redis but persisted every state transition in PostgreSQL — the queue can be lost, the audit trail can't.",
      "Server-rendered the run history and streamed live step logs, so the page is useful before any JavaScript loads.",
    ],
    stack: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Redis", "Docker"],
    links: {
      repo: "https://github.com/gerynastiar", // TODO: link the real repository
    },
    images: [
      {
        src: "/projects/relay-dashboard.png",
        alt: "Relay workflow execution dashboard",
      },
      {
        src: "/projects/foundation-ui.png",
        alt: "Relay UI design system and components",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/relay-dashboard.png",
      alt: "Relay dashboard showing a table of workflow runs, a runs-over-time chart and a step-by-step pipeline panel.",
    },
    architecture: [
      { label: "Client", nodes: [{ label: "Next.js UI", sub: "RSC + streaming" }] },
      { label: "API", nodes: [{ label: "NestJS", sub: "REST · auth", accent: true }] },
      {
        label: "Execution",
        nodes: [
          { label: "Redis queue", sub: "BullMQ" },
          { label: "Worker", sub: "step runner" },
        ],
      },
      { label: "State", nodes: [{ label: "PostgreSQL", sub: "runs · audit log" }] },
    ],
    placeholder: true,
  },
  {
    slug: "ingest",
    title: "Ingest",
    kind: "data",
    year: "2025",
    status: "private",
    featured: true,
    role: "Solo",
    summary:
      "A pipeline that turns inconsistent spreadsheet exports into a clean, queryable PostgreSQL dataset.",
    problem:
      "Monthly reports arrived as spreadsheets with shifting headers, merged cells and mixed date formats, so every analysis began with hours of manual cleanup.",
    contribution:
      "Wrote the extraction and normalisation layer in Python, the validation rules, and the load step with idempotent upserts.",
    decisions: [
      "Mapped columns through a declarative header-alias config, so a renamed column is a one-line change rather than a code change.",
      "Rejected rows go to a quarantine table with the reason attached instead of failing the whole batch.",
      "Every load is idempotent (keyed upserts), so a re-run never duplicates data.",
    ],
    stack: ["Python", "Pandas", "PostgreSQL", "ETL Pipelines", "Data Quality", "Docker"],
    links: {},
    images: [
      {
        src: "/projects/ingest-pipeline.jpg",
        alt: "Ingest pipeline ETL dashboard showing data transformation stages and database status",
      },
      {
        src: "/projects/relay-dashboard.png",
        alt: "Data monitoring and execution workflow view",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/ingest-pipeline.jpg",
      alt: "Ingest pipeline dashboard with data transformation metrics and table status",
    },
    architecture: [
      {
        label: "Sources",
        nodes: [
          { label: "XLSX exports", sub: "monthly" },
          { label: "CSV drops", sub: "ad-hoc" },
        ],
      },
      {
        label: "Transform",
        nodes: [
          { label: "Header mapping", sub: "alias config" },
          { label: "Validation", sub: "typed rules", accent: true },
        ],
      },
      {
        label: "Load",
        nodes: [
          { label: "PostgreSQL", sub: "keyed upserts" },
          { label: "Quarantine", sub: "rejected rows" },
        ],
      },
    ],
    placeholder: true,
  },
  {
    slug: "gatekeeper",
    title: "Gatekeeper",
    kind: "backend",
    year: "2025",
    status: "private",
    featured: true,
    role: "Backend engineer, team of 3",
    summary:
      "An authentication and role-based permission service shared by several internal apps.",
    problem:
      "Each internal app implemented its own login and permission checks, which drifted apart and made access reviews guesswork.",
    contribution:
      "Designed the permission model, implemented the token and session endpoints, and wrote the integration tests the client apps run against.",
    decisions: [
      "Short-lived access tokens with rotating refresh tokens, revocable server-side through Redis.",
      "Permissions are resolved from roles at token issue time and versioned, so a role change invalidates stale tokens.",
      "Published an OpenAPI spec first and generated typed clients from it.",
    ],
    stack: ["Go", "PostgreSQL", "Redis", "REST APIs", "Auth & Authorization", "Docker"],
    links: {},
    images: [
      {
        src: "/projects/gatekeeper-auth.jpg",
        alt: "Gatekeeper authentication security overview and active API token sessions",
      },
      {
        src: "/projects/relay-dashboard.png",
        alt: "Access audit logs and security telemetry",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/gatekeeper-auth.jpg",
      alt: "Gatekeeper security dashboard showing RBAC permissions and session management",
    },
    architecture: [
      { label: "Clients", nodes: [{ label: "Internal apps", sub: "typed SDK" }] },
      { label: "Service", nodes: [{ label: "Go API", sub: "OpenAPI", accent: true }] },
      {
        label: "Storage",
        nodes: [
          { label: "PostgreSQL", sub: "users · roles" },
          { label: "Redis", sub: "revocation list" },
        ],
      },
    ],
    placeholder: true,
  },
  {
    slug: "foundation-ui",
    title: "Foundation UI",
    kind: "frontend",
    year: "2025",
    status: "live",
    role: "Solo",
    summary: "A small, accessible React component kit with design tokens.",
    problem:
      "Side projects kept re-implementing the same inputs, dialogs and focus handling — usually with accessibility as an afterthought.",
    contribution:
      "Built the components, the token system and the keyboard / screen-reader test suite.",
    decisions: [
      "Followed WAI-ARIA patterns for every interactive component and tested them with Playwright keyboard flows.",
      "Exposed tokens as CSS variables so themes don't require a rebuild.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vitest", "Playwright"],
    links: {
      demo: "https://example.com", // TODO
      repo: "https://github.com/gerynastiar", // TODO
    },
    images: [
      {
        src: "/projects/foundation-ui.png",
        alt: "Documentation page of component library showing UI elements",
      },
      {
        src: "/projects/relay-dashboard.png",
        alt: "Component integration preview",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/foundation-ui.png",
      alt: "Documentation page of a component library showing buttons, inputs, a toggle, tabs, a dialog and a colour palette.",
    },
    placeholder: true,
  },
  {
    slug: "envcheck",
    title: "envcheck",
    kind: "devtool",
    year: "2024",
    status: "live",
    role: "Solo",
    summary: "A CLI that validates .env files against a typed schema before you deploy.",
    problem:
      "Missing or malformed environment variables only surfaced as runtime errors in production.",
    contribution: "Wrote the CLI, the schema format and the CI integration.",
    decisions: [
      "Schema lives next to the code and doubles as documentation for required variables.",
      "Exits non-zero with a readable diff, so it drops into any CI pipeline.",
    ],
    stack: ["Node.js", "TypeScript", "Vitest", "CI/CD"],
    links: {
      repo: "https://github.com/gerynastiar", // TODO
    },
    images: [
      {
        src: "/projects/envcheck-cli.jpg",
        alt: "envcheck CLI schema validation results and error diffs in terminal",
      },
      {
        src: "/projects/relay-dashboard.png",
        alt: "CI/CD pipeline integration status",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/envcheck-cli.jpg",
      alt: "envcheck CLI terminal displaying schema validation and error reporting",
    },
    placeholder: true,
  },
  {
    slug: "report-mailer",
    title: "Report Mailer",
    kind: "automation",
    year: "2024",
    status: "private",
    role: "Solo",
    summary: "A scheduled job that compiles data from two APIs into a weekly summary email.",
    problem:
      "A weekly summary was assembled by hand by copying figures from two dashboards into a document.",
    contribution: "Wrote the API clients, the aggregation script and the scheduling setup.",
    decisions: [
      "Retries with backoff around each API call, and a 'partial report' mode instead of silently sending nothing.",
    ],
    stack: ["Python", "Pandas", "API Integration", "Linux"],
    links: {},
    images: [
      {
        src: "/projects/report-mailer.jpg",
        alt: "Report Mailer dashboard showing automated scheduled cron jobs and rich HTML email analytics",
      },
      {
        src: "/projects/ingest-pipeline.jpg",
        alt: "API delivery metrics and performance analytics",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/report-mailer.jpg",
      alt: "Report Mailer automated email reporting and analytics dashboard",
    },
    architecture: [
      { label: "Trigger", nodes: [{ label: "cron", sub: "weekly" }] },
      {
        label: "Collect",
        nodes: [
          { label: "API A", sub: "REST" },
          { label: "API B", sub: "REST" },
        ],
      },
      { label: "Deliver", nodes: [{ label: "Summary email", sub: "HTML", accent: true }] },
    ],
    placeholder: true,
  },
  {
    slug: "oss-contributions",
    title: "Open-source contributions",
    kind: "oss",
    year: "2023–",
    status: "live",
    role: "Contributor",
    summary: "Bug fixes and documentation improvements to libraries I use.",
    problem: "Hit bugs and gaps in documentation while using open-source tools in my own projects.",
    contribution: "Reproduced, fixed and documented issues upstream instead of patching locally.",
    decisions: ["Each fix ships with a regression test and a minimal reproduction in the PR."],
    stack: ["TypeScript", "GitHub"],
    links: {
      repo: "https://github.com/gerynastiar", // TODO: link to a PR list or profile filter
    },
    images: [
      {
        src: "/projects/oss-contributions.jpg",
        alt: "Open-source GitHub workspace showing merged pull requests, code reviews and test suites",
      },
      {
        src: "/projects/foundation-ui.png",
        alt: "Component library documentation contributions",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/oss-contributions.jpg",
      alt: "Open-source pull requests and code review workspace",
    },
    placeholder: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const indexProjects = projects.filter((p) => !p.featured);

/** How many projects on the site list a given technology. Case-insensitive. */
export function projectCountFor(tech: string): number {
  const t = tech.toLowerCase();
  return projects.filter((p) => p.stack.some((s) => s.toLowerCase() === t)).length;
}
