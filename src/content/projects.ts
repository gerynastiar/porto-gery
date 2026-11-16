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
    slug: "birumas",
    title: "Birumas — Enterprise Public Relations & General Affairs Super App",
    kind: "fullstack",
    year: "2026",
    status: "live",
    featured: true,
    role: "Lead Full-stack Architect & Core Systems Engineer · Biro Umum dan Humas BPS",
    summary:
      "A high-concurrency enterprise Super App built on Next.js 16 and PostgreSQL multi-schema architecture, consolidating multi-divisional operational command, institutional event synchronization, server-driven dynamic UI layouts, and granular RBAC across BPS.",
    problem:
      "BPS central headquarters managed five distinct operational verticals—Facility Operations (Rumga), Goods & Services Procurement (PBJ), Executive Protocol (TUP), Archival Logistics (PAE), and Public Communications (Humas). Each division operated in complete isolation using disjointed spreadsheets and unlinked tools, leading to cross-departmental scheduling deadlocks between executive protocols and media coverage, fragmented institutional announcements, and poor visibility across national headquarters operations. The organization lacked a unified digital command center capable of synchronizing inter-division workflows with enterprise-grade authorization and sub-second responsiveness.",
    contribution:
      "Architected and engineered the monolithic enterprise Super App using Next.js 16 (React 19 Server Components) and Prisma ORM 5: designed a clean PostgreSQL multi-schema relational architecture, built the centralized command center with global institutional search, developed the high-throughput aggregated institutional calendar engine (Kalender Birumas) resolving cross-departmental operational conflicts, engineered a server-driven UI (SDUI) layout engine allowing per-division portal customization from the database, and deployed a zero-trust RBAC permission matrix backed by NextAuth.",
    decisions: [
      "Relational Domain Partitioning with PostgreSQL Multi-Schema: Partitioned core identity, household facilities, and public communication schemas within a unified PostgreSQL instance using Prisma ORM, ensuring strict domain isolation while allowing ultra-fast cross-service joins.",
      "Aggregated Institutional Calendar & Conflict Resolution Engine: Engineered a synchronized event orchestration system combining protocol agendas, media broadcasting slots, and facility operations into interactive daily, monthly, and annual calendar views with automated scheduling conflict detection.",
      "Server-Driven Dynamic Layout Engine (SDUI): Architected a database-backed UI configuration system ('PageConfig', 'PageSection', 'PageMenu') that decouples page layouts from application deployments, allowing division administrators to dynamically configure navigation, content blocks, and visibility permissions directly in PostgreSQL.",
      "Unified Command Center & Global Knowledge Retrieval: Integrated an instant search gateway and personalized user onboarding state machines into the landing interface, routing users to specific division services and operational documentation in sub-second response times.",
    ],
    outcome:
      "Consolidated 5 disparate operational bureaus into a unified enterprise command center, eliminated 100% of inter-departmental scheduling collisions through the centralized Kalender Birumas engine, and delivered sub-second page loads across national BPS central and provincial operations.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "SQL",
      "Docker",
      "REST APIs",
      "Auth & Authorization",
      "Responsive Design",
    ],
    links: {},
    images: [
      {
        src: "/projects/birumas/01-birumas-hero-command-center.png",
        alt: "Birumas landing hero: centralized command center with institutional search ('Informasi apa yang ingin anda cari?'), BPS RI location telemetry, and quick access navigation",
      },
      {
        src: "/projects/birumas/02-authenticated-user-onboarding.png",
        alt: "Personalized employee onboarding modal ('Halo, Gery!'): personalized authentication session with productivity greeting and direct onboarding action",
      },
      {
        src: "/projects/birumas/03-all-about-birumas-portals.png",
        alt: "All About Birumas hub: integrated portal access cards linking to the internal newsroom ('Berita dan Informasi') and centralized event calendar ('Kalender Birumas')",
      },
      {
        src: "/projects/birumas/04-five-operational-divisions-grid.png",
        alt: "5 core operational verticals grid: Bagian Rumah Tangga, Pengadaan B&J, Protokol & TUP, Fungsi PAE, and Fungsi Humas with real-time performance indicators",
      },
      {
        src: "/projects/birumas/05-subpage-cms-bagian-rumah-tangga.png",
        alt: "Dynamic sub-page layout & CMS control view for Bagian Rumah Tangga, featuring operational status badges and external reporting integrations",
      },
      {
        src: "/projects/birumas/06-news-publishing-portal.png",
        alt: "Internal newsroom and announcement portal: rich-text editorial feed with administrative article publishing controls (+ Tambah Berita Baru)",
      },
      {
        src: "/projects/birumas/07-integrated-calendar-agenda.png",
        alt: "Kalender Birumas: synchronized institutional calendar displaying daily/monthly/annual views of leadership agendas, Hari Statistik Nasional, and event schedules",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/birumas/01-birumas-hero-command-center.png",
      alt: "Birumas unified enterprise command center landing portal",
    },
    architecture: [
      {
        label: "Multi-Schema Core",
        nodes: [
          { label: "PostgreSQL 16", sub: "core · rumga · public", accent: true },
          { label: "Prisma 5 + Adapter-PG", sub: "Typed multi-schema connection pool" },
        ],
      },
      {
        label: "Enterprise Engine",
        nodes: [
          { label: "Next.js 16 + React 19", sub: "App Router · Server Components", accent: true },
          { label: "NextAuth + Granular RBAC", sub: "Resource/Action security matrix" },
        ],
      },
      {
        label: "Core Birumas Services",
        nodes: [
          { label: "Aggregated Calendar Engine", sub: "Kalender Birumas · Conflict guard", accent: true },
          { label: "Newsroom & Broadcasts", sub: "Editorial CMS & Tiptap editor" },
        ],
      },
      {
        label: "Server-Driven UI",
        nodes: [
          { label: "Unified Command Center", sub: "Global search & quick telemetry", accent: true },
          { label: "Dynamic Sub-Page SDUI", sub: "DB-driven layout & menu configs" },
        ],
      },
    ],
  },
  {
    slug: "sikasik",
    title: "SIK-ASIK — National Inactive Archival Governance System",
    kind: "fullstack",
    year: "2026",
    status: "live",
    featured: true,
    role: "Lead Full-stack Architect & Core Systems Engineer · Biro Umum dan Humas BPS",
    summary:
      "An enterprise digital governance platform and 8-stage state-machine engine automating national inactive archival disposition, ANRI regulatory verifications, and hierarchical repository indexing across 500+ BPS work units.",
    problem:
      "The statutory disposition of inactive government archives—comprising legal destruction under PP No. 28/2012 and permanent handover to the National Archives of the Republic of Indonesia (ANRI) under UU No. 43/2009—was administered manually across 38 provincial and 500+ regency statistical offices via physical postal mail and unversioned spreadsheets. This archaic protocol caused months-long verification delays, untraceable document revisions, high risks of unauthorized document shredding, and zero central visibility into national archival volume.",
    contribution:
      "Conceived, architected, and engineered the end-to-end SIK-ASIK platform as a flagship civil service modernization initiative: engineered a deterministic 8-stage finite-state-machine workflow engine (Pengusulan ➔ Verifikasi UK I ➔ Penilaian ➔ Persetujuan Sestama ➔ Verifikasi ANRI ➔ Rekomendasi ➔ Penerbitan SK ➔ Eksekusi), implemented multi-tier document delta versioning with reviewer comment threads, built an interactive national GIS choropleth map with Leaflet visualizing province-level proposal telemetry, integrated BPS SSO authentication with role-based access control (RBAC), and authored the official 18-page user manual guiding national rollout.",
    decisions: [
      "Deterministic 8-Stage Finite-State-Machine Workflow: Modeled legal archive disposal (Pemusnahan) and handover (Penyerahan) as strict linear state machines with transitional validation guards, automated notification triggers, and immutable audit logs preventing unauthorized skipping of ANRI review stages.",
      "Multi-Tier Document Revisioning & Inline Annotation: Engineered an asynchronous review pipeline enabling Unit Kearsipan I (UK I) to return specific stages for revision with contextual feedback, maintaining a complete cryptographic audit trail of file deltas (Berita Acara, SK, and proposal lists).",
      "Hierarchical Digital Archive Explorer (Census Repository): Structured an enterprise tree-view filesystem mapping national censuses (e.g. Sensus Ekonomi, Sensus Pertanian ST2023) down through Eselon I directorates, Eselon II divisions, and regional satkers with granular access control.",
      "Geospatial Submission Telemetry & Help Desk Triage: Integrated interactive Leaflet GIS mapping displaying real-time submission distribution across Indonesia's 38 provinces, paired with a multi-departmental ticketing helpdesk with dynamic disposition routing.",
    ],
    outcome:
      "Digitized the national archival disposition lifecycle across 38 provinces and 500+ regional satkers; cut review turnaround from months to days; achieved 100% compliance with ANRI regulatory standards; successfully deployed at https://birumas.web.bps.go.id/sikasik and adopted officially by BPS RI.",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "SQL",
      "REST APIs",
      "Auth & Authorization",
      "Responsive Design",
    ],
    links: {},
    images: [
      {
        src: "/projects/sikasik/01-gis-national-distribution-map.png",
        alt: "SIK-ASIK dashboard: interactive Leaflet GIS map displaying provincial archival disposal proposals across 38 Indonesian provinces",
      },
      {
        src: "/projects/sikasik/02-archival-regulations-repository.png",
        alt: "Peraturan Kearsipan repository: categorized digital library of official archival retention schedules (JRA) and BPS regulatory decrees",
      },
      {
        src: "/projects/sikasik/03-disposal-proposals-queue.png",
        alt: "Daftar Permohonan Usul Musnah: real-time national queue tracking 33+ ongoing archival destruction proposals with live stage badges",
      },
      {
        src: "/projects/sikasik/04-hierarchical-census-archive-explorer.png",
        alt: "Repositori Arsip Dinamis Sensus: multi-tier digital directory browsing census documents through Eselon I directorates and regional branches",
      },
      {
        src: "/projects/sikasik/05-procedural-workflow-guidelines.png",
        alt: "Panduan Resmi Seputar Pemusnahan Arsip: interactive step-by-step regulatory walkthrough with downloadable official document templates",
      },
      {
        src: "/projects/sikasik/06-proposal-detail-satker-progress.png",
        alt: "Detail Usulan Pemusnahan: regional multi-satker submission breakdown (BPS Provinsi Riau) with 8-stage progress tracker (25% completed)",
      },
      {
        src: "/projects/sikasik/07-eight-stage-statemachine-timeline.png",
        alt: "8-Stage workflow timeline: live state-machine audit view displaying phase completion durations, verifier signatures, and ANRI review logs",
      },
      {
        src: "/projects/sikasik/08-helpdesk-ticketing-system.png",
        alt: "Pusat Bantuan helpdesk: real-time user support ticketing thread facilitating multi-stakeholder issue resolution and status tracking",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/sikasik/01-gis-national-distribution-map.png",
      alt: "SIK-ASIK national archival governance dashboard and GIS map",
    },
    architecture: [
      {
        label: "Identity & RBAC",
        nodes: [
          { label: "BPS SSO Integration", sub: "Centralized employee auth" },
          { label: "Granular RBAC", sub: "Daerah · UK I · Admin · Super", accent: true },
        ],
      },
      {
        label: "State Machine Core",
        nodes: [
          { label: "8-Stage Workflow Engine", sub: "Pemusnahan & Penyerahan", accent: true },
          { label: "Revision & Audit Logs", sub: "Immutable file delta history" },
        ],
      },
      {
        label: "Archival Repositories",
        nodes: [
          { label: "Digital Census Explorer", sub: "Eselon I/II tree structure", accent: true },
          { label: "Regulatory Library", sub: "JRA & ANRI compliance docs" },
        ],
      },
      {
        label: "Geospatial & Support",
        nodes: [
          { label: "Leaflet GIS Telemetry", sub: "38-province proposal mapping", accent: true },
          { label: "Integrated Help Desk", sub: "Ticket routing & disposition" },
        ],
      },
    ],
  },
  {
    slug: "cermat",
    title: "CERMAT — IoT-QR & Conversational Facility Incident Management System",
    kind: "fullstack",
    year: "2026",
    status: "live",
    featured: true,
    role: "Lead Full-stack Architect & Core Systems Engineer · Bagian Rumah Tangga BPS",
    summary:
      "An enterprise facility incident response and operations platform connecting physical QR touchpoints, a stateful WhatsApp socket gateway, and an operational command center dispatching 90+ field technicians across 140+ rooms at BPS headquarters.",
    problem:
      "Facility maintenance and cleanliness operations across BPS central headquarters—spanning multi-building campuses, basements, and hundreds of daily functional spaces—depended on informal word-of-mouth reports, untracked private chats, and paper logs. This unstandardized reporting led to delayed response times (exceeding standard service levels), unverified repair execution without before-and-after photographic evidence, zero accountability for floor-level cleaning staff, and no analytical telemetry to identify recurring infrastructure failures or measure occupant satisfaction.",
    contribution:
      "Conceived, architected, and engineered the complete CERMAT (Cepat, Responsif, Maksimal Tindaklanjut) platform: engineered a two-way asynchronous WhatsApp socket gateway handling stateful conversational incident intake and field command routing; built an interactive web command center for incident triage and supervisor sign-off; mapped 143 physical rooms and facilities to 93 field officers across cleaning and technical divisions; deployed an automated background SLA escalation daemon enforcing 30-minute response alerts and 24-hour on-hold status tracking; and integrated a closed-loop CSAT rating engine achieving a 4.8/5.0 average across 238+ real-world reports.",
    decisions: [
      "Physical-to-Digital Dispatch via Context-Aware QR Codes: Placed persistent QR codes across 140+ strategic facility locations (restrooms, corridors, halls, parking areas) that instantly trigger pre-filled WhatsApp conversations with embedded spatial coordinates, eliminating app installation friction for over 1,000+ building occupants.",
      "Stateful Asynchronous WhatsApp Socket Gateway: Architected an event-driven Node.js gateway leveraging persistent WebSocket connections to manage conversational incident intake, classify reports (Kerusakan vs Kebersihan), broadcast work orders to dedicated technician groups or assigned area cleaners, and process inline field commands (/selesai, /onhold) with photo attachments.",
      "Spatial Facility Registry & Dynamic Workforce Routing: Structured a relational facility registry indexing 143 rooms/zones mapped to 93 personnel across 5 operational tiers (CS, Engineering, Koor CS, SPV, Teknisi), ensuring instantaneous ticket dispatch to responsible personnel based on exact location metadata.",
      "Automated SLA Escalation Daemon & Closed-Loop CSAT Engine: Implemented background scheduler daemons enforcing a strict 30-minute first-response SLA with automated supervisory alerts (>1 hour inaction) and 24-hour on-hold re-verification, culminating in an automated 1–5 star conversational rating survey sent to reporters upon supervisor sign-off.",
    ],
    outcome:
      "Orchestrated incident management across 143 rooms and 93 field personnel; processed 238+ incidents with a 97.9% completion rate (233 resolved, 2 on hold, 3 active); slashed initial inspection turnaround to under 30 minutes; recorded an average CSAT score of 4.8/5.0 across headquarters facilities; live in production at https://rumahtanggabps.com/cermat/dashboard (mirrored at https://cermatbps.zeabur.app).",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "SQL",
      "REST APIs",
      "Automation",
      "Responsive Design",
    ],
    links: {},
    images: [
      {
        src: "/projects/cermat/01-incident-command-dashboard.png",
        alt: "CERMAT Incident Command Dashboard: real-time incident queue tracking 238 reports with ticket IDs, reporter contact, status badges, and photo proof",
      },
      {
        src: "/projects/cermat/02-analytics-resolution-metrics.png",
        alt: "Analitik Laporan & Status Penyelesaian: executive telemetry displaying monthly intake trends and resolution ratios (233 resolved vs 3 pending)",
      },
      {
        src: "/projects/cermat/03-room-csat-rating-distribution.png",
        alt: "Distribusi Rating & Kepuasan Pelapor per Ruangan: star rating frequency (140+ 5-star ratings) and room-level satisfaction ranking averaging 5.00 CSAT",
      },
      {
        src: "/projects/cermat/04-spatial-facility-location-mapping.png",
        alt: "Manajemen Lokasi: spatial facilities registry mapping 143 rooms and zones to primary and secondary cleaning personnel (CS 1 & CS 2)",
      },
      {
        src: "/projects/cermat/05-field-officer-workforce-directory.png",
        alt: "CS & Petugas directory: workforce master data managing 93 field personnel across CS, Engineering, Koor CS, SPV, and Teknisi tiers",
      },
      {
        src: "/projects/cermat/06-whatsapp-socket-gateway-status.png",
        alt: "Status Device: live WhatsApp Bot CERMAT socket bridge monitor displaying real-time connection status and session heartbeat telemetry",
      },
      {
        src: "/projects/cermat/07-incident-lifecycle-audit-timeline.png",
        alt: "Detail Riwayat Laporan: lifecycle audit timeline from initial user reporting, technician photo proof submission, supervisor sign-off, to 5-star rating",
      },
      {
        src: "/projects/cermat/08-conversational-bot-csat-survey.png",
        alt: "Conversational WhatsApp Bot UI: automated ticket dispatch confirmation, resolution notification, and interactive 1-5 star CSAT survey",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/cermat/01-incident-command-dashboard.png",
      alt: "CERMAT facility incident command dashboard and dispatch system",
    },
    architecture: [
      {
        label: "Edge Intake & Physical QR",
        nodes: [
          { label: "Contextual QR Touchpoints", sub: "140+ physical room markers", accent: true },
          { label: "Conversational Intake", sub: "WhatsApp Bot ticket generation" },
        ],
      },
      {
        label: "Gateway & State Machine",
        nodes: [
          { label: "WhatsApp Socket Gateway", sub: "Two-way webhook & event routing", accent: true },
          { label: "SLA Escalation Daemon", sub: "30m alerts & 24h cron checks" },
        ],
      },
      {
        label: "Spatial & Workforce Engine",
        nodes: [
          { label: "Facility Spatial Registry", sub: "143 mapped rooms & zones", accent: true },
          { label: "Dynamic Dispatch Matrix", sub: "93 field staff & engineering squads" },
        ],
      },
      {
        label: "Command & Analytics",
        nodes: [
          { label: "Incident Command Center", sub: "Live triage & supervisor sign-off", accent: true },
          { label: "Closed-Loop CSAT Engine", sub: "Room-level 4.8/5.0 satisfaction analytics" },
        ],
      },
    ],
  },
  {
    slug: "cawa",
    title: "CAWA: Chatbot Asisten & Wawasan Administrasi",
    kind: "fullstack",
    year: "2026",
    status: "live",
    featured: true,
    role: "Frontend Lead & AI System Architect · Team of 4",
    summary:
      "An enterprise RAG-powered knowledge assistant and administrative service portal modernizing institutional memory across finance, HR, asset management (BMN), and internal regulations at BPS Provinsi Lampung.",
    problem:
      "Civil servants across regional statistical agencies constantly navigate voluminous, rapidly shifting administrative regulations—from Standard Operating Procedures (SOP) to financial guidelines and asset management directives. Finding basic procedural answers (such as official travel claims/SPPD or asset write-offs) required manually reading 100+ page PDF circulars, draining productive work hours, causing repetitive consultation bottlenecks for administrative teams, and risking the loss of institutional memory during employee rotations.",
    contribution:
      "Co-developed the CAWA platform and led frontend engineering and RAG integration for a 4-engineer team: built the responsive end-to-end web portal (Landing Page, interactive Chatbot assistant, searchable Knowledge Base repository, Helpdesk FAQ, and complaint grievance system), architected administrative CMS panels for decentralized knowledge base governance, integrated document-grounded RAG pipelines with metadata filtering and reranking, and presented progress milestones directly to the Head of BPS Provinsi Lampung.",
    decisions: [
      "Engineered a Retrieval-Augmented Generation (RAG) pipeline with metadata filtering and reranking: restricted AI responses strictly to internal verified regulatory documents, ensuring zero hallucinations and providing mandatory citation links for user auditability.",
      "Architected a decentralized Knowledge Base governance model: empowered individual administrative domains (Finance, HR, BMN, Archives) with dedicated CMS upload and curation permissions, shifting knowledge maintenance into a sustainable, distributed workflow.",
      "Decoupled user-facing exploration from institutional memory storage: designed intuitive self-service modules (CAWA Chatbot, contextual FAQ accordion, and direct WhatsApp/Email escalation) to resolve 80%+ of routine inquiries without human staff intervention.",
      "Enforced high-performance responsive frontend standards with accessible design tokens: guaranteed seamless cross-device accessibility for provincial and regency BPS staff with sub-second page transitions and structured layout hierarchy.",
    ],
    outcome:
      "Cut administrative regulation retrieval times from >5 minutes down to <10 seconds; eliminated repetitive inquiries for administrative facilitators through 24/7 self-service AI; successfully piloted across BPS Provinsi Lampung and presented to leadership across 15 regencies/cities.",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "REST APIs",
      "UI/UX Design",
      "Responsive Design",
    ],
    links: {},
    images: [
      {
        src: "/projects/cawa/01-landing-hero.png",
        alt: "CAWA portal landing page introducing the AI administrative assistant, featured knowledge domains, and institutional vision",
      },
      {
        src: "/projects/cawa/02-chatbot-assistant.png",
        alt: "CAWA conversational AI chatbot interface providing instant regulatory guidance with document source citations",
      },
      {
        src: "/projects/cawa/03-knowledge-base-repository.png",
        alt: "Centralized knowledge base repository cataloging SOPs and official regulations across finance, HR, and asset management",
      },
      {
        src: "/projects/cawa/04-helpdesk-faq.png",
        alt: "Interactive self-service FAQ module offering structured solutions to frequent operational queries",
      },
      {
        src: "/projects/cawa/05-complaints-feedback.png",
        alt: "Administrative grievance and feedback portal featuring confidential reporting integrated with email and WhatsApp",
      },
      {
        src: "/projects/cawa/06-admin-dashboard-cms.png",
        alt: "Administrative CMS dashboard empowering domain administrators to curate knowledge base documents and articles",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/cawa/01-landing-hero.png",
      alt: "CAWA Chatbot Asisten & Wawasan Administrasi landing portal",
    },
    architecture: [
      {
        label: "Storage & Registry",
        nodes: [
          { label: "Regulatory Repositories", sub: "SOP, SPPD, BMN, HR" },
          { label: "Decentralized CMS", sub: "Admin domain curation" },
        ],
      },
      {
        label: "Cognitive RAG Layer",
        nodes: [
          { label: "Metadata Filtering", sub: "Domain-specific routing" },
          { label: "Semantic Retrieval & Reranker", sub: "Vector search + rerank", accent: true },
        ],
      },
      {
        label: "AI Assistant Engine",
        nodes: [
          { label: "Grounded LLM Generation", sub: "Zero-hallucination citations", accent: true },
          { label: "Conversational Context", sub: "Real-time query synthesis" },
        ],
      },
      {
        label: "Unified Portal UI",
        nodes: [
          { label: "CAWA Web Portal", sub: "Next.js / Tailwind UI", accent: true },
          { label: "Self-Service Channels", sub: "Chatbot · FAQ · Grievance" },
        ],
      },
    ],
  },
  {
    slug: "seatrax",
    title: "SeaTrax",
    kind: "data",
    year: "2025",
    status: "live",
    featured: true,
    role: "Lead Big Data Engineer & Researcher · Undergraduate Thesis",
    summary:
      "A distributed AIS big data pipeline and interactive geospatial dashboard monitoring maritime vessel traffic, port dwell times, and port boundaries across Indonesian waters.",
    problem:
      "Indonesia's strategic maritime performance suffers from blind spots in port tracking and vessel dwell times. Official marine statistics relied on lagging, fragmented administrative records, while raw Automatic Identification System (AIS) stream data comprised hundreds of millions of noisy, duplicate, and irregular geospatial signals across the entire Indonesian Exclusive Economic Zone (ZEEI).",
    contribution:
      "Spearheaded the research and end-to-end engineering: designed a distributed PySpark ETL pipeline for cleaning and processing 100M+ AIS records, engineered a custom Python library ('aoi_ais_integrated') implementing Boundary Crossing (BCM) and Stationary Marine Broadcast (SMBM) algorithms with Uber H3 spatial indexing, evaluated 4 Area of Interest (AoI) models, benchmarked against Pelindo & Kemenhub ground truth, and built the full-stack Laravel/Tailwind/Kepler.gl web platform deployed at https://seatrax.zeabur.app/.",
    decisions: [
      "Engineered a distributed PySpark processing architecture combined with Uber H3 discrete global grid indexing to transform arbitrary vessel trajectory polygons into O(1) hexagonal spatial lookups, eliminating expensive spatial join bottlenecks on massive AIS streams.",
      "Formulated and evaluated 4 Area of Interest (AoI) models (Distance-based buffer, DBSCAN spatial clustering, Administrative DLKr/DLKp, and Heatmap density), discovering that Administrative boundaries (Manual DLKr/DLKp) yielded the lowest error rates (lowest RMSE/MAPE) for Indonesian archipelagic geography.",
      "Developed the SMBM (Stationary Marine Broadcast Method) adaptation: discriminated moored/berthing vessels from anchored and transit traffic via navigation status and Speed Over Ground (SOG) thresholding, delivering accurate Time-in-Port (dwell time) analytics.",
      "Architected the full-stack web dashboard (Laravel, Tailwind CSS, Leaflet.js, and GPU-accelerated Kepler.gl): enabled multi-tiered filtering by port, vessel domicile, ship type, and date, complete with interactive traffic flow animations and official ground-truth benchmark comparisons.",
    ],
    outcome:
      "Successfully processed national 2023 AIS streams into official maritime indicators, validated against Pelindo and Ministry of Transportation ground-truth records, authored a 218-page thesis, and shipped a public interactive intelligence platform.",
    stack: [
      "Python",
      "Apache Spark",
      "Big Data Processing",
      "ETL Pipelines",
      "Laravel",
      "Tailwind CSS",
      "Data Visualization",
      "SQL & Analytics",
    ],
    links: {},
    images: [
      {
        src: "/projects/SeatTrax/01-landing-overview.png",
        alt: "SeaTrax landing page: introduction to AIS big data methodology, objective metrics, and interactive port monitoring modules",
      },
      {
        src: "/projects/SeatTrax/02-port-calls-departures.png",
        alt: "Port calls & departures analytics: filterable breakdowns by vessel domicile, vessel type distribution, and daily/monthly arrival trends",
      },
      {
        src: "/projects/SeatTrax/03-vessel-duration-time-in-port.png",
        alt: "Time-in-Port dwell time monitoring: box plots, median/mean turnaround durations, and vessel class duration comparisons",
      },
      {
        src: "/projects/SeatTrax/04-area-of-interest-aoi.png",
        alt: "Area of Interest (AoI) interactive explorer: multi-layer visualization comparing Distance-based, DBSCAN Cluster, Manual DLKr/DLKp, and Heatmap boundaries",
      },
      {
        src: "/projects/SeatTrax/05-stationary-vessel-mapping.png",
        alt: "Stationary vessel spatial mapping: Kepler.gl-powered visualization pinpointing berthed/anchored vessels around Tanjung Priok with status overlays",
      },
      {
        src: "/projects/SeatTrax/06-vessel-traffic-flow.png",
        alt: "Dynamic vessel traffic flow visualization: real-time spatial trajectories animating ship movements across national shipping lanes",
      },
      {
        src: "/projects/SeatTrax/07-official-statistics-benchmark.png",
        alt: "Official statistics validation: monthly comparative benchmarking of AIS estimates against Pelindo and Ministry of Transportation ground-truth records",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/SeatTrax/01-landing-overview.png",
      alt: "SeaTrax maritime AIS big data monitoring dashboard landing view",
    },
    architecture: [
      {
        label: "Ingestion & Scale",
        nodes: [
          { label: "Raw AIS Big Data", sub: "100M+ ZEEI signals" },
          { label: "Vessel Registry", sub: "MMSI / IMO integration" },
        ],
      },
      {
        label: "Distributed Pipeline",
        nodes: [
          { label: "Apache Spark", sub: "PySpark ETL & anomaly filter", accent: true },
          { label: "Uber H3 Spatial", sub: "Hexagonal grid indexing" },
          { label: "DBSCAN & DLKr", sub: "AoI boundary generation" },
        ],
      },
      {
        label: "Core Algorithms",
        nodes: [
          { label: "BCM & SMBM", sub: "Turnaround & dwell calculation", accent: true },
          { label: "aoi_ais_integrated", sub: "Custom Python package" },
        ],
      },
      {
        label: "Dissemination",
        nodes: [
          { label: "Laravel & Tailwind", sub: "Full-stack web service" },
          { label: "Kepler.gl & Leaflet", sub: "GPU traffic flow maps", accent: true },
        ],
      },
    ],
  },
  {
    slug: "aoi-ais-integrated",
    title: "aoi_ais_integrated",
    kind: "oss",
    year: "2025",
    status: "live",
    featured: true,
    role: "Author & Lead Engineer · Distributed Spatial Library",
    summary:
      "A distributed PySpark Python library for automated maritime Area of Interest (AoI) delineation and AIS vessel trajectory analytics using Uber H3 discrete global grid indexing.",
    problem:
      "Evaluating port performance over massive AIS big data streams requires joining hundreds of millions of vessel GPS coordinates against complex maritime polygons. Standard GIS point-in-polygon operations scale poorly ($O(N \\times M)$), choke cluster memory, and lack standardized logic for isolating berthed vessels from nearby transit traffic.",
    contribution:
      "Architected and authored the Python package comprising 12 core distributed functions: implemented Uber H3 hexagonal spatial indexing to convert expensive polygon intersections into $O(1)$ hash set lookups, engineered PySpark implementations of the Boundary Crossing Method (BCM) and Stationary Marine Broadcast Method (SMBM), and established end-to-end APIs for automated port call and Time-in-Port metrics.",
    decisions: [
      "Integrated Uber H3 discrete global grid indexing (polygon_to_h3, generate_buffer_hex): transformed heavy polygon boundary intersections into 64-bit integer hash lookups, reducing PySpark memory footprint and execution latency by over 80%.",
      "Engineered the Stationary Marine Broadcast Method (SMBM): combined navigational status flags with Speed Over Ground (SOG) filtering to isolate moored and berthing vessels, achieving 5.27% MAPE accuracy against official port ground truth.",
      "Unified 4 Area of Interest (AoI) paradigms into modular APIs: supported Manual DLKr/DLKp, DBSCAN spatial clusters, Euclidean distance buffers, and hexagonal density heatmaps in a single pipeline.",
      "Optimized for PySpark cluster execution without UDF bottlenecks: leveraged native Catalyst optimizer DataFrame expressions to prevent expensive Python-to-JVM serialization overhead.",
    ],
    outcome:
      "Successfully powered the national AIS data pipeline across 100M+ maritime records in sub-hour cluster runs, validated against official Pelindo and Ministry of Transportation statistics.",
    stack: [
      "Python",
      "Apache Spark",
      "Big Data Processing",
      "ETL Pipelines",
      "Data Quality",
      "SQL & Analytics",
    ],
    links: {},
    preview: {
      type: "code",
      filename: "aoi_ais_integrated/__init__.py",
      language: "python",
      code: `"""aoi_ais_integrated: Distributed Port AoI & AIS Trajectory Analytics Library"""

def read_AoI(approach: str) -> gpd.GeoDataFrame:
    """Load port Area of Interest (AoI) boundaries by methodology (manual, cluster, distance, heatmap)."""

def polygon_to_h3(polygon: Polygon, resolution: int = 8) -> pd.DataFrame:
    """Discretize continuous port boundary polygons into Uber H3 discrete hexagonal indexes."""

def visualisasi_AoI(aoi: gpd.GeoDataFrame, kode_pelabuhan: list, resolution: int = 8):
    """Render interactive dynamic map visualizations of port AoI polygons and hexagonal grids."""

def generate_buffer_hex(gdf_ports: gpd.GeoDataFrame, buffer_radius_m: float, resolution: int = 8):
    """Generate dynamic hexagonal buffer rings enclosing maritime port boundaries."""

def ais_buffer(ais: DataFrame, buffer_hexes: DataFrame, resolution: int = 8) -> DataFrame:
    """Extract and filter AIS signals located within the port buffer zone."""

def ais_port(ais: DataFrame, port_hexes: DataFrame, resolution: int = 8) -> DataFrame:
    """Extract and filter AIS signals located strictly inside active port waters."""

def boundary(ais: DataFrame, aoi: str, resolution: int, buffer_radius_m: float, spark: SparkSession):
    """Execute distributed Boundary Crossing Method (BCM) trajectory tracking on AIS streams."""

def recap_boundary(ais_activity: DataFrame, activity: str, port_code: int, month_obs: int, year_obs: int, port_time_limit: int, spark: SparkSession):
    """Aggregate and summarize port calls and departures based on BCM trajectory events."""

def stationary(ais: DataFrame, aoi: str, resolution: int, buffer_radius_m: float, spark: SparkSession):
    """Execute distributed Stationary Marine Broadcast Method (SMBM) via PySpark."""

def stationary_in_port(stopped_ships: DataFrame, aoi: Polygon, resolution: int, spark: SparkSession):
    """Isolate moored and berthing vessels inside port boundaries using SOG & navigation status."""

def recap_stationary(ais: DataFrame, activity: str, port_code: int, date_obs: int, month_obs: int, year_obs: int, spark: SparkSession):
    """Compute daily and monthly port call summaries using the proposed SMBM algorithm."""

def summarize_time_in_port(ais: DataFrame, groupby_cols: list, method: str = "smbm") -> DataFrame:
    """Calculate official Time-in-Port statistics (mean, median, and dwell distributions)."""`,
    },
    architecture: [
      {
        label: "Spatial Input",
        nodes: [
          { label: "Administrative DLKr", sub: "Official port boundary" },
          { label: "Data-Driven AoI", sub: "DBSCAN / Distance / H3" },
        ],
      },
      {
        label: "H3 Discretization",
        nodes: [
          { label: "polygon_to_h3()", sub: "Hexagonal grid index", accent: true },
          { label: "generate_buffer_hex()", sub: "Dynamic port buffer" },
        ],
      },
      {
        label: "Distributed Pipeline",
        nodes: [
          { label: "PySpark Engine", sub: "Zero-UDF native vectorized" },
          { label: "BCM Trajectory", sub: "Boundary crossing tracker" },
          { label: "SMBM Engine", sub: "Stationary status + SOG filter", accent: true },
        ],
      },
      {
        label: "Analytics Output",
        nodes: [
          { label: "recap_stationary()", sub: "Port calls & departures" },
          { label: "summarize_time_in_port()", sub: "Mean & median dwell stats" },
        ],
      },
    ],
  },
  {
    slug: "manual-port-aoi",
    title: "Manual Approach: Administrative Port AoI (DLKr)",
    kind: "data",
    year: "2025",
    status: "live",
    featured: true,
    role: "Sole Researcher & Spatial Data Architect · Undergraduate Thesis",
    summary:
      "A pioneering geospatial methodology translating statutory maritime boundaries (DLKr/DLKp) into discrete Area of Interest (AoI) models, establishing the official baseline for BPS Indonesia's 2027 AIS Big Data adoption.",
    problem:
      "National marine transport statistics require delineating port activity from passing maritime traffic. Prior literature and international practices heavily relied on arbitrary Euclidean radii (Distance-based 1–2 km) or unsupervised spatial clustering (DBSCAN / Heatmaps). In Indonesia's complex archipelagic geography, Distance-based buffers cause severe false positives by spilling into transit shipping corridors and colliding across adjacent ports (e.g. Tanjung Priok vs Marunda), while clustering models degrade under fluctuating AIS transceiver coverage and fail on quiet berths.",
    contribution:
      "Formulated and validated the Manual Approach adapting official DLKr (Daerah Lingkungan Kerja) and DLKp (Daerah Lingkungan Kepentingan) Perairan decreed by the Ministry of Transportation (Kemenhub) and Port Master Plans (Rencana Induk Pelabuhan). Digitized statutory marine coordinates into discrete spatial polygons and Uber H3 hexagonal grids, benchmarked them across Indonesia's major ports against 3 alternative AoI models using BCM and SMBM algorithms, and proved that Manual DLKr delivers the highest estimation accuracy (lowest RMSE 55.16 and lowest MAPE) against official ground truth.",
    decisions: [
      "Adapted statutory DLKr/DLKp decrees (UU No. 17/2008 & Kepmenhub) instead of arbitrary spatial radii: precisely captured operational port water basins (kolam pelabuhan), turning basins, and official inner anchorages while strictly isolating open-sea transit lanes.",
      "Solved the adjacent port collision problem: cleanly separated neighboring high-density ports (such as Pelabuhan Tanjung Priok and Pelabuhan Marunda in Jakarta Bay) with zero boundary overlap—eliminating a critical failure mode where Distance buffers and DBSCAN merge distinct ports.",
      "Integrated polygon geometries with Uber H3 discrete global grid systems: converted high-precision maritime boundaries into deterministic hexagonal cell sets, enabling O(1) hash joins over 100M+ AIS vessel pings in PySpark without spatial join bottlenecks.",
      "Empirically refuted prior literature recommendations (e.g., Busaina 2024): combined with the Stationary Marine Broadcast Method (SMBM), Manual DLKr achieved the lowest error metrics (RMSE 55.16, lowest MAPE) against official Pelindo and Kemenhub statistics across national ports.",
    ],
    outcome:
      "Proved as the most accurate and representative AoI paradigm for Indonesian archipelagic geography (RMSE 55.16, lowest MAPE); established the foundational spatial data architecture adopted by BPS (DAPS) for the official 2027 AIS Big Data rollout in national Marine Transportation & Trade Statistics.",
    stack: [
      "Python",
      "Apache Spark",
      "Geospatial Analysis",
      "Big Data Processing",
      "ETL Pipelines",
      "Data Visualization",
      "SQL & Analytics",
    ],
    links: {},
    images: [
      {
        src: "/projects/manual-port-aoi/01-indonesia-ports-manual-dlkr-overview.png",
        alt: "National overview of Indonesian ports mapped with Manual DLKr/DLKp Area of Interest (AoI) administrative boundaries across the archipelago",
      },
      {
        src: "/projects/manual-port-aoi/02-pelabuhan-panjang-dlkr-boundaries.png",
        alt: "Pelabuhan Panjang (Lampung) Manual AoI: precise delineation of DLKr Perairan matching operational port basins and turning waters",
      },
      {
        src: "/projects/manual-port-aoi/03-pelabuhan-priok-marunda-clean-separation.png",
        alt: "Pelabuhan Tanjung Priok and Pelabuhan Marunda: zero-overlap boundary separation resolving the multi-port adjacency challenge",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/manual-port-aoi/01-indonesia-ports-manual-dlkr-overview.png",
      alt: "Indonesian ports mapped with Manual DLKr administrative AoI boundaries",
    },
    architecture: [
      {
        label: "Regulatory Baseline",
        nodes: [
          { label: "UU No. 17/2008", sub: "DLKr & DLKp standards" },
          { label: "Kepmenhub & RIP", sub: "Official port master plans", accent: true },
        ],
      },
      {
        label: "Spatial Engineering",
        nodes: [
          { label: "Manual DLKr Polygons", sub: "Zero-overlap port basins", accent: true },
          { label: "Uber H3 Spatial Grid", sub: "Discrete hexagonal indexing" },
        ],
      },
      {
        label: "Analytics & Benchmarking",
        nodes: [
          { label: "BCM & SMBM Pipelines", sub: "Distributed vessel tracking" },
          { label: "4-Way AoI Evaluation", sub: "Manual vs Distance vs DBSCAN", accent: true },
        ],
      },
      {
        label: "National Adoption",
        nodes: [
          { label: "BPS Roadmap 2027", sub: "Official marine statistics", accent: true },
          { label: "Ground Truth Validation", sub: "RMSE 55.16 · Kemenhub / Pelindo" },
        ],
      },
    ],
  },
  {
    slug: "fmki-portal-redesign",
    title: "FMKI Portal Redesign",
    kind: "frontend",
    year: "2024",
    status: "archived",
    featured: true,
    role: "UI/UX Researcher & Frontend Lead · Team of 5",
    summary:
      "A user-centered redesign and interactive Vue/Tailwind prototype of the national Forum Mahasiswa Kedinasan Indonesia portal, backed by empirical UEQ evaluation across 51 kedinasan students.",
    problem:
      "The legacy portal for Indonesia's 38+ official service academies suffered from acute UX friction—unstructured navigation, visually disjointed color palettes, zero financial transparency, and cognitively overwhelming forms—scoring in the bottom 25% ('Bad') across all six UEQ dimensions.",
    contribution:
      "Led usability benchmarking, information architecture restructuring, and high-fidelity prototyping: conducted initial UEQ surveys across 51 kedinasan respondents, designed an authoritative Navy/Gold design system in Figma, engineered the interactive Vue.js and Tailwind CSS prototype, and proved statistical UX improvement via paired t-testing.",
    decisions: [
      "Grounded redesign decisions in quantitative UEQ metrics across 51 respondents, prioritizing acute pain points in visual appeal, navigation learnability, and task efficiency.",
      "Engineered a multi-step wizard with visual progress stepper for the complex Halo FMKI media partner submission, eliminating cognitive overload and form abandonment.",
      "Introduced the 'Dana FMKI' financial transparency module with dynamic interactive charts (monthly cashflows and divisional allocations), fulfilling a long-standing governance gap.",
      "Transformed Figma wireframes into a fully responsive, interactive code prototype using Vue.js and Tailwind CSS with light/dark mode support and sub-second page performance.",
    ],
    outcome:
      "Achieved statistically significant improvement (paired t-test, p < 0.05) across all six UEQ dimensions, elevating every metric from 'Bad' into 'Good' and 'Excellent' benchmark tiers.",
    stack: ["UI/UX Design", "Figma", "Vue", "Tailwind CSS", "Responsive Design"],
    links: {},
    images: [
      {
        src: "/projects/fmki-redesign/01-beranda-hero-ptk.png",
        alt: "Landing hero featuring Rakernas gallery, theme toggle, and interactive official academy directory carousel",
      },
      {
        src: "/projects/fmki-redesign/02-beranda-tentang-media.png",
        alt: "Organization profile section featuring YouTube video player mockup and aligned press release / strategic studies grid",
      },
      {
        src: "/projects/fmki-redesign/03-beranda-mitra-footer.png",
        alt: "Media partnership showcase carousel and comprehensive institutional sitemap footer",
      },
      {
        src: "/projects/fmki-redesign/04-tentang-sejarah-timeline.png",
        alt: "Interactive historical timeline documenting FMKI milestones from 2002 inception to 2019 legal entity status",
      },
      {
        src: "/projects/fmki-redesign/05-kepengurusan-divisi.png",
        alt: "Divisional board directory with real-time category filtering, leadership vision statements, and social links",
      },
      {
        src: "/projects/fmki-redesign/06-layanan-dana-transparansi.png",
        alt: "Dana FMKI financial transparency dashboard with dynamic trendline graphs, divisional bar charts, and tabular recaps",
      },
      {
        src: "/projects/fmki-redesign/07-layanan-halo-fmki-form.png",
        alt: "Halo FMKI multi-step form wizard with progress indicators, contextual validation, and clean input ergonomics",
      },
      {
        src: "/projects/fmki-redesign/08-portal-press-release.png",
        alt: "Press release archive equipped with categorical filtering, chronological sorting, and real-time search",
      },
      {
        src: "/projects/fmki-redesign/09-portal-kajian-strategis.png",
        alt: "Strategic studies repository facilitating academic discourse on kedinasan higher education regulations",
      },
      {
        src: "/projects/fmki-redesign/10-portal-adart-peraturan.png",
        alt: "Institutional governance and AD/ART document repository with downloadable regulatory decree cards",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/fmki-redesign/01-beranda-hero-ptk.png",
      alt: "FMKI portal redesign hero view showcasing national kedinasan directory and modern design system",
    },
    architecture: [
      {
        label: "Discovery & Research",
        nodes: [
          { label: "UEQ Survey", sub: "51 kedinasan students" },
          { label: "SIOE & Context", sub: "Pain-point synthesis" },
        ],
      },
      {
        label: "Design System",
        nodes: [
          { label: "Figma UI Kit", sub: "Navy/Gold tokens", accent: true },
          { label: "IA & Sitemap", sub: "4 primary pillars" },
        ],
      },
      {
        label: "Interactive Prototype",
        nodes: [
          { label: "Vue.js", sub: "Dynamic state & charts", accent: true },
          { label: "Tailwind CSS", sub: "Responsive + Dark Mode" },
        ],
      },
      {
        label: "Empirical Validation",
        nodes: [
          { label: "Post-UEQ Survey", sub: "Excellent tier results" },
          { label: "Paired t-test", sub: "p < 0.05 across all 6 scales" },
        ],
      },
    ],
  },
  {
    slug: "bps-st2023-automation",
    title: "BPS ST2023 Publication Automation Engine",
    kind: "automation",
    year: "2024",
    status: "live",
    role: "Automation Engineer & Data Specialist · Tim IPDS BPS Kab. Lampung Utara",
    summary:
      "A hybrid Python and Adobe InDesign ExtendScript (JSX) automation pipeline extracting, reconciling, and populating multi-table agricultural census tabulations directly into official statistical publications.",
    problem:
      "Publishing the 10-yearly National Agricultural Census (ST2023) across multiple subsectors required layouting hundreds of intricate statistical tables covering district and sub-district breakdowns. Manually copying and formatting thousands of data points from national Excel tabulations into Adobe InDesign templates took weeks of tedious work, was highly error-prone, and caused severe bottlenecks for regional BPS dissemination teams.",
    contribution:
      "Architected and deployed an end-to-end publishing pipeline: wrote Python preprocessing scripts (pandas, openpyxl) to filter regional data subsets (Lampung / Lampung Utara) and align column matrices, developed an Adobe InDesign ExtendScript (JSX) engine traversing document DOM elements to index target tables and batch-populate cells, incorporated dynamic BPS district code translation, and authored technical documentation (HOW TO.pdf) enabling cross-satker replication.",
    decisions: [
      "Decoupled heavy data wrangling from layout rendering: utilized Python for multi-sheet filtering, column dimension trimming, and commodity pruning, leaving InDesign ExtendScript focused purely on DOM traversal and cell styling.",
      "Engineered heuristic table indexing in ExtendScript: filtered story textframes by keyword patterns ('Tabel', 'Gambar', 'Subsektor') to isolate target statistical tables from headers, figures, and footnotes.",
      "Parametric regional code translation: mapped 7-digit BPS district codes directly to official administrative names via in-memory dictionaries during cell injection, ensuring zero spelling or ordering drift.",
      "Interactive batch execution alerts: built native InDesign dialogs reporting indexed table counts and batch file queues, preventing schema mismatches before executing bulk table updates.",
    ],
    outcome:
      "Reduced publication layouting and data entry time from weeks to minutes per chapter, guaranteed 100% data integrity with zero human transcription errors, and successfully powered official ST2023 publications for BPS Kabupaten Lampung Utara.",
    stack: ["JavaScript", "Python", "Pandas", "ETL Pipelines", "Automation"],
    links: {},
    images: [
      {
        src: "/projects/bps-st2023-automation/01-excel-indesign-mapping-guide.png",
        alt: "Technical documentation and Excel-to-InDesign column reconciliation guide",
      },
      {
        src: "/projects/bps-st2023-automation/02-indesign-script-batch-execution.png",
        alt: "Adobe InDesign ExtendScript batch folder selection dialog and table indexing counter",
      },
      {
        src: "/projects/bps-st2023-automation/03-st2023-publication-table-result.png",
        alt: "Final rendered ST2023 publication page featuring automated district-level statistical tables",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/bps-st2023-automation/02-indesign-script-batch-execution.png",
      alt: "InDesign ExtendScript automated batch execution interface",
    },
    architecture: [
      {
        label: "Raw Tabulations",
        nodes: [
          { label: "National ST2023 XLSX", sub: "37+ batch workbooks" },
          { label: "Multi-sheet Structure", sub: "_kab and _kec levels" },
        ],
      },
      {
        label: "Python ETL",
        nodes: [
          { label: "filter.py & choose.py", sub: "Pandas & OpenPyXL", accent: true },
          { label: "Column Alignment", sub: "Prune unused dimensions" },
        ],
      },
      {
        label: "ExtendScript Engine",
        nodes: [
          { label: "1806.jsx (ExtendScript)", sub: "InDesign DOM traversal", accent: true },
          { label: "District Code Mapping", sub: "7-digit BPS dictionary" },
        ],
      },
      {
        label: "Official Publication",
        nodes: [
          { label: "Adobe InDesign (.indd)", sub: "Automated table injection", accent: true },
          { label: "Final ST2023 Book", sub: "100% verified print/PDF" },
        ],
      },
    ],
  },
  {
    slug: "jimbung-industrial",
    title: "Jimbung Industrial",
    kind: "fullstack",
    year: "2023",
    status: "archived",
    featured: true,
    role: "Project Manager & Technical Lead · Team of 5",
    summary:
      "A B2B & direct-to-consumer garment manufacturing platform bridging digital catalog ordering with automated conversational WhatsApp negotiation workflows.",
    problem:
      "Garment manufacturing operates on complex procurement models (negotiated bulk pricing, bespoke sizing distribution, and MOQ rules) that break conventional retail e-commerce carts. The business was losing qualified institutional leads to fragmented, error-prone manual quotation processes conducted over unmonitored chat threads.",
    contribution:
      "Spearheaded end-to-end project management, stakeholder discovery, and technical delivery for a 5-engineer team: defined the product roadmap, translated ambiguous garment workshop operations into technical specifications and database schemas, governed Spring Boot & Tailwind architecture, and owned delivery risk and QA across the entire order lifecycle.",
    decisions: [
      "Pivoted product strategy from rigid payment gateways to conversational commerce: directed the engineering of WhatsApp payload serialization for cart checkouts, aligning software directly with real-world negotiation habits while cutting delivery risk.",
      "Architected the order lifecycle state machine in Spring Boot: mandated persistent audit states (Submitted → Pending Confirmation → Confirmed → Cancelled) to prevent order drops and ensure idempotent communication between clients and sales admins.",
      "Enforced technical constraints across frontend & backend: selected a server-driven MVC architecture with Tailwind CSS instead of a heavy SPA to ensure fast loading on low-end mobile devices in the field while keeping team sprint velocity high.",
      "Established strict QA standards and acceptance criteria: led end-to-end integration testing across dynamic bulk sizing matrixes, quotation summaries, and order tracking to guarantee 100% data integrity before deployment.",
    ],
    outcome:
      "Delivered the platform on schedule with zero order drop-off, successfully aligned 5 cross-functional developers, and transformed manual quotation chaos into a streamlined, traceable digital pipeline.",
    stack: ["Java", "Spring Boot", "Tailwind CSS", "REST APIs", "MySQL", "SQL", "Responsive Design"],
    links: {},
    images: [
      {
        src: "/projects/jimbung-industrial/01-landing-hero.png",
        alt: "Landing hero showcasing workshop embroidery automation and categorized manufacturing lines",
      },
      {
        src: "/projects/jimbung-industrial/02-product-catalog.png",
        alt: "Filterable product catalog with dynamic categories and promotional price indicators",
      },
      {
        src: "/projects/jimbung-industrial/03-product-detail.png",
        alt: "Product detail interface with dynamic stock thresholds, size variations, and quantity selectors",
      },
      {
        src: "/projects/jimbung-industrial/04-shopping-cart.png",
        alt: "Bulk shopping cart displaying item breakdown, quantity controls, and automated subtotal computations",
      },
      {
        src: "/projects/jimbung-industrial/05-checkout-form.png",
        alt: "B2B checkout form with shipping logistics, bespoke notes, and negotiable pricing summaries",
      },
      {
        src: "/projects/jimbung-industrial/06-whatsapp-confirmation.png",
        alt: "Automated WhatsApp integration serializing structured order specifications into direct chat payloads",
      },
      {
        src: "/projects/jimbung-industrial/07-order-tracking.png",
        alt: "Order lifecycle tracking dashboard displaying status updates and WhatsApp follow-up actions",
      },
      {
        src: "/projects/jimbung-industrial/08-articles-cms.png",
        alt: "Content marketing module featuring educational articles on apparel manufacturing and branding",
      },
      {
        src: "/projects/jimbung-industrial/09-about-company.png",
        alt: "Company profile and manufacturing capability overview highlighting quality standards",
      },
      {
        src: "/projects/jimbung-industrial/10-contact-inquiry.png",
        alt: "B2B inquiry gateway for custom screen printing, computer embroidery, and makloon services",
      },
    ],
    preview: {
      type: "image",
      src: "/projects/jimbung-industrial/01-landing-hero.png",
      alt: "Jimbung Industrial landing page featuring garment manufacturing showcase and category navigation",
    },
    architecture: [
      {
        label: "Client Layer",
        nodes: [
          { label: "Tailwind UI", sub: "Responsive mobile-first" },
          { label: "Spring MVC", sub: "Server-rendered templates" },
        ],
      },
      {
        label: "Application Core",
        nodes: [
          { label: "Spring Boot", sub: "REST APIs & controllers", accent: true },
          { label: "Order Engine", sub: "Quotation & state machine" },
        ],
      },
      {
        label: "Persistence",
        nodes: [{ label: "MySQL", sub: "Products, orders, articles" }],
      },
      {
        label: "External Gateway",
        nodes: [{ label: "WhatsApp Service", sub: "Payload serialization", accent: true }],
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const indexProjects = projects.filter((p) => !p.featured);

/** How many projects on the site list a given technology. Case-insensitive. */
export function projectCountFor(tech: string): number {
  const t = tech.toLowerCase();
  return projects.filter((p) => p.stack.some((s) => s.toLowerCase() === t)).length;
}
