import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group inline-flex items-center gap-2.5 whitespace-nowrap text-sm font-medium transition-[background-color,color,border-color] duration-300";

const variants: Record<Variant, string> = {
  primary:
    "h-11 bg-ink px-5 text-paper hover:bg-accent hover:text-white focus-visible:bg-accent focus-visible:text-white",
  secondary:
    "h-11 border border-rule-strong px-5 text-ink hover:border-ink",
  ghost: "h-11 px-1 text-ink hover:text-accent-ink",
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  /** Icon shown after the label; defaults to ↗ for external links. */
  icon?: React.ReactNode;
  external?: boolean;
  download?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  external,
  download,
  className = "",
}: ButtonLinkProps) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const trailing =
    icon ?? (isExternal ? <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden /> : null);

  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
    >
      <span>{children}</span>
      {trailing ? (
        <span className="transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5 group-hover:-translate-y-px">
          {trailing}
        </span>
      ) : null}
      {isExternal ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  );
}
