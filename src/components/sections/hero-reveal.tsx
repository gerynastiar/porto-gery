"use client";

import { motion } from "motion/react";

/**
 * Entry animation wrapper for hero content.
 * Plays once on mount — the hero is always above the fold.
 */
export function HeroReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay }}
    >
      {children}
    </motion.div>
  );
}
