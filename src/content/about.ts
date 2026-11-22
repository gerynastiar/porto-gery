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

  /*
   * ── ALTERNATIVE PROFESSIONAL / FORMAL DRAFT ──
   * Uncomment and swap with the active `background` below whenever you want a more
   * traditional, formal resume tone:
   *
   * background: [
   *   "I am an analytical builder with a strong interest in understanding how complex systems work under the hood. I enjoy breaking down ambiguous problems, identifying their root causes, and designing solutions that address underlying issues rather than simply treating their symptoms. My approach combines structured thinking, technical curiosity, and attention to detail. I value clear objectives, measurable outcomes, sound engineering principles, and solutions that are reliable, maintainable, and practical in real-world environments.",
   *
   *   "My professional interests span software engineering, data analytics, statistical computing, and public sector digital transformation. With an academic background in Computational Statistics and an Information Systems specialization, I bring together analytical foundations and engineering practices. At BPS (Statistics Indonesia), I have been involved in developing internal platforms, digital services, and conversational tools to improve organizational workflows and information accessibility. I have also conducted research involving large-scale AIS maritime telemetry, exploring vessel movement patterns, port activity, data quality assurance, geospatial analytics, and monitoring frameworks. I particularly enjoy working across the full problem-solving spectrum, from data modeling and database architecture to API development, system integration, visualization, and technical documentation.",
   *
   *   "Beyond implementation, I am interested in the intersection of technology, statistics, and public administration, particularly how data and digital systems can improve institutional processes and support evidence-based decision-making. I enjoy exploring emerging technologies, experimenting with developer tools, investigating application internals through reverse engineering, and discovering useful open-source projects. I naturally gravitate toward taking initiative, organizing complex ideas, identifying opportunities for improvement, and turning abstract plans into concrete outcomes. I hold myself to high standards and continuously refine my work, while learning to balance perfectionism with pragmatism, prioritization, adaptability, and effective collaboration. My curiosity also extends beyond technology into financial markets, quantitative approaches to investment, and the broader impact of technology on society.",
   *
   *   "Outside work, I enjoy a mix of intellectual challenges, competition, and outdoor experiences. I am interested in competitive gaming and esports, appreciate cinema and thoughtful storytelling, and enjoy hiking, cycling, running, and outdoor adventures. Some of my personal aspirations include trekking Mount Rinjani and exploring Japan with my college friends. I value meaningful friendships, shared experiences, and conversations that introduce new perspectives. Above all, I enjoy learning, building things, exploring unfamiliar ideas, and finding connections between seemingly unrelated fields."
   * ],
   */

  background: [
    "At heart, I am an analytical builder who genuinely loves figuring out how complex systems tick under the hood. There is a specific kind of satisfaction in taking an ambiguous problem, tracing it down to its root cause, and engineering a clean, reliable solution that works seamlessly in practice. But while I take the craft of engineering seriously, I definitely don't take myself too seriously. I am naturally an easy-going, cheerful extrovert who brings good humor, high energy, and open communication to every team I work with. I love bouncing ideas around, hearing different perspectives, and turning technical discussions into enjoyable, productive sessions where everyone feels heard.",

    "My technical journey bridges the gap between software engineering, data analytics, and public sector innovation. With an academic background in Computational Statistics and an Information Systems specialization from Politeknik Statistika STIS, I have always loved combining mathematical and statistical rigor with modern software engineering practices. At BPS (Statistics Indonesia), I have built internal platforms, workflow services, and conversational tools aimed at streamlining day-to-day operations and making official information accessible. Alongside platform development, I have worked extensively in big data: handling massive volumes of high-frequency spatial telemetry, building scalable data pipelines, and transforming raw data streams into reliable statistical indicators and analytical models. I genuinely enjoy the entire lifecycle of building data-intensive software, from schema design and query optimization to backend APIs and intuitive interfaces.",

    "My curiosity rarely stays in one lane, and it almost always starts with the same question: wait, how does this actually work? That question has a way of dragging me far beyond my daily stack. I love taking software apart through reverse engineering and poking around until the logic finally clicks, and I get a kick out of trying new developer tools and open-source frameworks, not just to use them, but to figure out why they were built the way they were and where they start to creak. There is a special kind of joy in staring at something unfamiliar and walking away with a much clearer picture in my head. That same itch pulls me toward financial markets and quantitative investing, which might be the most fascinating puzzle of all: a mix of probability, data, and very human psychology. Testing an idea against real data, and getting gently humbled when the market disagrees, has taught me a lot about staying honest with myself, and that lesson follows me right back into my engineering work. Whether I am reading source code or a price chart, I am chasing the same thing: the hidden structure behind the surface, and that great 'ohh, so that's how it fits together' moment.",

    "When I step away from the keyboard, I keep life social, active, and full of momentum. I am a big believer that work should be balanced with real adventures and shared memories. You will frequently find me hanging out with close friends, teaming up for competitive matches in E-Sports, or having late-night discussions about cinema, storytelling, and compelling films. Staying physically active is just as important to me: I enjoy hiking trails, cycling, and running, with big bucket-list aspirations that include summiting Mount Rinjani and going on an unforgettable travel adventure across Japan with my friends. Above all, I value authenticity, laughter, loyal friendships, and the simple joy of learning something new every single day."
  ],

  /** How you approach problems. */
  principles: [
    {
      title: "Find root causes first",
      body: "Surface-level fixes create debt. I spend time understanding the actual constraints, workflows, and data flow before deciding on the architecture.",
    },
    {
      title: "Care about the details",
      body: "Good engineering shows in the small things: sensible naming, reliable data types, clear docs, and clean, intuitive interfaces.",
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
    "Quantitative finance & market analytics",
    "Reverse engineering & developer tooling",
    "Continuous learning & open-source tooling",
  ],

  /** Personal pursuits and life outside of work. */
  offTheClock: [
    "Hiking, cycling, running, planning a trip to Mount Rinjani and Japan with college friends",
    "Competitive gaming and esports with friends",
    "Exploring maritime intelligence, geospatial data, and transport patterns",
    "Following financial markets and quantitative approaches to investment",
    "Experimenting with reverse engineering, developer tools, and open-source projects",
    "Exploring data science applications in public policy and digital transformation",
    "Watching films, cinema, and thoughtful storytelling",
    "Catching up and having thoughtful conversations with close friends",
  ],
};
