import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { HeroParallax } from "@/components/motion/hero-parallax";
import { HexagonGlobe } from "@/components/sections/hexagon-globe";
import { CursorGlow } from "@/components/ui/cursor-glow";
import { SITE } from "@/config/site";

const STEPS = [
  ["01", "Understand the work"],
  ["02", "Design around people"],
  ["03", "Build to grow"],
];

export function Hero() {
  return (
    <section className="home-hero relative overflow-hidden">
      <CursorGlow />
      <div className="shell relative home-hero-inner">
        <div className="home-hero-copy">
          <FadeIn delay={0.05}>
            <p className="hero-kicker">
              <span className="hero-kicker-dot" aria-hidden />
              Digital products, thoughtfully built
            </p>
            <h1 className="home-hero-title">
              A better way to work,
              <span> built in software.</span>
            </h1>
            <p className="home-hero-lede">
              {SITE.name} turns complex business needs into clear, reliable
              software - from custom platforms to practical AI and automation.
            </p>
            <div className="home-hero-actions">
              <Link href="/contact" className="btn btn-primary">
                Let&apos;s talk <span aria-hidden>&rarr;</span>
              </Link>
              <Link href="/portfolio" className="btn btn-ghost">
                Explore our work
              </Link>
            </div>
            <div className="hero-trust-note">
              <span className="hero-trust-mark" aria-hidden>+</span>
              Built with your team, not around it.
            </div>
          </FadeIn>
        </div>

        <HeroParallax className="home-hero-art">
          <FadeIn delay={0.2} y={18}>
            <HexagonGlobe />
          </FadeIn>
        </HeroParallax>

        <FadeIn delay={0.35} className="home-hero-steps">
          {STEPS.map(([number, label]) => (
            <div className="hero-step" key={number}>
              <span>{number}</span>
              <p>{label}</p>
            </div>
          ))}
          <p className="hero-location">{SITE.location} <span aria-hidden>↗</span></p>
        </FadeIn>
      </div>
    </section>
  );
}
