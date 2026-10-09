# Gery Nastiar — Portfolio

A professional software engineering portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Motion for React.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Personalising

All personal content lives in **`src/content/`** — four files you edit with your real information:

| File | What it controls |
|---|---|
| `site.ts` | Name, role, tagline, email, socials, availability status |
| `projects.ts` | Featured and index projects (title, problem, stack, links, preview type) |
| `skills.ts` | Technology categories and items shown in the Stack section |
| `experience.ts` | Career timeline (employment, education, certifications) |
| `about.ts` | Background paragraphs, engineering principles, interests |

### Placeholder markers

Every sample entry is flagged with `placeholder: true`. While `site.showPlaceholderMarkers` is `true`, these entries render a small **SAMPLE** badge so you never accidentally ship example content as if it were real. Set it to `false` once you've replaced everything.

### Project previews

Each project supports one of four preview types:

- **`image`** — a screenshot in `public/projects/`
- **`architecture`** — renders the `architecture` array as a flow diagram (great for backends, pipelines, private repos)
- **`endpoints`** — an API surface table
- **`code`** — a short real snippet (schema, CLI usage, config)

### Evidence counter

The **×n** next to each technology in the Stack section counts how many projects on the site list that technology. It's computed at render time from the project data — evidence rather than self-assessment.

## Design system

The visual identity is "engineering notebook": warm paper / deep ink, one vermilion accent (`#d6431f`), hairline rules, serif display type (Instrument Serif), mono annotations (JetBrains Mono), and a dot-grid drafting motif.

Tokens are raw CSS custom properties in `globals.css`, mapped into Tailwind via `@theme`. Both light and dark themes are defined; the toggle persists to `localStorage` and applies before first paint (no flash).

### Custom utilities

| Class | Purpose |
|---|---|
| `shell` | Centred page container with fluid padding |
| `label` | Mono uppercase annotation style |
| `dot-grid` | Faint dot grid background |
| `crop-marks` | Corner registration marks on a framed element |
| `link-underline` | Animated underline on hover |
| `flow-line` | Moving dashed connector for architecture diagrams |

## Tech stack

- **Next.js 16** — App Router, Cache Components, Partial Prefetching
- **React 19** — Server Components, Suspense
- **TypeScript 5.9**
- **Tailwind CSS 4** — custom `@theme`, `@utility`, `@custom-variant`
- **Motion for React 14** — scroll reveal, layout animations, reduced-motion support
- **Lucide React** — icons (brand marks are inlined since Lucide v1 dropped them)

## Deploying

Push to GitHub and import in [Vercel](https://vercel.com/new). Zero configuration needed — the `next.config.ts` is production-ready.

## Project structure

```
src/
├── app/
│   ├── globals.css          # Design tokens + utilities
│   ├── layout.tsx           # Root layout (fonts, metadata, theme script)
│   ├── page.tsx             # Home page (composes all sections)
│   └── favicon.svg
├── components/
│   ├── sections/            # Hero, Projects, Stack, About, Experience, Contact
│   ├── ui/                  # Reveal, ButtonLink, SectionHeading, PlaceholderTag, BrandIcons
│   ├── site-header.tsx      # Sticky header with active-section indicator
│   ├── site-footer.tsx      # Footer with live local time
│   ├── theme-toggle.tsx     # Light/dark switch
│   ├── monogram-figure.tsx  # Hero visual (construction grid + spec sheet)
│   ├── availability.tsx     # Status dot
│   ├── local-time.tsx       # Live clock
│   └── providers.tsx        # Motion config
├── content/                 # ← edit these files
│   ├── site.ts
│   ├── projects.ts
│   ├── skills.ts
│   ├── experience.ts
│   └── about.ts
└── lib/
    └── format.tsx           # Emphasis parser + padding helper
```

## License

MIT
