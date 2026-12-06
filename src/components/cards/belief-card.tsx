import type { Belief } from "@/data/beliefs";

export function BeliefCard({ belief }: { belief: Belief }) {
  return (
    <div className="group relative bg-paper p-8 md:p-10 h-full transition-all duration-300 hover:bg-wash/35">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />
      <h2 className="display-md transition-colors duration-200 group-hover:text-signal">
        {belief.claim}
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-graphite">
        {belief.detail}
      </p>
    </div>
  );
}
