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
  /** Profile photo path in /public or absolute URL. Replace `/avatar.png` with your picture. */
  avatar: string;
  email: string;
  resumeUrl: string | null;
  sourceUrl: string;
  socials: SocialLink[];
  /** Identity shown in terminal-style prompts: `user@host:~$`. */
  prompt: { user: string; host: string };
  showPlaceholderMarkers: boolean;
};

export const site: SiteConfig = {
  /** Production URL — used for metadata, sitemap and Open Graph. */
  url: "https://porto-gery.vercel.app", // TODO: update after your first Vercel deploy

  name: "Gery Nastiar", // TODO: confirm full name
  shortName: "Gery",
  monogram: "GN",
  role: "Software Engineer & Data Scientist",
  /** Profile photo path. Drop your photo into public/avatar.png to change it. */
  avatar: "/final.jpeg",

  /** One-line positioning used in the hero kicker and metadata. */
  tagline: "Software engineering, big data analytics & research-driven systems",

  /**
   * Hero headline. Wrap the part you want emphasised in *asterisks* —
   * it will be highlighted with the accent color.
   */
  headline: "Designing backend systems and pipelines for *applied research & data.*",

  /** 2–3 sentences. Specific beats impressive. */
  intro:
    "I write software and build data pipelines that hold up in production. Most of my day-to-day involves backend services, large-scale data processing, and turning research into fast, usable tools.",

  location: "Indonesia", // TODO: city, country
  /** IANA timezone — powers the live local-time readout. */
  timezone: "Asia/Jakarta",

  availability: {
    open: true, // TODO: set to false when you're not taking new work
    label: "Open to new opportunities",
  },

  /** Leave "" to hide every email element. */
  email: "grynstr17@gmail.com", // TODO: replace with your real email

  /** Path in /public or absolute URL. `null` hides every résumé button. */
  resumeUrl: null, // e.g. "/resume.pdf"

  /** Repository of this website — linked from the footer. */
  sourceUrl: "https://github.com/gerynastiar/porto-gery",

  socials: [
    { label: "GitHub", href: "https://github.com/gerynastiar", handle: "@gerynastiar" },
    { label: "LinkedIn", href: "https://linkedin.com/in/gerynastiar", handle: "in/gerynastiar" },
    { label: "Instagram", href: "https://instagram.com/grynstr", handle: "@grynstr" },
    { label: "TikTok", href: "https://tiktok.com/@ygerrrrrrr", handle: "@ygerrrrrrr" },
  ],

  /** Terminal prompt identity — purely decorative. */
  prompt: { user: "guest", host: "gery" },

  /**
   * Show a small "sample" marker on content flagged `placeholder: true`
   * (projects, timeline entries). Keep this on until you've replaced
   * every example — it keeps the site honest while it's a draft.
   */
  showPlaceholderMarkers: true,
};

/** Primary navigation. `path` is the developer-style label shown in the UI. */
export const navigation = [
  { id: "top", label: "Home", path: "~/" },
  { id: "projects", label: "Projects", path: "~/projects" },
  { id: "experience", label: "Log", path: "~/log" },
  { id: "research", label: "Research", path: "~/research" },
  { id: "certifications", label: "Certs", path: "~/certs" },
  { id: "achievements", label: "Awards", path: "~/awards" },
  { id: "stack", label: "Stack", path: "~/stack" },
  { id: "about", label: "About", path: "~/about" },
  { id: "contact", label: "Contact", path: "~/contact" },
] as const;

export type SectionId = (typeof navigation)[number]["id"];

export const activeSocials = site.socials.filter((s) => s.href.trim() !== "");
