import { site } from "@/content/site";

/**
 * Status pill driven by `site.availability`. Static on purpose — no
 * pulsing animation competing for attention.
 */
export function Availability({ compact = false }: { compact?: boolean }) {
  const { open, label } = site.availability;
  const text = open ? label : "Not taking new work right now";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border font-mono text-[11.5px] ${
        compact ? "border-transparent p-0" : "h-7 px-3"
      } ${open ? "border-signal/25 bg-signal-soft text-signal" : "border-line bg-muted text-fg-3"}`}
    >
      <span
        aria-hidden
        className={`size-1.5 rounded-full ${
          open ? "bg-signal shadow-[0_0_0_3px_var(--signal-soft)]" : "bg-fg-3"
        }`}
      />
      <span className={compact ? "sr-only" : ""}>{text}</span>
    </span>
  );
}
