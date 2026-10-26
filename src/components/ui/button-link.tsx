import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-200 active:translate-y-px";

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-sm",
  sm: "h-8 px-3 text-[13px]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-surface shadow-[0_1px_0_0_rgb(255_255_255/0.12)_inset,0_1px_2px_rgb(0_0_0/0.12)] hover:bg-fg/88",
  secondary: "border border-line-strong bg-surface text-fg hover:border-fg-3 hover:bg-muted",
  ghost: "text-fg-2 hover:bg-muted hover:text-fg",
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  /** Icon shown after the label; defaults to ↗ for external links. */
  icon?: React.ReactNode;
  /** Icon shown before the label. */
  leadingIcon?: React.ReactNode;
  external?: boolean;
  download?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  leadingIcon,
  external,
  download,
  className = "",
}: ButtonLinkProps) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const trailing =
    icon ?? (isExternal ? <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden /> : null);

  return (
    <a
      href={href}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
    >
      {leadingIcon ? <span className="-ml-0.5 opacity-80">{leadingIcon}</span> : null}
      <span>{children}</span>
      {trailing ? (
        <span className="-mr-0.5 transition-transform duration-200 ease-out-quart group-hover:translate-x-0.5">
          {trailing}
        </span>
      ) : null}
      {isExternal ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  );
}
