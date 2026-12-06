import type { Metadata } from "next";
import { Stagger } from "@/components/motion/stagger";
import { StaggerItem } from "@/components/motion/stagger-item";
import { CaseStudyRow } from "@/components/cards/case-study-row";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getCaseStudies } from "@/lib/content/case-studies";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies from software and AI projects - what the problem was, what we built, and what it did.",
};

export default async function PortfolioPage() {
  const studies = await getCaseStudies();

  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Software and AI systems built for real operations."
        lede="Selected projects - the problem we started with, the system we designed, and the measurable result."
      />

      <Section tone="wash">
        {studies.length === 0 ? (
          <EmptyState title="No case studies published yet.">
            Add an .mdx file to <code>src/content/portfolio</code> or publish
            from the CMS.
          </EmptyState>
        ) : (
          <Stagger className="grid gap-6 md:grid-cols-2">
            {studies.map((study, i) => (
              <StaggerItem key={study.slug} className="h-full">
                <CaseStudyRow study={study} index={i} />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </Section>
    </>
  );
}
