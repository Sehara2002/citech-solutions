import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { FeaturedProjectCarousel } from "@/components/sections/featured-project-carousel";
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

      <FeaturedProjectCarousel
        projects={studies.map(({ slug, title, client, summary, discipline, year }) => ({
          slug,
          title,
          client,
          summary,
          discipline,
          year,
        }))}
      />
    </Section>
  );
}
