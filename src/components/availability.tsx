import { site } from "@/content/site";

/** Status dot + label, driven by `site.availability`. */
export function Availability({ compact = false }: { compact?: boolean }) {
  const { open, label } = site.availability;
  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative flex size-2" aria-hidden>
        {open ? (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-50 [animation-duration:2.4s]" />
        ) : null}
        <span
          className={`relative inline-flex size-2 rounded-full ${open ? "bg-signal" : "bg-ink-3"}`}
        />
      </span>
      <span className={compact ? "sr-only" : "text-ink-2"}>
        {open ? label : "Not taking new work right now"}
      </span>
    </span>
  );
}
