/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — identity, availability and contact links.
 *
 *  Everything personal lives here. Values marked `TODO` are placeholders:
 *  replace them with real information before deploying.
 *
 *  Rules the UI follows:
 *  - An empty string ("") or `null` hides the related element entirely,
 *    so you never ship a dead link.
 *  - Nothing in this file is rendered as a claim unless you put it here.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type SocialLink = {
  label: string;
  href: string;
  /** Short handle shown next to the label, e.g. "@gerynastiar". */
  handle?: string;
};

export type Availability = {
  /** Toggle the green "available" indicator. */
  open: boolean;
  /** Short status line shown next to the indicator. */
  label: string;
};

export type SiteConfig = {
  url: string;
  name: string;
  shortName: string;
  monogram: string;
  role: string;
  tagline: string;
  headline: string;
  intro: string;
  location: string;
  timezone: string;
  availability: Availability;
  email: string;
  resumeUrl: string | null;
  sourceUrl: string;
  socials: SocialLink[];
  showPlaceholderMarkers: boolean;
};

export const site: SiteConfig = {
  /** Production URL — used for metadata, sitemap and Open Graph. */
  url: "https://porto-gery.vercel.app", // TODO: update after your first Vercel deploy

  name: "Gery Nastiar", // TODO: confirm full name
  shortName: "Gery",
  monogram: "GN",
  role: "Software Engineer",

  /** One-line positioning used in the hero kicker and metadata. */
  tagline: "Full-stack web, backend systems & data automation",

  /**
   * Hero headline. Wrap the part you want emphasised in *asterisks* —
   * it will be set in italic serif with the accent underline.
   */
  headline: "I turn messy processes into *software that holds up.*",

  /** 2–3 sentences. Specific beats impressive. */
  intro:
    "I design and build web applications, APIs and the data plumbing behind them — from the database schema to the last pixel of the interface. I care about systems that are easy to reason about, and about the people who have to use and maintain them.",

  location: "Indonesia", // TODO: city, country
  /** IANA timezone — powers the live local-time readout. */
  timezone: "Asia/Jakarta",

  availability: {
    open: true, // TODO: set to false when you're not taking new work
    label: "Open to new opportunities",
  },

  /** Leave "" to hide every email element. */
  email: "hello@example.com", // TODO: replace with your real email

  /** Path in /public or absolute URL. `null` hides every résumé button. */
  resumeUrl: null, // e.g. "/resume.pdf"

  /** Repository of this website — linked from the footer. */
  sourceUrl: "https://github.com/gerynastiar/porto-gery",

  socials: [
    { label: "GitHub", href: "https://github.com/gerynastiar", handle: "@gerynastiar" },
    // TODO: add your LinkedIn URL — entries with an empty href are hidden.
    { label: "LinkedIn", href: "", handle: "" },
    // { label: "X / Twitter", href: "https://x.com/…", handle: "@…" },
    // { label: "Blog", href: "https://…" },
  ],

  /**
   * Show a small "sample" marker on content flagged `placeholder: true`
   * (projects, timeline entries). Keep this on until you've replaced
   * every example — it keeps the site honest while it's a draft.
   */
  showPlaceholderMarkers: true,
};

export const navigation = [
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "experience", label: "Log" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navigation)[number]["id"];

export const activeSocials = site.socials.filter((s) => s.href.trim() !== "");
