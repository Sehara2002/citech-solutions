import Link from "next/link";
import type { CaseStudy } from "@/lib/content/types";

/** Architectural card used in the Home page FeaturedWork grid. */
export function CaseStudyLine({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className="group relative flex h-full flex-col justify-between rounded-sm border border-line bg-paper p-7 md:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-signal/45 hover:shadow-[0_20px_44px_-18px_rgba(21,80,224,0.16)]"
    >
      {/* Top accent bar that draws in on hover */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-signal to-pulse transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />

      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-sm border border-signal/20 bg-wash px-2.5 py-1 annotation text-signal">
            {study.discipline}
          </span>
          <span className="annotation text-graphite">{study.year}</span>
        </div>

        <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mt-5 transition-colors duration-200 group-hover:text-signal">
          {study.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-graphite">
          {study.summary}
        </p>

        {study.outcome && (
          <div className="mt-5 border-l-2 border-signal bg-wash/55 px-3.5 py-2.5 text-xs leading-relaxed text-ink">
            {study.outcome}
          </div>
        )}
      </div>

      <div className="mt-6 border-t border-line/80 pt-5">
        {study.stack?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {study.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-sm border border-line bg-wash/60 px-2 py-0.5 font-mono text-[11px] text-graphite"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 annotation text-signal transition-all duration-200 group-hover:gap-3">
          <span>View case study</span>
          <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
            &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
