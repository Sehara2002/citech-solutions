import Link from "next/link";
import type { CaseStudy } from "@/lib/content/types";

/** The compact form used on the home page. */
export function CaseStudyLine({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className="group block border-b border-line px-4 -mx-4 py-8 md:py-10 rounded-sm transition-all duration-300 hover:bg-paper hover:shadow-[0_12px_30px_-12px_rgba(6,24,46,0.08)]"
    >
      <div className="grid gap-4 md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-10">
        <p className="annotation md:w-24 text-signal">{study.year}</p>
        <div>
          <h3 className="display-md transition-colors duration-200 group-hover:text-signal">
            {study.title}
          </h3>
          <p className="mt-2 max-w-xl text-sm text-graphite">{study.summary}</p>
          {study.stack?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {study.stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-line bg-wash/70 px-2 py-0.5 font-mono text-[11px] text-graphite"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 md:justify-end">
          <p className="annotation">{study.discipline}</p>
          <span
            aria-hidden
            className="text-signal opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
          >
            &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
