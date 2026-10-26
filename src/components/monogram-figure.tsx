import { site } from "@/content/site";
import { Availability } from "./availability";
import { LocalTime } from "./local-time";

/**
 * The hero's custom visual: the monogram set on a logo-construction grid,
 * like a page from a drafting notebook — followed by a short spec sheet
 * with real, configurable facts (role, focus, location, live local time,
 * availability).
 */
export function MonogramFigure() {
  const draw =
    "[stroke-dasharray:1] [stroke-dashoffset:1] animate-[draw_1.8s_var(--ease-out-quart)_both]";

  return (
    <figure className="crop-marks relative border border-rule bg-paper-2/50">
      <figcaption className="flex items-center justify-between border-b border-rule px-4 py-2.5">
        <span className="label">Fig. 01</span>
        <span className="label">Monogram / construction</span>
      </figcaption>

      <div className="dot-grid relative aspect-[5/4] overflow-hidden">
        <svg
          viewBox="0 0 500 400"
          className="absolute inset-0 size-full"
          role="img"
          aria-label={`${site.monogram} monogram drawn on a construction grid`}
        >
          <g className="fill-none stroke-rule-strong" strokeWidth="1" vectorEffect="non-scaling-stroke">
            {/* Frame */}
            <rect x="90" y="40" width="320" height="320" pathLength={1} className={draw} />
            {/* Circles */}
            <circle cx="250" cy="200" r="160" pathLength={1} className={`${draw} [animation-delay:.15s]`} />
            <circle cx="250" cy="200" r="96" pathLength={1} className={`${draw} [animation-delay:.3s] stroke-rule!`} />
            {/* Diagonals */}
            <line x1="90" y1="40" x2="410" y2="360" pathLength={1} className={`${draw} [animation-delay:.45s] stroke-rule!`} />
            <line x1="410" y1="40" x2="90" y2="360" pathLength={1} className={`${draw} [animation-delay:.45s] stroke-rule!`} />
            {/* Axes */}
            <line x1="20" y1="200" x2="480" y2="200" pathLength={1} className={`${draw} [animation-delay:.6s] stroke-rule!`} />
            <line x1="250" y1="10" x2="250" y2="390" pathLength={1} className={`${draw} [animation-delay:.6s] stroke-rule!`} />
            {/* Baseline */}
            <line x1="60" y1="268" x2="440" y2="268" pathLength={1} className={`${draw} [animation-delay:.75s] stroke-accent!`} />
          </g>

          {/* Dimension marker */}
          <g className="stroke-ink-3" strokeWidth="1">
            <line x1="90" y1="22" x2="410" y2="22" />
            <line x1="90" y1="17" x2="90" y2="27" />
            <line x1="410" y1="17" x2="410" y2="27" />
          </g>
          <rect x="226" y="14" width="48" height="16" className="fill-paper-2" />
          <text x="250" y="26" textAnchor="middle" className="fill-ink-3 font-mono text-[10px]">
            1 : 1
          </text>
          <text x="446" y="264" className="fill-accent font-mono text-[10px]">
            baseline
          </text>

          {/* Monogram */}
          <text
            x="250"
            y="268"
            textAnchor="middle"
            className="fill-fg font-mono text-[180px] font-bold"
            style={{ letterSpacing: "-0.04em" }}
          >
            {site.monogram}
          </text>

          {/* Accent node */}
          <circle cx="250" cy="200" r="3.5" className="fill-accent" />
        </svg>
      </div>

      <dl className="divide-y divide-rule border-t border-rule text-sm">
        <SpecRow term="Role">{site.role}</SpecRow>
        <SpecRow term="Focus">{site.tagline}</SpecRow>
        <SpecRow term="Based in">{site.location}</SpecRow>
        <SpecRow term="Local time">
          <LocalTime timeZone={site.timezone} />
        </SpecRow>
        <SpecRow term="Status">
          <Availability />
        </SpecRow>
      </dl>
    </figure>
  );
}

function SpecRow({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 px-4 py-2.5">
      <dt className="label">{term}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}
