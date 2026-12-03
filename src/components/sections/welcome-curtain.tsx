"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

/**
 * Full-screen scroll-split curtain intro.
 * At scroll = 0, "WELCOME TO CITECH SOFTWARE SOLUTIONS" covers the entire
 * viewport seamlessly. As the user scrolls, the left and right panels
 * part horizontally to reveal the full Hero cleanly below the navbar.
 */
export function WelcomeCurtain({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [opened, setOpened] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smooth, "change", (latest) => {
    setOpened(latest > 0.22);
  });

  // Container is 210vh; sticky stays pinned until ~0.52.
  // Finish opening by 0.22 so the entire Hero is 100% visible at the top.
  const leftX = useTransform(smooth, [0.02, 0.22], ["0%", "-105%"]);
  const rightX = useTransform(smooth, [0.02, 0.22], ["0%", "105%"]);
  const textOpacity = useTransform(smooth, [0, 0.1], [1, 0]);
  const textScale = useTransform(smooth, [0, 0.1], [1, 0.96]);
  const contentScale = useTransform(smooth, [0.03, 0.22], [0.97, 1]);
  const contentOpacity = useTransform(smooth, [0.03, 0.2], [0.45, 1]);

  const handleSkip = () => {
    if (!containerRef.current) return;
    const target = containerRef.current.offsetHeight * 0.24;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  if (reduce) {
    return <>{children}</>;
  }

  return (
    <div ref={containerRef} className="relative h-[210vh]">
      {/* Fixed full-screen seamless split curtain */}
      <div
        aria-hidden={opened}
        className={`fixed inset-0 z-[55] flex overflow-hidden ${
          opened ? "pointer-events-none" : ""
        }`}
      >
        {/* Left Curtain Panel (no center seam) */}
        <motion.div
          style={{ x: leftX }}
          className="relative h-full w-1/2 bg-paper overflow-hidden"
        >
          <div className="absolute inset-0 blueprint opacity-65" />
        </motion.div>

        {/* Right Curtain Panel (no center seam) */}
        <motion.div
          style={{ x: rightX }}
          className="relative h-full w-1/2 bg-paper overflow-hidden"
        >
          <div className="absolute inset-0 blueprint opacity-65" />
        </motion.div>

        {/* Centered Welcome Typography */}
        <motion.div
          style={{ opacity: textOpacity, scale: textScale }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-signal/60" />
            <span className="annotation text-signal tracking-[0.26em]">
              Welcome to
            </span>
            <span className="h-px w-8 bg-signal/60" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink max-w-5xl leading-[1.04]">
            CITECH SOFTWARE SOLUTIONS
          </h2>

          <p className="mt-5 max-w-md text-sm sm:text-base text-graphite">
            Software and applied AI systems, drawn before they&apos;re built.
          </p>

          <button
            type="button"
            onClick={handleSkip}
            className="pointer-events-auto mt-10 inline-flex items-center gap-2.5 rounded-full border border-line bg-paper/90 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink shadow-[0_8px_24px_-10px_rgba(6,24,46,0.12)] transition-all hover:border-signal hover:text-signal cursor-pointer"
          >
            <span>Scroll to open</span>
            <span aria-hidden className="animate-bounce">
              &darr;
            </span>
          </button>
        </motion.div>
      </div>

      {/* Sticky Hero stage offset below the navbar so nothing clips under it */}
      <div className="sticky top-16 md:top-20">
        <motion.div style={{ scale: contentScale, opacity: contentOpacity }}>
          {children}
        </motion.div>
      </div>
    </div>
  );
}
