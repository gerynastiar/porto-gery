import { site } from "@/content/site";

/**
 * Small marker for example content. Controlled by
 * `site.showPlaceholderMarkers` so drafts stay honest.
 */
export function PlaceholderTag({ show, file }: { show?: boolean; file: string }) {
  if (!show || !site.showPlaceholderMarkers) return null;
  return (
    <span
      title={`Example content — replace it in src/content/${file}`}
      className="inline-flex items-center border border-dashed border-rule-strong px-1.5 py-px font-mono text-[10px] leading-4 tracking-wider text-ink-3 uppercase"
    >
      sample
    </span>
  );
}
