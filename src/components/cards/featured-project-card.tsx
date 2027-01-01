import Link from "next/link";
import type { CaseStudy } from "@/lib/content/types";

export type FeaturedProject = Pick<
  CaseStudy,
  "slug" | "title" | "client" | "summary" | "discipline" | "year"
>;

export function FeaturedProjectCard({
  study,
  index,
  decorative = false,
}: {
  study: FeaturedProject;
  index: number;
  decorative?: boolean;
}) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className="featured-project-card group"
      draggable={false}
      tabIndex={decorative ? -1 : undefined}
      aria-hidden={decorative || undefined}
    >
      <div className="featured-project-card__top">
        <span className="featured-project-card__number">0{index + 1}</span>
        <span className="featured-project-card__discipline">{study.discipline}</span>
        <span className="featured-project-card__year">{study.year}</span>
      </div>

      <div className="featured-project-card__identity">
        <p className="featured-project-card__client">{study.client}</p>
        <h3 className="featured-project-card__title">{study.title}</h3>
      </div>

      <div className="featured-project-card__glass">
        <p className="featured-project-card__summary">{study.summary}</p>
        <span className="featured-project-card__link">
          View case study <span aria-hidden="true">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
