"use client";

import { MotionConfig } from "motion/react";

/**
 * Global client providers.
 * `reducedMotion="user"` makes every Motion animation honour the OS
 * "reduce motion" setting (transforms are skipped, opacity still fades).
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
