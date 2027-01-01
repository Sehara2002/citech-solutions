"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import type { Belief } from "@/data/beliefs";
import { EASE_OUT_EXPO } from "@/config/motion";

/**
 * Alternating left/right architectural timeline.
 * A center signal rail draws downward on scroll; each node and card
 * reveals smoothly once the line reaches it.
 */
export function BeliefsTimeline({ beliefs }: { beliefs: Belief[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 65%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(smooth, "change", (latest) => {
    setProgress(latest);
  });

  return (
    <div ref={ref} className="relative mt-14 py-4">
      {/* Static base rail: left-aligned on mobile, centered on md+ */}
      <div
        aria-hidden
        className="absolute top-0 bottom-0 left-3 md:left-1/2 md:-translate-x-1/2 w-px bg-line"
      />

      {/* Scroll-drawn active signal rail */}
      {!reduce && (
        <motion.div
          aria-hidden
          style={{ scaleY: smooth }}
          className="absolute top-0 bottom-0 left-3 md:left-1/2 md:-translate-x-1/2 w-px origin-top bg-gradient-to-b from-signal via-pulse to-signal"
        />
      )}

      <div className="space-y-10 md:space-y-14">
        {beliefs.map((belief, i) => {
          const isLeft = i % 2 === 0;
          // Threshold along the rail where the line reaches this node
          const threshold = beliefs.length > 1 ? i / beliefs.length + 0.06 : 0.05;
          const isReached = reduce || progress >= threshold;

          return (
            <div
              key={belief.claim}
              className="relative grid grid-cols-1 md:grid-cols-2 items-center"
            >
              {/* Node marker on the rail */}
              <motion.span
                aria-hidden
                animate={{
                  scale: isReached ? 1 : 0.65,
                  borderColor: isReached ? "var(--color-signal)" : "var(--color-line)",
                }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                className="absolute left-3 md:left-1/2 -translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-paper"
              >
                <motion.span
                  animate={{
                    scale: isReached ? 1 : 0,
                    backgroundColor: isReached
                      ? "var(--color-signal)"
                      : "var(--color-line)",
                  }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  className="h-1.5 w-1.5 rounded-full"
                />
              </motion.span>

              {/* Horizontal connector tick from rail to card on md+ */}
              <motion.span
                aria-hidden
                animate={{ scaleX: isReached ? 1 : 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-px w-8 bg-signal/40 ${
                  isLeft
                    ? "right-1/2 mr-2 origin-right"
                    : "left-1/2 ml-2 origin-left"
                }`}
              />

              {/* Card slot: alternates left (col 1) and right (col 2) on md+ */}
              <div
                className={`pl-10 md:pl-0 ${
                  isLeft
                    ? "md:col-start-1 md:pr-12"
                    : "md:col-start-2 md:pl-12"
                }`}
              >
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isReached ? 1 : 0,
                    x: reduce ? 0 : isReached ? 0 : isLeft ? -18 : 18,
                  }}
                  transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                >
                  {/* Separate inner card for hover styling so CSS never fights Motion transform */}
                  <div className="group rounded-2xl bg-paper p-6 md:p-8 shadow-[0_10px_30px_-20px_rgba(16,36,61,0.16)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-18px_rgba(21,80,224,0.16)]">
                    <span className="annotation text-signal">0{i + 1}</span>
                    <h2 className="display-md mt-2 transition-colors duration-200 group-hover:text-signal">
                      {belief.claim}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-graphite">
                      {belief.detail}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
