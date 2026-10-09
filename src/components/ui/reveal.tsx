"use client";

import { motion } from "motion/react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  /** Vertical offset in px before reveal. */
  y?: number;
  as?: "div" | "li" | "article" | "section";
};

/**
 * Fades + lifts content into place the first time it enters the viewport.
 * Deliberately subtle: one short movement, never repeated.
 */
export function Reveal({ children, className, delay = 0, y = 18, as = "div" }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </Component>
  );
}
