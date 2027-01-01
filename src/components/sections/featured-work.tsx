import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { FeaturedProjectCard } from "@/components/cards/featured-project-card";
import { Section } from "@/components/ui/section";
import { getFeaturedCaseStudies } from "@/lib/content/case-studies";

export async function FeaturedWork() {
  const studies = await getFeaturedCaseStudies(3);
  if (studies.length === 0) return null;

  return (
    <Section tone="wash">
      <FadeIn>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="annotation text-signal">Our Work</p>
            <h2 className="display-lg mt-3">Selected projects.</h2>
          </div>
          <Link href="/portfolio" className="btn btn-ghost !py-2.5 !px-4 shrink-0">
            All work &rarr;
          </Link>
        </div>
      </FadeIn>

      <div className="selected-projects-carousel mt-12" role="region" aria-label="Selected project cards">
        <div className="selected-projects-viewport">
          <div className="selected-projects-track">
            {[false, true].map((decorative) => (
              <div
                className="selected-projects-group"
                key={decorative ? "duplicate" : "projects"}
                aria-hidden={decorative || undefined}
              >
                {studies.map((study, i) => (
                  <FeaturedProjectCard
                    key={study.slug}
                    study={study}
                    index={i}
                    decorative={decorative}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
