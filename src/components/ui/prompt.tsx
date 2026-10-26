import { site } from "@/content/site";

type PromptProps = {
  /** Working directory shown after the host, e.g. "~/projects". */
  path?: string;
  /** Command text after the `$`. */
  command?: string;
  /** Show a static block caret after the command. */
  caret?: boolean;
  className?: string;
};

/**
 * `guest@gery:~/projects$ cat README.md`
 * A purely visual terminal motif — hidden from assistive tech, which gets
 * the real heading that follows it instead.
 */
export function Prompt({ path = "~", command, caret = false, className = "" }: PromptProps) {
  return (
    <p
      aria-hidden
      className={`flex min-w-0 flex-wrap items-center font-mono text-[12.5px] leading-6 ${className}`}
    >
      <span className="text-signal">
        {site.prompt.user}@{site.prompt.host}
      </span>
      <span className="text-fg-3">:</span>
      <span className="text-path">{path}</span>
      <span className="mr-2 text-fg-3">$</span>
      {command ? <span className="text-fg">{command}</span> : null}
      {caret ? (
        <span className="ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-px animate-caret bg-accent" />
      ) : null}
    </p>
  );
}
