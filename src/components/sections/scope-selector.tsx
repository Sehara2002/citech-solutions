"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { EASE_OUT_EXPO } from "@/config/motion";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

type TrackOption = {
  id: string;
  label: string;
  headline: string;
  weekOne: string;
  cadence: string;
  deliverables: string[];
};

const OPTIONS: TrackOption[] = [
  {
    id: "product",
    label: "New Product",
    headline: "From brief to typed, production-ready web or mobile software.",
    weekOne: "Data model, system boundaries, and clickable interface plan.",
    cadence: "2-week shipped increments",
    deliverables: [
      "End-to-end TypeScript & Postgres architecture",
      "CI/CD pipeline and staging environment from week two",
      "Full source ownership, documentation, and team handover",
    ],
  },
  {
    id: "ai",
    label: "Applied AI",
    headline: "Language models wired into real workflows—measured from day one.",
    weekOne: "Golden evaluation dataset + baseline accuracy benchmark.",
    cadence: "Eval-gated weekly releases",
    deliverables: [
      "Automated regression suite before prompt or model tuning",
      "Retrieval, tool-calling, and deterministic fallback paths",
      "Latency, cost, and quality telemetry dashboard",
    ],
  },
  {
    id: "rescue",
    label: "Advisory & Rescue",
    headline: "Unstick a stalled codebase or validate an architecture before you commit.",
    weekOne: "Deep code & infrastructure audit with prioritized risk map.",
    cadence: "5-day fixed-scope sprint",
    deliverables: [
      "Written build-vs-buy and stack recommendation",
      "Bottleneck, security, and reliability remediation plan",
      "Clear roadmap your own engineers can execute immediately",
    ],
  },
];

/**
 * Interactive engagement hook: lets prospective clients click their scenario
 * and see concrete Week 1 deliverables before reaching the contact page.
 */
export function ScopeSelector() {
  const [activeId, setActiveId] = useState<string>(OPTIONS[0].id);
  const active = OPTIONS.find((o) => o.id === activeId) ?? OPTIONS[0];

  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-start lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Where to start"
            title="Pick the shape of your problem."
          />
          <p className="lede mt-5">
            Every engagement begins with a one-week scoping phase. Select a
            track to see what you walk away with.
          </p>

          <div
            role="tablist"
            aria-label="Project engagement tracks"
            className="mt-8 flex flex-col gap-2"
          >
            {OPTIONS.map((option) => {
              const isSelected = option.id === activeId;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(option.id)}
                  className={`group flex items-center justify-between rounded-sm border px-5 py-4 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-signal bg-wash/70 shadow-[0_8px_24px_-12px_rgba(21,80,224,0.2)]"
                      : "border-line bg-paper hover:border-signal/40 hover:bg-wash/30"
                  }`}
                >
                  <span
                    className={`font-display text-lg font-bold tracking-tight transition-colors ${
                      isSelected ? "text-signal" : "text-ink group-hover:text-signal"
                    }`}
                  >
                    {option.label}
                  </span>
                  <span
                    aria-hidden
                    className={`annotation transition-transform duration-200 ${
                      isSelected
                        ? "text-signal translate-x-0"
                        : "text-graphite/60 -translate-x-1 group-hover:translate-x-0"
                    }`}
                  >
                    &rarr;
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-sm border border-line bg-paper p-8 md:p-10 shadow-[0_20px_50px_-24px_rgba(6,24,46,0.1)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
                <span className="annotation text-signal">{active.label}</span>
                <span className="rounded-sm border border-line bg-wash px-2.5 py-1 font-mono text-[11px] text-ink">
                  {active.cadence}
                </span>
              </div>

              <h3 className="display-md mt-6">{active.headline}</h3>

              <div className="mt-6 rounded-sm border border-line/80 bg-wash/50 p-4">
                <p className="annotation text-signal">Week 1 output</p>
                <p className="mt-1.5 text-sm text-ink">{active.weekOne}</p>
              </div>

              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {active.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-graphite">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="btn btn-primary">
                  Scope this track
                </Link>
                <Link href="/services" className="link annotation">
                  Full capabilities
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
