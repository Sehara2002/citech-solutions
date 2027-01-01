import Link from "next/link";
import type { CaseStudy } from "@/lib/content/types";

/** Editorial row used in the Home page FeaturedWork list. */
export function CaseStudyLine({
  study,
  index,
}: {
  study: CaseStudy;
  index?: number;
}) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className="group grid gap-5 border-b border-line py-8 px-4 -mx-4 rounded-2xl transition-colors duration-300 hover:bg-paper md:grid-cols-[1.15fr_1.45fr_auto] md:items-center md:gap-10"
    >
      <div>
        <div className="flex items-center gap-3">
          {typeof index === "number" && (
            <span className="annotation text-graphite/60">0{index + 1}</span>
          )}
          <span className="rounded-full bg-paper px-3 py-1 annotation text-signal">
            {study.discipline}
          </span>
          <span className="annotation text-graphite">{study.year}</span>
        </div>

        <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mt-3 transition-colors duration-200 group-hover:text-signal">
          {study.title}
        </h3>
      </div>

      <div>
        <p className="text-sm leading-relaxed text-graphite">
          {study.summary}
        </p>

        {study.outcome && (
          <p className="mt-2.5 border-l-2 border-signal pl-3 text-xs font-medium leading-relaxed text-ink">
            {study.outcome}
          </p>
        )}

        {study.stack?.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {study.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-paper/90 px-2.5 py-0.5 font-mono text-[11px] text-graphite"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 annotation text-signal transition-all duration-200 group-hover:gap-3 md:justify-end">
        <span>View case study</span>
        <span
          aria-hidden
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        >
          &rarr;
        </span>
      </div>
    </Link>
  );
}
