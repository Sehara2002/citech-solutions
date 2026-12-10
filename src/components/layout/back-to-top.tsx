"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useScrolled } from "./use-scrolled";

export function BackToTop() {
  const visible = useScrolled(400);
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="back-to-top-position"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <button
            type="button"
            className={`back-to-top${reduceMotion ? " is-static" : ""}`}
            aria-label="Back to top"
            title="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 14 6-6 6 6" />
            </svg>
            <span className="back-to-top-tooltip" aria-hidden="true">
              Go back to top
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
