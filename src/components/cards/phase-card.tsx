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
    <div
      className={`group relative rounded-sm border p-6 transition-all duration-300 hover:-translate-y-1 ${
        onInk
          ? "border-paper/12 bg-paper/[0.03] hover:border-pulse/50 hover:bg-paper/[0.06]"
          : "border-line bg-paper hover:border-signal/40 hover:shadow-[0_14px_32px_-12px_rgba(6,24,46,0.08)]"
      }`}
    >
      <div
        className={`h-[2px] w-10 transition-all duration-300 group-hover:w-full ${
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
