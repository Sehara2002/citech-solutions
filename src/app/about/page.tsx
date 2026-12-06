import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { Stagger } from "@/components/motion/stagger";
import { StaggerItem } from "@/components/motion/stagger-item";
import { BeliefsTimeline } from "@/components/sections/beliefs-timeline";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { BELIEFS } from "@/data/beliefs";
import { getTeam } from "@/lib/content/team";
import { SITE } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description: `${SITE.name} is a software development and applied AI team in ${SITE.location}. Technology with a practical purpose.`,
};

const STANDARDS = [
  {
    step: "01",
    title: "Direct access to builders",
    detail:
      "You work directly with the engineers designing and writing your system - no layers of account managers translating requirements.",
  },
  {
    step: "02",
    title: "Visible, steady progress",
    detail:
      "We ship in short, predictable cycles with working staging builds you can click through, test, and give feedback on every step of the way.",
  },
  {
    step: "03",
    title: "Zero lock-in at handover",
    detail:
      "Every codebase ships with clear documentation, deployment runbooks, and full repository ownership so your team is always in control.",
  },
];

export default async function AboutPage() {
  const team = await getTeam();

  return (
    <>
      <PageHeader eyebrow="About" title="Technology with a practical purpose.">
        <FadeIn delay={0.15} className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
          <p className="lede">
            {SITE.name} is a software development and applied AI team based in{" "}
            {SITE.location}. We partner with growing businesses to turn complex
            operational problems into reliable, everyday software.
          </p>
          <p className="lede">
            We start by understanding the workflow, constraints, and people
            using the system - then design and build a solution that fits
            naturally without unnecessary complexity.
          </p>
        </FadeIn>

        <FadeIn
          delay={0.2}
          className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-2"
        >
          <div className="rounded-sm border border-line bg-paper p-6 md:p-8 shadow-[0_12px_32px_-20px_rgba(6,24,46,0.08)]">
            <p className="annotation text-signal">Our Mission</p>
            <h2 className="display-md mt-3">
              To help businesses work better through reliable, easy-to-use
              software.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-graphite">
              Software should remove friction, not add it. We focus on building
              dependable tools that teams can adopt quickly, trust in daily
              operations, and scale as the business grows.
            </p>
          </div>

          <div className="rounded-sm border border-line bg-paper p-6 md:p-8 shadow-[0_12px_32px_-20px_rgba(6,24,46,0.08)]">
            <p className="annotation text-signal">Our Vision</p>
            <h2 className="display-md mt-3">
              To be a trusted technology partner for businesses in Sri Lanka and
              beyond.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-graphite">
              We aim to set a higher standard for software delivery - where clear
              communication, thoughtful engineering, and long-term accountability
              come standard on every engagement.
            </p>
          </div>
        </FadeIn>
      </PageHeader>

      <Section tone="wash">
        <FadeIn>
          <p className="annotation text-signal">Our Values</p>
          <h2 className="display-lg mt-3 max-w-2xl">
            Principles that guide every project.
          </h2>
        </FadeIn>

        <BeliefsTimeline beliefs={BELIEFS} />
      </Section>

      <Section>
        <FadeIn>
          <p className="annotation text-signal">Working together</p>
          <h2 className="display-lg mt-3 max-w-2xl">
            What partnering with CITECH looks like.
          </h2>
        </FadeIn>

        <Stagger className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
          {STANDARDS.map((item) => (
            <StaggerItem key={item.step}>
              <div className="bg-paper p-7 md:p-9 h-full">
                <span className="annotation text-signal">{item.step}</span>
                <h3 className="display-md mt-4">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite">
                  {item.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="wash">
        <FadeIn>
          <p className="annotation text-signal">Our Team</p>
        </FadeIn>

        <Stagger className="mt-10 border-t border-line">
          {team.map((person) => (
            <StaggerItem key={person.id}>
              <div className="grid gap-2 border-b border-line py-8 md:grid-cols-[1fr_1fr_1.5fr] md:gap-10">
                <h2 className="display-md">{person.name}</h2>
                <p className="annotation">{person.role}</p>
                <p className="text-sm text-graphite">{person.note}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeIn className="mt-12">
          <p className="lede max-w-xl">
            Have a project in mind or want to work with us?{" "}
            <Link href="/contact" className="link">
              Start a conversation
            </Link>
            .
          </p>
        </FadeIn>
      </Section>
    </>
  );
}
