/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ABOUT: who you are beyond the stack.
 *
 *  The philosophy and approach copy is written in a direct, first-person voice.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Principle = {
  title: string;
  body: string;
};

export const about = {
  /** Big pull-quote at the top of the section. */
  pullQuote:
    "An analytical builder: curious about how things work underneath, focused on solving root problems, and committed to building software and data systems that actually work in practice.",

  /** Background paragraphs. */
  background: [
    "I am an analytical builder. I like understanding how systems work under the hood, why problems happen at their root, and how to build solutions that fix the real issue instead of patching the surface. When I tackle a problem, I work through it systematically, setting clear objectives and measurable criteria so the final output is dependable and clean.",
    "My work focuses on software engineering, data analytics, and public sector systems. Over the past few years, I have built internal platforms and conversational tools at BPS, while also working on big data research processing AIS maritime telemetry. I care about the details, whether that means structuring clean database schemas, writing solid APIs, or making sure technical documentation and user workflows are clear and usable.",
    "I enjoy exploring things outside my immediate comfort zone, connecting ideas across technology, statistics, public administration, and language learning like preparing for IELTS. I have naturally high personal standards, which drives me to refine my work continuously, while learning to balance perfectionism with clear priorities. Outside of work, I value real experiences and friendships, with goals like summiting Mount Rinjani and traveling to Japan with my college friends.",
  ],

  /** How you approach problems. */
  principles: [
    {
      title: "Find root causes first",
      body: "Surface-level fixes create debt. I spend time understanding the actual constraints, workflows, and data flow before deciding on the architecture.",
    },
    {
      title: "Care about the details",
      body: "Good engineering shows in the small things: sensible naming, reliable data types, clear docs, and interfaces that do not surprise the user.",
    },
    {
      title: "Build for real utility",
      body: "Code and data models only matter if they make someone's work easier, faster, or more accurate. I prioritize practical outcomes over complexity.",
    },
    {
      title: "Know when to polish and when to ship",
      body: "Having high standards is useful, but momentum matters. I aim for disciplined execution, focusing on what moves the needle most.",
    },
  ] satisfies Principle[],

  /** Areas you're actively exploring. */
  interests: [
    "Software engineering & backend systems",
    "AIS maritime telemetry & big data research",
    "Public sector digital systems & automation",
    "Statistical analysis & applied machine learning",
    "System architecture & API design",
    "Continuous learning & IELTS preparation",
  ],

  /** Personal pursuits and life outside of work. */
  offTheClock: [
    "Trekking Mount Rinjani & planning a trip to Japan with college friends",
    "Trying out new developer tools and open-source projects",
    "IELTS preparation and language practice",
    "Reading about data, statistics, and public systems",
    "Coffee and good conversations with friends",
  ],
};
