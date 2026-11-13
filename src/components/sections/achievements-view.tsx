"use client";

import { useMemo, useState } from "react";
import { Award, Building2, Calendar } from "lucide-react";
import {
  achievements,
  awardCategoryLabels,
  type Achievement,
  type AwardCategory,
} from "@/content/achievements";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionGrid } from "@/components/ui/section-grid";
import { Reveal } from "@/components/ui/reveal";

type FilterTab = "all" | AwardCategory;

export function AchievementsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const filtered = useMemo(() => {
    return achievements.filter((item) => {
      if (activeTab === "all") return true;
      return item.category === activeTab;
    });
  }, [activeTab]);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="px-frame section-grid relative border-t border-line py-10 md:py-14 overflow-hidden"
    >
      <SectionGrid />

      <SectionHeading
        id="achievements-heading"
        title="Honors & Awards"
        intro="Recognitions, academic distinctions, science olympiad medals, and competitive tournament delegations."
        path="~/awards"
        command="cat honors.log"
      />

      {/* ── Filter Tabs ── */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-line bg-muted p-1">
          {(["all", "competition", "academic", "esports"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveTab(t)}
              className={`h-7 rounded-md px-3 font-mono text-[12px] transition-colors cursor-pointer ${activeTab === t
                ? "bg-surface text-fg shadow-[0_1px_2px_rgb(0_0_0/0.08)] font-medium"
                : "text-fg-3 hover:text-fg"
                }`}
            >
              {t === "all" ? "All Awards" : awardCategoryLabels[t]}
            </button>
          ))}
        </div>

        <span className="font-mono text-[11.5px] text-fg-3">
          Showing {filtered.length} of {achievements.length} distinction{achievements.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ── Grid of Cards ── */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((item, idx) => (
          <AchievementCard key={item.slug} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}

function AchievementCard({ item, index }: { item: Achievement; index: number }) {
  return (
    <Reveal delay={index * 0.05}>
      <article className="group relative flex h-full flex-col justify-between rounded-xl border border-line bg-surface/70 p-5 backdrop-blur-xs transition-all duration-200 hover:border-line-strong hover:bg-surface hover:shadow-xs">
        <div>
          {/* Header row: unified badge + level + date */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/25 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-ink">
              <Award size={12} className="shrink-0" />
              {item.award}
            </span>

            <div className="flex items-center gap-2 font-mono text-[11px] text-fg-3">
              <span className="hidden sm:inline-block rounded-sm border border-line bg-muted px-1.5 py-0.5 text-[10px] text-fg-2">
                {item.level}
              </span>
              <span className="flex items-center gap-1 tabular-nums">
                <Calendar size={11} />
                {item.date}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="mt-3.5 text-base font-semibold text-fg transition-colors group-hover:text-accent">
            {item.title}
          </h3>

          {/* Issuer / Host organization */}
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11.5px] text-fg-2">
            <span className="flex items-center gap-1 text-fg-3">
              <Building2 size={12} className="shrink-0" />
              {item.issuer}
            </span>

          </div>

          {/* Description */}
          <p className="mt-3 text-xs leading-relaxed text-fg-2">{item.description}</p>
        </div>
      </article>
    </Reveal>
  );
}

