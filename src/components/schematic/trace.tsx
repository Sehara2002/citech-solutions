"use client";

import { motion } from "motion/react";
import { DURATION, EASE_OUT_EXPO } from "@/config/motion";

/** A single line that draws itself. */
export function Trace({
  d,
  stroke,
  delay,
  reduce,
  strokeWidth = 1.5,
  opacity = 1,
}: {
  d: string;
  stroke: string;
  delay: number;
  reduce: boolean | null;
  strokeWidth?: number;
  opacity?: number;
}) {
  return (
    <motion.path
      d={d}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      initial={{ pathLength: reduce ? 1 : 0, opacity }}
      animate={{ pathLength: 1, opacity }}
      transition={{
        pathLength: { duration: DURATION.draw, delay, ease: EASE_OUT_EXPO },
        opacity: { duration: 0.25 },
      }}
    />
  );
}