"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileText,
  Quote,
} from "lucide-react";
import {
  publications,
  publicationTypeLabel,
  type Publication,
  type PublicationType,
} from "@/content/research";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionGrid } from "@/components/ui/section-grid";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { GitHubIcon } from "@/components/ui/brand-icons";

type Tab = "all" | PublicationType;

export function ResearchSection() {
  const [activeTab, setActiveTab] = useState<Tab>("all");

  const filtered = publications.filter((p) => {
    if (activeTab === "all") return true;
    return p.type === activeTab;
  });

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="px-frame section-grid relative border-t border-line py-10 md:py-14 overflow-hidden"
    >
      <SectionGrid />
      <SectionHeading
        id="research-heading"
        title="Research & Publications"
        intro="Peer-reviewed papers, conference proceedings, and technical preprints on distributed data systems and applied engineering."
        path="~/research"
        command="cat papers.bib"
      />

      {/* ── Type filter tabs ── */}
      <div className="mt-10 flex flex-wrap items-center gap-2">
        <div className="flex h-9 items-center gap-px rounded-lg border border-line bg-muted p-1">
          {(["all", "conference", "journal", "preprint"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveTab(t)}
              className={`h-7 rounded-md px-3 font-mono text-[12px] transition-colors cursor-pointer ${
                activeTab === t
                  ? "bg-surface text-fg shadow-[0_1px_2px_rgb(0_0_0/0.08)] font-medium"
                  : "text-fg-3 hover:text-fg"
              }`}
            >
              {t === "all" ? "All Papers" : publicationTypeLabel[t]}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11.5px] text-fg-3 ml-2">
          {filtered.length} publication{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ── Publication list ── */}
      <div className="mt-8 space-y-4">
        {filtered.map((pub, idx) => (
          <PublicationCard key={pub.slug} publication={pub} index={idx} />
        ))}
      </div>
    </section>
  );
}

function PublicationCard({
  publication,
  index,
}: {
  publication: Publication;
  index: number;
}) {
  const [showAbstract, setShowAbstract] = useState(false);
  const [showBibtex, setShowBibtex] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyBibtex = () => {
    if (!publication.bibtex) return;
    void navigator.clipboard.writeText(publication.bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Reveal
      delay={index * 0.05}
      as="article"
      className="group relative rounded-xl border border-line bg-surface/70 hover:bg-surface p-5 sm:p-6 transition-all duration-200 hover:border-line-strong hover:shadow-xs"
    >
      <div className="flex flex-col gap-3">
        {/* Top metadata row */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-5 items-center rounded-md border border-accent/25 bg-accent-soft px-2 font-mono text-[11px] font-medium text-accent-ink">
            {publicationTypeLabel[publication.type]}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-fg-3">
            {publication.year}
          </span>
          {publication.peerReviewed && (
            <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-signal">
              <span className="size-1.5 rounded-full bg-signal" />
              Peer-reviewed
            </span>
          )}
          {publication.highlight && (
            <span className="inline-flex h-5 items-center rounded-md border border-line bg-muted px-2 font-mono text-[11px] font-medium text-fg">
              ★ {publication.highlight}
            </span>
          )}
        </div>

        {/* Paper title */}
        <h3 className="text-[1.05rem] font-semibold text-fg leading-snug">
          {publication.doi ? (
            <a
              href={publication.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-ink transition-colors inline-flex items-baseline gap-1"
            >
              <span>{publication.title}</span>
              <ExternalLink size={13} className="shrink-0 text-fg-3 inline" />
            </a>
          ) : (
            publication.title
          )}
        </h3>

        {/* Authors */}
        <p className="text-[0.875rem] text-fg-2">
          {publication.authors.map((author, i) => (
            <span key={i}>
              {author.includes("Gery Nastiar") ? (
                <strong className="font-semibold text-fg underline underline-offset-2">
                  {author}
                </strong>
              ) : (
                author
              )}
              {i < publication.authors.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>

        {/* Venue / Conference */}
        <p className="font-mono text-[12px] text-fg-3">
          <span className="text-fg-2 font-medium">{publication.venue}</span>
        </p>

        {/* Abstract snippet & toggle */}
        {publication.abstract && (
          <div className="mt-1">
            <button
              type="button"
              onClick={() => setShowAbstract((v) => !v)}
              className="inline-flex items-center gap-1 text-[12.5px] font-mono text-fg-3 hover:text-fg transition-colors cursor-pointer select-none"
            >
              <span>{showAbstract ? "Hide abstract" : "Read abstract"}</span>
              {showAbstract ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>

            {showAbstract && (
              <p className="mt-2 rounded-lg border border-line bg-muted/40 p-3.5 text-[0.85rem] leading-relaxed text-fg-2">
                {publication.abstract}
              </p>
            )}
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {publication.tags.map((tag) => (
            <span key={tag} className="tag text-[11px]">
              {tag}
            </span>
          ))}
        </div>

        {/* Actions bar */}
        <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3 mt-1">
          {publication.pdfUrl && (
            <ButtonLink
              href={publication.pdfUrl}
              size="sm"
              variant="secondary"
              icon={<FileText size={13} strokeWidth={1.75} />}
            >
              PDF
            </ButtonLink>
          )}

          {publication.doi && (
            <ButtonLink
              href={publication.doi}
              size="sm"
              variant="ghost"
              icon={<ExternalLink size={13} strokeWidth={1.75} />}
            >
              DOI
            </ButtonLink>
          )}

          {publication.codeUrl && (
            <ButtonLink
              href={publication.codeUrl}
              size="sm"
              variant="ghost"
              leadingIcon={<GitHubIcon size={13} />}
            >
              Code
            </ButtonLink>
          )}

          {publication.bibtex && (
            <button
              type="button"
              onClick={() => setShowBibtex((v) => !v)}
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-muted/60 px-2.5 font-mono text-[12px] font-medium text-fg-3 hover:text-fg hover:border-line-strong transition-colors cursor-pointer"
            >
              <Quote size={12} strokeWidth={1.75} />
              <span>Cite</span>
            </button>
          )}
        </div>

        {/* BibTeX copy box */}
        {showBibtex && publication.bibtex && (
          <div className="relative mt-2 rounded-lg border border-line bg-muted/80 p-3 font-mono text-[11.5px] text-fg-2">
            <button
              type="button"
              onClick={copyBibtex}
              className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded border border-line bg-surface px-2 py-1 text-[11px] text-fg hover:border-line-strong cursor-pointer shadow-2xs"
            >
              {copied ? (
                <>
                  <Check size={12} className="text-signal" />
                  <span className="text-signal font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy BibTeX</span>
                </>
              )}
            </button>
            <pre className="overflow-x-auto pr-24 leading-relaxed">
              <code>{publication.bibtex}</code>
            </pre>
          </div>
        )}
      </div>
    </Reveal>
  );
}
