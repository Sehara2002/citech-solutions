"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT_EXPO } from "@/config/motion";
import { Junction } from "./junction";
import { Pulse } from "./pulse";
import { Trace } from "./trace";
import {
  JUNCTIONS,
  LANES,
  SCHEMATIC_LABEL,
  TRUNK_IN,
  TRUNK_OUT,
} from "./lanes";

const LANE_NOTES: Record<string, string> = {
  software: "Custom Software - Business systems, databases, and APIs shaped around your workflow.",
  web: "Web & Mobile - Responsive websites, web applications, dashboards, and mobile apps.",
  ai: "AI & Automation - Practical chatbots, workflow automation, and data processing.",
};

/**
 * THE SIGNATURE ELEMENT.
 *
 * A light, architectural schematic: a brief fans out into three parallel
 * lanes, they converge, the thing ships. Hovering any lane highlights its
 * signal path and reveals its engineering focus.
 */
export function Schematic() {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative overflow-hidden rounded-sm border border-line bg-paper/80 backdrop-blur-md p-4 sm:p-6 md:p-8 shadow-[0_20px_50px_-20px_rgba(21,80,224,0.12)]">
      {/* Subtle architectural corner ticks */}
      <span aria-hidden className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-signal/50" />
      <span aria-hidden className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-signal/50" />
      <span aria-hidden className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-signal/50" />
      <span aria-hidden className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-signal/50" />

      {/* Header bar */}
      <div className="relative mb-3 flex items-center justify-between border-b border-line/80 pb-3">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="h-2 w-2 rounded-full bg-signal animate-breathe"
          />
          <span className="annotation text-ink/80">
            Delivery Blueprint // Flow
          </span>
        </div>
        <span className="hidden sm:inline annotation text-signal">
          {hovered ? `Track: ${hovered}` : "Hover a lane to inspect"}
        </span>
      </div>

      <svg
        viewBox="0 0 780 280"
        className="relative w-full h-auto"
        fill="none"
        role="img"
        aria-label={SCHEMATIC_LABEL}
      >
        <Trace
          d={TRUNK_IN}
          stroke="var(--color-ink)"
          delay={0.2}
          reduce={reduce}
        />

        {LANES.map((lane, i) => {
          const isHovered = hovered === lane.id;
          const isDimmed = hovered !== null && !isHovered;
          return (
            <g
              key={lane.id}
              onMouseEnter={() => setHovered(lane.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer"
            >
              <path d={lane.d} stroke="transparent" strokeWidth={24} />
              <Trace
                d={lane.d}
                stroke={isHovered ? "var(--color-signal)" : "var(--color-line)"}
                strokeWidth={isHovered ? 2.25 : 1.5}
                opacity={isDimmed ? 0.35 : 1}
                delay={0.5 + i * 0.12}
                reduce={reduce}
              />
            </g>
          );
        })}

        <Trace
          d={TRUNK_OUT}
          stroke="var(--color-ink)"
          delay={1.1}
          reduce={reduce}
        />

        {!reduce &&
          LANES.map((lane) => <Pulse key={`pulse-${lane.id}`} lane={lane} />)}

        {JUNCTIONS.map(([cx, cy], i) => (
          <Junction
            key={`junction-${cx}`}
            cx={cx}
            cy={cy}
            delay={0.3 + i * 0.35}
            reduce={reduce}
          />
        ))}

        {/* The only filled node. This is the shipped thing. */}
        <motion.rect
          x={684}
          y={134}
          width={12}
          height={12}
          fill="var(--color-signal)"
          initial={{ scale: reduce ? 1 : 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 1.6, ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: "690px 140px" }}
        />

        <motion.g
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          fontFamily="var(--font-mono)"
          fontSize={10}
          letterSpacing="1.6"
          fill="var(--color-graphite)"
        >
          <text x={90} y={172} textAnchor="middle">
            IDEA
          </text>
          <text x={690} y={172} textAnchor="middle" fill="var(--color-signal)">
            LIVE
          </text>
          {LANES.map((lane) => {
            const isHovered = hovered === lane.id;
            return (
              <text
                key={`label-${lane.id}`}
                x={lane.labelX}
                y={lane.labelY}
                fill={isHovered ? "var(--color-signal)" : "var(--color-graphite)"}
                onMouseEnter={() => setHovered(lane.id)}
                onMouseLeave={() => setHovered(null)}
                className="cursor-pointer transition-colors duration-200"
              >
                {lane.label.toUpperCase()}
              </text>
            );
          })}
        </motion.g>
      </svg>

      {/* Interactive live inspection footer */}
      <div className="mt-2 flex items-center justify-between border-t border-line/70 pt-3 min-h-[2rem]">
        <p className="font-mono text-xs text-graphite">
          {hovered
            ? LANE_NOTES[hovered]
            : "Practical software designed around your workflow, tested, and supported after launch."}
        </p>
      </div>
    </div>
  );
}
