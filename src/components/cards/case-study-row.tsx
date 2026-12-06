import Link from "next/link";
import { TagList } from "@/components/ui/tag-list";
import type { CaseStudy } from "@/lib/content/types";

export function CaseStudyRow({
  study,
  index,
}: {
  study: CaseStudy;
  index?: number;
}) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className="group relative flex h-full flex-col justify-between rounded-sm border border-line bg-paper p-7 md:p-9 transition-all duration-300 hover:-translate-y-1.5 hover:border-signal/45 hover:shadow-[0_20px_44px_-18px_rgba(21,80,224,0.16)]"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-signal to-pulse transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {typeof index === "number" && (
              <span className="annotation text-graphite">
                0{index + 1}
              </span>
            )}
            <span className="rounded-sm border border-signal/20 bg-wash px-2.5 py-1 annotation text-signal">
              {study.discipline}
            </span>
          </div>
          <span className="annotation text-graphite">{study.year}</span>
        </div>

        <h2 className="display-md mt-5 transition-colors duration-200 group-hover:text-signal">
          {study.title}
        </h2>

        <p className="annotation mt-2 text-graphite">{study.client}</p>

        <p className="mt-4 text-sm leading-relaxed text-graphite">
          {study.summary}
        </p>

        {study.outcome && (
          <div className="mt-5 border-l-2 border-signal bg-wash/55 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-ink">
            {study.outcome}
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line/80 pt-5">
        <TagList items={study.stack} />
        <span
          aria-hidden
          className="annotation text-signal inline-flex items-center gap-1.5 transition-all duration-200 group-hover:gap-2.5"
        >
          <span>Case study</span>
          <span>&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
