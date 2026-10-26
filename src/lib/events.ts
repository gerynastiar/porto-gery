/**
 * Tiny typed event bridge between independent client islands
 * (command palette, hero terminal, stack chips) and the project explorer.
 * Keeps each section a self-contained component without a global store.
 */

export type ExplorerCommand =
  /** Reset filters, scroll to a project card and briefly highlight it. */
  | { type: "reveal"; slug: string }
  /** Reset filters, then filter by a single technology. */
  | { type: "filter"; tech: string }
  /** Scroll to the explorer and focus its search field. */
  | { type: "focus-search" };

const EXPLORER_EVENT = "portfolio:explorer";
const PALETTE_EVENT = "portfolio:palette";

export function sendExplorerCommand(command: ExplorerCommand) {
  window.dispatchEvent(new CustomEvent<ExplorerCommand>(EXPLORER_EVENT, { detail: command }));
}

export function onExplorerCommand(handler: (command: ExplorerCommand) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<ExplorerCommand>).detail);
  window.addEventListener(EXPLORER_EVENT, listener);
  return () => window.removeEventListener(EXPLORER_EVENT, listener);
}

export function openCommandPalette() {
  window.dispatchEvent(new Event(PALETTE_EVENT));
}

export function onOpenCommandPalette(handler: () => void) {
  window.addEventListener(PALETTE_EVENT, handler);
  return () => window.removeEventListener(PALETTE_EVENT, handler);
}

/** True when the keyboard event originates from a text-entry element. */
export function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}
