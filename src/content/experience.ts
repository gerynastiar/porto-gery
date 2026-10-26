/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EXPERIENCE — the career log.
 *
 *  ⚠️  The entries below are clearly-marked TEMPLATES. Replace them with
 *  genuine entries (or delete them). The whole section disappears if this
 *  list is empty, so it's safe to leave it out entirely.
 *
 *  `end: null` renders as "Present".
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type ExperienceType =
  | "work"
  | "internship"
  | "freelance"
  | "education"
  | "certification"
  | "project"
  | "oss";

export const experienceTypeLabel: Record<ExperienceType, string> = {
  work: "Employment",
  internship: "Internship",
  freelance: "Freelance",
  education: "Education",
  certification: "Certification",
  project: "Project",
  oss: "Open source",
};

export type ExperienceEntry = {
  type: ExperienceType;
  /** Free-form so you can use "2024", "Mar 2024", etc. */
  start: string;
  end: string | null;
  role: string;
  organization: string;
  /** Optional link to the organisation, credential, or repo. */
  href?: string;
  location?: string;
  description: string;
  /** A few key technologies or keywords — optional. */
  tags?: string[];
  placeholder?: boolean;
};

export const experience: ExperienceEntry[] = [
  {
    type: "work",
    start: "20XX",
    end: null,
    role: "[Your current role]",
    organization: "[Organisation]",
    description:
      "[One or two sentences on what you own and build here — systems, scope, the kind of problems you solve.]",
    tags: ["Python", "TypeScript", "SQL"],
    placeholder: true,
  },
  {
    type: "freelance",
    start: "20XX",
    end: "20XX",
    role: "[Freelance software engineer]",
    organization: "[Client or 'Independent']",
    description: "[What you delivered and for whom — no numbers you can't back up.]",
    placeholder: true,
  },
  {
    type: "internship",
    start: "20XX",
    end: "20XX",
    role: "[Intern role]",
    organization: "[Company]",
    description: "[What you worked on and what you learned.]",
    placeholder: true,
  },
  {
    type: "education",
    start: "20XX",
    end: "20XX",
    role: "[Degree, major]",
    organization: "[University]",
    description: "[Thesis topic, focus area, or relevant coursework — optional.]",
    placeholder: true,
  },
  {
    type: "certification",
    start: "20XX",
    end: null,
    role: "[Certification name]",
    organization: "[Issuer]",
    description: "[Link the credential via `href` so it can be verified.]",
    placeholder: true,
  },
];
