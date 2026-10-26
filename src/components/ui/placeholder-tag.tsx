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
      className="inline-flex h-[18px] items-center rounded border border-dashed border-line-strong px-1.5 font-mono text-[11px] leading-none text-fg-3"
    >
      sample
    </span>
  );
}
