import { Fragment } from "react";

/**
 * Renders a string where `*wrapped*` segments become emphasised.
 * Keeps copy editable as plain strings in the content files.
 */
export function Emphasis({ text, className }: { text: string; className: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={i} className={className}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function pad(n: number) {
  return n.toString().padStart(2, "0");
}
