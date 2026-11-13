"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileCheck,
  GraduationCap,
  Layers,
  ListChecks,
  Lock,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  credentials,
  credentialTypeLabel,
  type Credential,
  type CredentialType,
} from "@/content/certifications";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionGrid } from "@/components/ui/section-grid";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { PlaceholderTag } from "@/components/ui/placeholder-tag";

type FilterTab = "all" | CredentialType;

const INITIAL_COUNT = 3;

export function CertificationsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const filtered = useMemo(() => {
    return credentials.filter((item) => {
      const matchesTab = activeTab === "all" || item.type === activeTab;
      if (!matchesTab) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchIssuer = item.issuer.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchSkills = item.skills.some((s) => s.toLowerCase().includes(q));

      return matchTitle || matchIssuer || matchDesc || matchSkills;
    });
  }, [activeTab, searchQuery]);

  useEffect(() => {
    setVisibleCount(INITIAL_COUNT);
  }, [activeTab, searchQuery]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const stats = useMemo(() => {
    const total = credentials.length;
    const certsCount = credentials.filter((c) => c.type === "certification").length;
    const coursesCount = credentials.filter((c) => c.type === "course" || c.type === "specialization").length;
    const allSkills = new Set(credentials.flatMap((c) => c.skills));
    return { total, certsCount, coursesCount, skillsCount: allSkills.size };
  }, []);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="px-frame section-grid relative border-t border-line py-10 md:py-14 overflow-hidden"
    >
      <SectionGrid />

      <SectionHeading
        id="certifications-heading"
        title="Certifications & Courses"
        intro="Verified professional licenses, academic honors, specialized coursework, and continuous learning milestones."
        path="~/certs"
        command="cat credentials.json"
      />

      {/* ── Search & Filter Controls ── */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Type tabs */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-line bg-muted p-1">
          {(["all", "certification", "course", "specialization"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveTab(t)}
              className={`h-7 rounded-md px-3 font-mono text-[12px] transition-colors cursor-pointer ${activeTab === t
                ? "bg-surface text-fg shadow-[0_1px_2px_rgb(0_0_0/0.08)] font-medium"
                : "text-fg-3 hover:text-fg"
                }`}
            >
              {t === "all" ? "All Credentials" : credentialTypeLabel[t]}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-64">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search credential or skill…"
            className="h-9 w-full rounded-lg border border-line bg-surface pl-9 pr-8 font-mono text-[12px] text-fg placeholder:text-fg-3 focus:border-line-strong focus:outline-hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-fg-3 hover:text-fg"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* ── Results count readout ── */}
      <div className="mt-4 flex items-center justify-between font-mono text-[11.5px] text-fg-3">
        <span>
          Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} credential{filtered.length !== 1 ? "s" : ""}
        </span>
        {searchQuery && (
          <span className="text-accent-ink">
            Filter: &quot;{searchQuery}&quot;
          </span>
        )}
      </div>

      {/* ── Credential list / grid ── */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-line bg-muted/40 p-12 text-center">
          <BookOpen size={28} className="mx-auto text-fg-3 mb-3" />
          <p className="font-medium text-fg">No credentials match your filter</p>
          <p className="mt-1 text-sm text-fg-3">Try adjusting your search query or switching categories.</p>
          <button
            type="button"
            onClick={() => {
              setActiveTab("all");
              setSearchQuery("");
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-[12px] text-fg hover:bg-muted cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 space-y-4">
            {displayed.map((item, idx) => (
              <CredentialCard key={item.slug} item={item} index={idx} />
            ))}
          </div>

          {filtered.length > INITIAL_COUNT && (
            <div className="mt-8 flex justify-center">
              {hasMore ? (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 3)}
                  className="group inline-flex items-center gap-2 rounded-lg border border-line bg-muted/60 px-5 py-2.5 font-mono text-[13px] font-medium text-fg transition-all hover:border-line-strong hover:bg-muted cursor-pointer shadow-2xs"
                >
                  <span>Load more ({filtered.length - visibleCount} remaining)</span>
                  <ChevronDown
                    size={15}
                    className="text-fg-3 transition-transform group-hover:translate-y-0.5"
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setVisibleCount(INITIAL_COUNT)}
                  className="group inline-flex items-center gap-2 rounded-lg border border-line bg-muted/60 px-5 py-2.5 font-mono text-[13px] font-medium text-fg transition-all hover:border-line-strong hover:bg-muted cursor-pointer shadow-2xs"
                >
                  <span>Show fewer credentials</span>
                  <ChevronUp
                    size={15}
                    className="text-fg-3 transition-transform group-hover:-translate-y-0.5"
                  />
                </button>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}

function CredentialCard({ item, index }: { item: Credential; index: number }) {
  const [showCompetencies, setShowCompetencies] = useState(false);

  return (
    <Reveal
      delay={index * 0.04}
      as="article"
      className="group relative rounded-xl border border-line bg-surface/70 hover:bg-surface p-5 sm:p-6 transition-all duration-200 hover:border-line-strong hover:shadow-xs"
    >
      <div className="flex flex-col gap-3">
        {/* Top metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex h-5 items-center rounded-md border px-2 font-mono text-[11px] font-medium ${item.type === "certification"
                ? "border-accent/25 bg-accent-soft text-accent-ink"
                : item.type === "specialization"
                  ? "border-path/25 bg-path/10 text-path"
                  : "border-signal/25 bg-signal-soft text-signal"
                }`}
            >
              {credentialTypeLabel[item.type]}
            </span>

            <span className="inline-flex items-center gap-1 font-mono text-[11.5px] tabular-nums text-fg-3">
              <Calendar size={12} className="text-fg-3/70" />
              {item.issueDate}
              {item.expiryDate ? ` · Exp: ${item.expiryDate}` : ""}
            </span>

            {item.highlight && (
              <span className="inline-flex h-5 items-center rounded-md border border-line bg-muted px-2 font-mono text-[10.5px] font-medium text-fg">
                {item.highlight}
              </span>
            )}

            {item.isPrivate && (
              <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-fg-3">
                <Lock size={11} className="text-fg-3/70" />
                Private
              </span>
            )}
          </div>

          <PlaceholderTag show={item.placeholder} file="certifications.ts" />
        </div>

        {/* Title and Issuer */}
        <div className="flex flex-col gap-1">
          <h3 className="text-[1.05rem] font-semibold text-fg leading-snug">
            {item.credentialUrl ? (
              <a
                href={item.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-ink transition-colors inline-flex items-baseline gap-1.5"
              >
                <span>{item.title}</span>
                <ExternalLink size={13} className="shrink-0 text-fg-3 inline" />
              </a>
            ) : (
              item.title
            )}
          </h3>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-fg-2">
            <span className="inline-flex items-center gap-1.5 font-medium text-fg">
              <Building2 size={13} className="text-fg-3" />
              {item.issuer}
            </span>

            {item.credentialId && (
              <span className="font-mono text-[11px] text-fg-3">
                Credential / Reg ID: <code className="rounded bg-muted px-1.5 py-0.5 text-fg-2">{item.credentialId}</code>
              </span>
            )}
          </div>
        </div>

        {/* Additional metadata: Scheme, TUK, Assessor */}
        {(item.schemeNumber || item.testCenter || item.assessor) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-lg border border-line/60 bg-muted/30 px-3 py-2 font-mono text-[11px] text-fg-3">
            {item.schemeNumber && (
              <span>
                Scheme: <strong className="font-semibold text-fg-2">{item.schemeNumber}</strong>
              </span>
            )}
            {item.testCenter && (
              <span>
                Assessment Center: <strong className="font-semibold text-fg-2">{item.testCenter}</strong>
              </span>
            )}
            {item.assessor && (
              <span className="truncate">
                Assessor: <strong className="font-semibold text-fg-2">{item.assessor}</strong>
              </span>
            )}
          </div>
        )}

        {/* Description */}
        <p className="text-[0.875rem] leading-relaxed text-fg-2">{item.description}</p>

        {/* Tags */}
        {/* {item.skills && item.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {item.skills.map((skill) => (
              <span key={skill} className="tag text-[11px]">
                {skill}
              </span>
            ))}
          </div>
        )} */}

        {/* Competency units toggle */}
        {item.competencyUnits && item.competencyUnits.length > 0 && (
          <div className="mt-1">
            <button
              type="button"
              onClick={() => setShowCompetencies((v) => !v)}
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-fg-3 hover:text-fg transition-colors cursor-pointer select-none"
            >
              <ListChecks size={13} className="text-accent" />
              <span>
                {showCompetencies
                  ? "Hide Competency Units"
                  : `View ${item.competencyUnits.length} Competency Units (SKKNI)`}
              </span>
              {showCompetencies ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>

            {showCompetencies && (
              <div className="mt-2.5 space-y-2 rounded-lg border border-line bg-muted/40 p-3.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-fg-3 border-b border-line/60 pb-2">
                  <span>Tested Competency Units (SKKNI Standard)</span>
                  <span className="font-medium text-fg">{item.competencyUnits.length} Units</span>
                </div>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {item.competencyUnits.map((u) => (
                    <div
                      key={u.code}
                      className="flex items-start gap-2 rounded-md border border-line/70 bg-surface/80 p-2 text-[12px] transition-colors hover:border-line-strong"
                    >
                      <code className="shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent-ink">
                        {u.code}
                      </code>
                      <span className="text-fg-2 leading-snug">{u.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Action bar: Verify URL or Private / On-Request indicator */}
        <div className="border-t border-line pt-3 mt-1 flex flex-wrap items-center justify-between gap-2">
          {item.credentialUrl ? (
            <ButtonLink
              href={item.credentialUrl}
              size="sm"
              variant="secondary"
              icon={<ExternalLink size={13} strokeWidth={1.75} />}
            >
              Verify Credential
            </ButtonLink>
          ) : (
            <div className="inline-flex items-center gap-1.5 rounded-md border border-line bg-muted/60 px-2.5 py-1 text-[11.5px] font-mono text-fg-2">
              <FileCheck size={13} strokeWidth={1.75} className="text-fg-3 shrink-0" />
              <span>Certificate available upon request</span>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export const CertificationsView = CertificationsSection;

