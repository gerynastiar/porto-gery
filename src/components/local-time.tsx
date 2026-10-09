"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 15_000);
  return () => window.clearInterval(id);
}

function format(timeZone: string, withZone: boolean) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone,
      ...(withZone ? { timeZoneName: "short" } : {}),
    }).format(new Date());
  } catch {
    return null;
  }
}

/**
 * Live local time in the owner's timezone — useful context for anyone
 * deciding when to reach out. Renders a neutral placeholder on the server
 * (time is never part of the static shell) and fills in on the client.
 */
export function LocalTime({
  timeZone,
  withZone = true,
  className = "",
}: {
  timeZone: string;
  withZone?: boolean;
  className?: string;
}) {
  const time = useSyncExternalStore(
    subscribe,
    () => format(timeZone, withZone),
    () => null,
  );

  return (
    <time className={`tabular-nums ${className}`} aria-live="off" suppressHydrationWarning>
      {time ?? "--:--"}
    </time>
  );
}
