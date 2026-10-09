import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  featuredProjects,
  indexProjects,
  projectKindLabel,
  projectStatusLabel,
  type Project,
  type ArchitectureStage,
  type Endpoint,
} from "@/content/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { PlaceholderTag } from "@/components/ui/placeholder-tag";
import { Reveal } from "@/components/ui/reveal";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { pad } from "@/lib/format";

export function ProjectsSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="shell py-24 md:py-32">
      <SectionHeading
        index="01"
        label="Work"
        id="work-heading"
        title="Things I've built"
        intro="A mix of professional projects, personal tools and experiments. Some are live, some are private — all of them taught me something."
      />

      {/* ── Featured projects (varied layout) ── */}
      <div className="mt-16 space-y-16">
        {featuredProjects.map((project, i) =>
          i === 0 ? (
            <FeaturedLead key={project.slug} project={project} index={i + 1} />
          ) : (
            <FeaturedCompact key={project.slug} project={project} index={i + 1} />
          ),
        )}
      </div>

      {/* ── Index ── */}
      {indexProjects.length > 0 ? (
        <div className="mt-20">
          <h3 className="label mb-6">More projects</h3>
          <div className="divide-y divide-rule border-t border-rule">
            {indexProjects.map((project, i) => (
              <IndexRow key={project.slug} project={project} index={featuredProjects.length + i + 1} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

/* ────────────────────────── Layouts ────────────────────────── */

function FeaturedLead({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal as="article" className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Preview */}
      <div className="lg:col-span-7">
        <ProjectPreview project={project} large />
      </div>

      {/* Details */}
      <div className="flex flex-col justify-center lg:col-span-5">
        <ProjectMeta project={project} index={index} />
        <h3 className="mt-4 font-serif text-title">{project.title}</h3>
        <p className="mt-3 text-ink-2 leading-relaxed">{project.summary}</p>

        <div className="mt-5 space-y-4">
          <Detail label="Problem">{project.problem}</Detail>
          <Detail label="My role">{project.contribution}</Detail>
          {project.decisions.length > 0 ? (
            <div>
              <span className="label mb-2 block">Key decisions</span>
              <ul className="space-y-1.5 text-sm text-ink-2">
                {project.decisions.map((d, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-0.5 shrink-0 text-ink-3 font-mono text-[10px]">{pad(i + 1)}</span>
                    <span className="leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <StackPills stack={project.stack} className="mt-6" />
        <ProjectLinks project={project} className="mt-6" />
      </div>
    </Reveal>
  );
}

function FeaturedCompact({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal as="article" className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5 lg:order-2">
        <ProjectPreview project={project} />
      </div>
      <div className="flex flex-col justify-center lg:col-span-7 lg:order-1">
        <ProjectMeta project={project} index={index} />
        <h3 className="mt-4 font-serif text-title">{project.title}</h3>
        <p className="mt-3 text-ink-2 leading-relaxed">{project.summary}</p>

        <Detail label="Problem" className="mt-5">{project.problem}</Detail>
        <Detail label="My role" className="mt-3">{project.contribution}</Detail>

        {project.decisions.length > 0 ? (
          <div className="mt-3">
            <span className="label mb-2 block">Key decisions</span>
            <ul className="space-y-1.5 text-sm text-ink-2">
              {project.decisions.slice(0, 2).map((d, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-0.5 shrink-0 text-ink-3 font-mono text-[10px]">{pad(i + 1)}</span>
                  <span className="leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <StackPills stack={project.stack} className="mt-6" />
        <ProjectLinks project={project} className="mt-6" />
      </div>
    </Reveal>
  );
}

function IndexRow({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal
      as="article"
      className="grid items-baseline gap-4 py-5 md:grid-cols-12 md:gap-6"
    >
      <div className="flex items-baseline gap-3 md:col-span-1">
        <span className="font-mono text-[10px] text-ink-3">{pad(index)}</span>
      </div>
      <div className="md:col-span-3">
        <h4 className="text-sm font-medium flex items-center gap-2">
          {project.title}
          <PlaceholderTag show={project.placeholder} file="projects.ts" />
        </h4>
      </div>
      <p className="text-sm text-ink-2 md:col-span-4">{project.summary}</p>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 md:col-span-2">
        <span className="font-mono text-[10px] text-ink-3 uppercase">{project.year}</span>
        <span className="font-mono text-[10px] text-ink-3 uppercase">{projectKindLabel[project.kind]}</span>
      </div>
      <div className="flex items-center gap-3 md:col-span-2 md:justify-end">
        {project.links.demo ? (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="label text-accent-ink hover:text-accent flex items-center gap-1"
          >
            Demo <ArrowUpRight size={12} />
          </a>
        ) : null}
        {project.links.repo ? (
          <a
            href={project.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-3 hover:text-ink transition-colors"
            aria-label={`${project.title} GitHub repository`}
          >
            <GitHubIcon size={15} />
          </a>
        ) : null}
      </div>
    </Reveal>
  );
}

/* ────────────────────────── Shared pieces ────────────────────────── */

function ProjectMeta({ project, index }: { project: Project; index: number }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <span className="font-mono text-xs text-ink-3">{pad(index)}</span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
        {projectKindLabel[project.kind]}
      </span>
      <span className="font-mono text-[10px] text-ink-3">{project.year}</span>
      <span
        className={`font-mono text-[10px] uppercase tracking-wider ${
          project.status === "live" ? "text-signal" : "text-ink-3"
        }`}
      >
        {projectStatusLabel[project.status]}
      </span>
      <PlaceholderTag show={project.placeholder} file="projects.ts" />
    </div>
  );
}

function Detail({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <span className="label mb-1 block">{label}</span>
      <p className="text-sm text-ink-2 leading-relaxed">{children}</p>
    </div>
  );
}

function StackPills({ stack, className = "" }: { stack: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Technologies used">
      {stack.map((t) => (
        <li
          key={t}
          className="border border-rule px-2 py-0.5 font-mono text-[11px] text-ink-2"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project, className = "" }: { project: Project; className?: string }) {
  const { demo, repo, writeup } = project.links;
  if (!demo && !repo && !writeup) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {demo ? <ButtonLink href={demo} variant="secondary">Live demo</ButtonLink> : null}
      {repo ? (
        <ButtonLink href={repo} variant="ghost" icon={<GitHubIcon size={15} />}>
          Source
        </ButtonLink>
      ) : null}
      {writeup ? <ButtonLink href={writeup} variant="ghost">Write-up</ButtonLink> : null}
    </div>
  );
}

/* ────────────────────────── Preview renderers ────────────────────────── */

function ProjectPreview({ project, large = false }: { project: Project; large?: boolean }) {
  const { preview } = project;
  const frame = `overflow-hidden border border-rule bg-paper-2 ${large ? "" : ""}`;

  switch (preview.type) {
    case "image":
      return (
        <div className={`${frame} relative`}>
          <div className="flex items-center justify-between border-b border-rule px-4 py-2">
            <span className="label">{project.title}</span>
            <span className="label">{project.year}</span>
          </div>
          <div className="relative aspect-[16/10]">
            <Image
              src={preview.src}
              alt={preview.alt}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
              priority={large}
            />
          </div>
        </div>
      );

    case "architecture":
      return (
        <div className={frame}>
          <div className="flex items-center justify-between border-b border-rule px-4 py-2">
            <span className="label">{project.title} / Architecture</span>
          </div>
          <div className="dot-grid p-6">
            {project.architecture ? (
              <ArchitectureDiagram stages={project.architecture} />
            ) : (
              <p className="py-8 text-center text-sm text-ink-3">Architecture diagram not yet added.</p>
            )}
          </div>
        </div>
      );

    case "endpoints":
      return (
        <div className={frame}>
          <div className="flex items-center justify-between border-b border-rule px-4 py-2">
            <span className="label">{project.title} / API surface</span>
          </div>
          <EndpointTable endpoints={preview.endpoints} />
        </div>
      );

    case "code":
      return (
        <div className={frame}>
          <div className="flex items-center justify-between border-b border-rule px-4 py-2">
            <span className="label">{preview.filename}</span>
            <span className="label">{preview.language}</span>
          </div>
          <pre className="overflow-x-auto p-5 text-[13px] leading-relaxed text-ink-2">
            <code>{preview.code}</code>
          </pre>
        </div>
      );
  }
}

function ArchitectureDiagram({ stages }: { stages: ArchitectureStage[] }) {
  return (
    <div className="flex flex-wrap items-start gap-y-6">
      {stages.map((stage, si) => (
        <div key={si} className="flex items-start">
          {/* Connector */}
          {si > 0 ? (
            <div className="mt-6 hidden w-8 shrink-0 sm:flex items-center">
              <span className="flow-line h-px w-full" />
            </div>
          ) : null}

          {/* Stage */}
          <div className="min-w-[7rem]">
            <span className="label mb-3 block">{stage.label}</span>
            <div className="space-y-2">
              {stage.nodes.map((node, ni) => (
                <div
                  key={ni}
                  className={`border px-3 py-2 text-sm ${
                    node.accent
                      ? "border-accent/40 bg-accent-soft"
                      : "border-rule bg-paper"
                  }`}
                >
                  <span className="font-medium text-ink">{node.label}</span>
                  {node.sub ? (
                    <span className="mt-0.5 block font-mono text-[10px] text-ink-3">{node.sub}</span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function EndpointTable({ endpoints }: { endpoints: Endpoint[] }) {
  const methodColor: Record<string, string> = {
    GET: "text-signal",
    POST: "text-accent-ink",
    PUT: "text-amber-600 dark:text-amber-400",
    PATCH: "text-amber-600 dark:text-amber-400",
    DELETE: "text-red-500",
  };
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-rule text-ink-3">
          <th className="label px-4 py-2 font-normal">Method</th>
          <th className="label px-4 py-2 font-normal">Path</th>
          <th className="label px-4 py-2 font-normal hidden sm:table-cell">Description</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-rule font-mono text-[12px]">
        {endpoints.map((ep, i) => (
          <tr key={i} className="hover:bg-paper-2 transition-colors">
            <td className={`px-4 py-2.5 font-semibold ${methodColor[ep.method] ?? "text-ink"}`}>
              {ep.method}
            </td>
            <td className="px-4 py-2.5 text-ink">{ep.path}</td>
            <td className="px-4 py-2.5 text-ink-2 font-sans hidden sm:table-cell">{ep.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
