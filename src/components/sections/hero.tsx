import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { HeroParallax } from "@/components/motion/hero-parallax";
import { TextSplit } from "@/components/motion/text-split";
import { Schematic } from "@/components/schematic/schematic";
import { SITE } from "@/config/site";

/**
 * The thesis: we draw the system before we build it. So the hero IS the
 * drawing, and the headline sits under it the way a caption would.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-paper via-paper to-wash/40">
      <div className="absolute inset-0 blueprint opacity-70" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[44rem] rounded-full bg-signal/6 blur-3xl"
      />

      <div className="shell relative pt-6 pb-12 md:pt-10 md:pb-14">
        <FadeIn delay={0.05} y={8} className="mb-5 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-signal/50" aria-hidden />
          <p className="annotation text-signal">
            {SITE.tagline}
          </p>
          <span className="h-px w-8 bg-signal/50" aria-hidden />
        </FadeIn>

        <HeroParallax className="mx-auto max-w-3xl">
          <Schematic />
        </HeroParallax>

        <div className="mt-8 md:mt-10 grid gap-6 md:grid-cols-[1.35fr_1fr] md:items-end">
          <h1 className="display-xl !text-[clamp(2.1rem,4.4vw,3.75rem)]">
            <TextSplit text="Custom software, web and mobile apps" delay={0.6} />
            <br />
            <TextSplit text="built around your business." delay={0.75} />
          </h1>

          <FadeIn delay={1.0}>
            <p className="lede !text-base md:!text-lg">
              CITECH Software Solutions designs and develops practical software
              that simplifies daily work and supports growth.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Start a Project
              </Link>
              <Link href="/portfolio" className="btn btn-ghost">
                Our Work
              </Link>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={1.15}>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4">
            {[
              ["Understand", "Goals, workflows & requirements"],
              ["Plan & Design", "Agreed scope & clean architecture"],
              ["Build & Test", "Developed & verified thoroughly"],
              ["Launch & Support", "Smooth go-live & ongoing care"],
            ].map(([stat, label]) => (
              <div key={stat}>
                <dt className="font-display text-lg font-bold tracking-tight text-ink">
                  {stat}
                </dt>
                <dd className="mt-1 text-xs text-graphite">{label}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </section>
  );
}