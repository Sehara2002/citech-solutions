"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO, VIEWPORT } from "@/config/motion";

type Props = {
  children: ReactNode;
  /** Seconds. Long delays read as sluggish, not elegant. */
  delay?: number;
  /** Pixels travelled vertically. Keep under 24; more looks like the page is broken. */
  y?: number;
  /** Pixels travelled horizontally (negative = from left, positive = from right). */
  x?: number;
  className?: string;
};

/** The workhorse. Transform + opacity only, so it never triggers layout. */
export function FadeIn({ children, delay = 0, y = 16, x = 0, className }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        x: reduce ? 0 : x,
        y: reduce ? 0 : y,
        filter: reduce ? "none" : "blur(5px)",
      }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={VIEWPORT}
      transition={{ duration: 0.75, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}