import type { Phase } from "@/data/process";

export function PhaseCard({
  phase,
  tone = "paper",
}: {
  phase: Phase;
  tone?: "paper" | "ink";
}) {
  const onInk = tone === "ink";

  return (
    <div className="group relative pt-1">
      <div
        className={`h-[2px] w-10 rounded-full transition-all duration-300 group-hover:w-full ${
          onInk ? "bg-pulse" : "bg-signal"
        }`}
      />
      <p
        className="annotation mt-5"
        style={{ color: onInk ? "var(--color-pulse)" : "var(--color-signal)" }}
      >
        {phase.step}
      </p>
      <h3 className="display-md mt-3">{phase.title}</h3>
      <p
        className={`mt-3 text-sm leading-relaxed ${
          onInk ? "text-paper/75" : "text-graphite"
        }`}
      >
        {phase.detail}
      </p>
    </div>
  );
}
