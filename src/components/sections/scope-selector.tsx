"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { EASE_OUT_EXPO } from "@/config/motion";

type TrackOption = {
  id: string;
  label: string;
  eyebrow: string;
  headline: string;
  summary: string;
  weekOne: string;
  deliverables: string[];
};

const OPTIONS: TrackOption[] = [
  {
    id: "product",
    label: "New Product",
    eyebrow: "Product Engineering",
    headline: "Web & Mobile Systems",
    summary:
      "Build typed, resilient software from brief to production with clean architecture and zero agency lock-in.",
    weekOne: "Data model, system boundaries, and clickable interface plan.",
    deliverables: [
      "End-to-end TypeScript, Next.js & Postgres architecture",
      "CI/CD pipeline and staging environment from week two",
      "Full source ownership, documentation, and team handover",
    ],
  },
  {
    id: "ai",
    label: "Applied AI",
    eyebrow: "Govern every Agent",
    headline: "AI & Workflow Systems",
    summary:
      "Wire language models into real operations - with automated evaluation harnesses built before the first demo.",
    weekOne: "Golden evaluation dataset and baseline accuracy benchmark.",
    deliverables: [
      "Automated regression suite before prompt or model tuning",
      "Retrieval, tool-calling, and deterministic fallback paths",
      "Latency, cost, and quality telemetry dashboard",
    ],
  },
  {
    id: "rescue",
    label: "Advisory & Rescue",
    eyebrow: "Technical Clarity",
    headline: "Architecture & Rescue",
    summary:
      "Unstick a stalled codebase, validate build-vs-buy decisions, or get a senior second opinion before you commit.",
    weekOne: "Deep code & infrastructure audit with prioritized risk map.",
    deliverables: [
      "Written build-vs-buy and stack recommendation",
      "Bottleneck, security, and reliability remediation plan",
      "Clear roadmap your own engineers can execute immediately",
    ],
  },
];

/** Visual 1: Layered Product Architecture Stack */
function ProductVisual() {
  return (
    <svg viewBox="0 0 360 320" className="w-full max-w-[340px] h-auto" fill="none" aria-hidden>
      {/* Top UI Layer */}
      <motion.g
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
      >
        <path d="M180 44 L296 96 L180 148 L64 96 Z" fill="#ffffff" stroke="#1550e0" strokeWidth="1.5" />
        <path d="M118 96 L180 124 L242 96" stroke="#00c2ff" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="180" cy="96" r="4" fill="#1550e0" />
      </motion.g>

      {/* Middle API / Service Layer */}
      <motion.g
        initial={{ y: 8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
      >
        <path d="M180 108 L296 160 L180 212 L64 160 Z" fill="#eff4fc" stroke="#59708e" strokeWidth="1.25" />
        <circle cx="144" cy="160" r="3" fill="#1550e0" />
        <circle cx="180" cy="160" r="3" fill="#00c2ff" />
        <circle cx="216" cy="160" r="3" fill="#1550e0" />
      </motion.g>

      {/* Bottom Data / Postgres Layer */}
      <motion.g
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT_EXPO }}
      >
        <path d="M180 172 L296 224 L180 276 L64 224 Z" fill="#ffffff" stroke="#d6e1f2" strokeWidth="1.25" />
        <line x1="180" y1="148" x2="180" y2="224" stroke="#1550e0" strokeWidth="1.25" strokeDasharray="3 3" />
      </motion.g>
    </svg>
  );
}

/** Visual 2: Choreo-style Wireframe AI Agent Network Globe */
function AiGlobeVisual() {
  return (
    <svg viewBox="0 0 360 320" className="w-full max-w-[340px] h-auto" fill="none" aria-hidden>
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "180px 160px" }}
      >
        <circle cx="180" cy="160" r="126" stroke="#d6e1f2" strokeWidth="1" />
        <ellipse cx="180" cy="160" rx="126" ry="46" transform="rotate(-18 180 160)" stroke="#d6e1f2" strokeWidth="1" />
        <ellipse cx="180" cy="160" rx="126" ry="46" transform="rotate(34 180 160)" stroke="#d6e1f2" strokeWidth="1" />
        <ellipse cx="180" cy="160" rx="52" ry="126" transform="rotate(-12 180 160)" stroke="#d6e1f2" strokeWidth="1" />
        <ellipse cx="180" cy="160" rx="88" ry="126" transform="rotate(24 180 160)" stroke="#d6e1f2" strokeWidth="1" />
        <ellipse
          cx="180"
          cy="160"
          rx="126"
          ry="60"
          transform="rotate(-38 180 160)"
          stroke="#00a6e6"
          strokeWidth="1.4"
          strokeDasharray="6 4"
        />
        <line x1="88" y1="100" x2="266" y2="214" stroke="#d6e1f2" strokeWidth="0.85" />
        <line x1="120" y1="58" x2="232" y2="262" stroke="#d6e1f2" strokeWidth="0.85" />
        <line x1="254" y1="78" x2="104" y2="238" stroke="#d6e1f2" strokeWidth="0.85" />
        {[
          [120, 58, 3.5],
          [254, 78, 3.5],
          [88, 100, 2.5],
          [266, 214, 3],
          [232, 262, 3],
          [104, 238, 2.5],
          [180, 34, 3.5],
          [302, 146, 3],
        ].map(([cx, cy, r], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={r}
            fill={idx % 2 === 0 ? "#00a6e6" : "#1550e0"}
          />
        ))}
      </motion.g>
      <circle cx="180" cy="160" r="14" fill="#00a6e6" opacity="0.14" />
      <circle cx="180" cy="160" r="4.5" fill="#1550e0" />
    </svg>
  );
}

/** Visual 3: Diagnostic Radar & Architecture Audit Rings */
function AdvisoryVisual() {
  return (
    <svg viewBox="0 0 360 320" className="w-full max-w-[340px] h-auto" fill="none" aria-hidden>
      <circle cx="180" cy="160" r="122" stroke="#d6e1f2" strokeWidth="1" />
      <circle cx="180" cy="160" r="88" stroke="#d6e1f2" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="180" cy="160" r="52" stroke="#1550e0" strokeWidth="1.25" opacity="0.45" />
      <line x1="42" y1="160" x2="318" y2="160" stroke="#d6e1f2" strokeWidth="1" />
      <line x1="180" y1="24" x2="180" y2="296" stroke="#d6e1f2" strokeWidth="1" />

      {/* Rotating diagnostic sweep */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "180px 160px" }}
      >
        <line x1="180" y1="160" x2="266" y2="74" stroke="#1550e0" strokeWidth="1.75" />
        <circle cx="266" cy="74" r="4" fill="#00c2ff" />
      </motion.g>

      {/* Audit checkpoint nodes */}
      <rect x="112" y="92" width="8" height="8" fill="#1550e0" />
      <rect x="234" y="206" width="8" height="8" fill="#06182e" />
      <circle cx="128" cy="218" r="4" fill="#00c2ff" />
      <circle cx="180" cy="160" r="5" fill="#1550e0" />
    </svg>
  );
}

const VISUALS: Record<string, React.ReactNode> = {
  product: <ProductVisual />,
  ai: <AiGlobeVisual />,
  rescue: <AdvisoryVisual />,
};

/**
 * Choreo-inspired scroll-driven split showcase.
 * On desktop, scrolling through the section automatically advances through
 * New Product -> Applied AI -> Advisory & Rescue, morphing the left-hand
 * illustration and right-hand details in sync. Pills remain clickable.
 */
export function ScopeSelector() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80px", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = latest < 0.33 ? 0 : latest < 0.67 ? 1 : 2;
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    if (!sectionRef.current || window.innerWidth < 768) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top - 80;
    const scrollable = sectionRef.current.offsetHeight - window.innerHeight + 80;
    const targetProgress = idx === 0 ? 0.1 : idx === 1 ? 0.5 : 0.88;
    window.scrollTo({
      top: sectionTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const active = OPTIONS[activeIndex] ?? OPTIONS[0];

  return (
    <section
      ref={sectionRef}
      className="band relative md:h-[250vh] !py-0"
    >
      <div className="md:sticky md:top-20 md:h-[calc(100svh-5rem)] flex flex-col justify-center py-10 md:py-6">
        <div className="shell">
          {/* Top split header bar */}
          <div className="grid gap-4 border-b border-line pb-6 md:grid-cols-2 md:items-end md:gap-12">
            <div>
              <p className="annotation text-signal">Where to start</p>
              <h2 className="display-lg mt-2">Pick the shape of your problem.</h2>
            </div>
            <p className="lede max-w-md md:justify-self-end !text-base">
              Scroll or select a track to see what our one-week scoping phase
              delivers for your project.
            </p>
          </div>

          {/* 2-column Choreo-style split with vertical hairline divider */}
          <div className="grid md:grid-cols-2">
            {/* Left: Dynamic Visual per Track */}
            <div className="flex flex-col items-center justify-center py-6 md:border-r md:border-line md:pr-10">
              <div className="relative flex h-[220px] md:h-[260px] w-full items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                    className="flex items-center justify-center w-full"
                  >
                    {VISUALS[active.id]}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Track switcher pills (also act as scroll progress indicators) */}
              <div
                role="tablist"
                aria-label="Project engagement tracks"
                className="mt-4 flex flex-wrap justify-center gap-2"
              >
                {OPTIONS.map((option, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(idx)}
                      className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-ink text-paper shadow-[0_6px_16px_-6px_rgba(6,24,46,0.35)]"
                          : "border border-line bg-paper text-graphite hover:border-signal/50 hover:text-ink"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Track Editorial Detail */}
            <div className="flex flex-col justify-center py-6 md:pl-12 lg:pl-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                >
                  <div className="flex items-center gap-3">
                    <span className="h-[2px] w-7 bg-ink" aria-hidden />
                    <span className="font-sans text-sm font-semibold text-ink">
                      {active.eyebrow}
                    </span>
                  </div>

                  <h3 className="display-md md:text-3xl mt-3">{active.headline}</h3>

                  <p className="mt-3 max-w-md text-sm md:text-base text-graphite leading-relaxed">
                    {active.summary}
                  </p>

                  <div className="mt-4 rounded-sm border border-line bg-wash/50 p-3.5 max-w-md">
                    <p className="annotation text-signal">Week 1 output</p>
                    <p className="mt-1 text-sm text-ink">{active.weekOne}</p>
                  </div>

                  <ul className="mt-4 space-y-2 max-w-md">
                    {active.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-graphite"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      href="/contact"
                      className="btn btn-primary !rounded-full !px-6"
                    >
                      <span>Scope this track</span>
                      <span aria-hidden>&rarr;</span>
                    </Link>
                    <Link href="/services" className="link annotation">
                      Full capabilities
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
