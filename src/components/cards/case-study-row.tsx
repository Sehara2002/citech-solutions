import Link from "next/link";
import { TagList } from "@/components/ui/tag-list";
import type { CaseStudy } from "@/lib/content/types";

export function CaseStudyRow({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className="group block border-b border-line px-4 -mx-4 py-10 rounded-sm transition-all duration-300 hover:bg-wash/50 hover:shadow-[0_12px_30px_-14px_rgba(6,24,46,0.08)]"
    >
      <div className="grid gap-5 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div>
          <p className="annotation text-signal">
            {study.year} &nbsp;/&nbsp; {study.discipline}
          </p>
          <h2 className="display-lg mt-3 transition-colors duration-200 group-hover:text-signal">
            {study.title}
          </h2>
          <p className="annotation mt-3">{study.client}</p>
        </div>

        <div>
          <p className="lede">{study.summary}</p>
          <p className="mt-5 text-sm font-medium text-ink">{study.outcome}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <TagList items={study.stack} />
            <span
              aria-hidden
              className="annotation text-signal opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
            >
              Read case study &rarr;
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
