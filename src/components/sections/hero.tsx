import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { HeroParallax } from "@/components/motion/hero-parallax";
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
      <div className="home-hero-glow" aria-hidden />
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
            <div className="workflow-preview">
              <div className="workflow-topbar">
                <div className="workflow-brand">
                  <span className="workflow-brand-icon" aria-hidden="true">
                    <Image
                      src="/logo2.png"
                      alt=""
                      width={1083}
                      height={300}
                      className="h-full w-full object-cover object-left"
                    />
                  </span>
                  <span>CITECH <i>/</i> SYSTEMS</span>
                </div>
                <span className="workflow-status">
                  <span aria-hidden /> Thoughtful by design
                </span>
              </div>

              <div className="workflow-content">
                <div className="workflow-heading">
                  <div>
                    <p className="workflow-eyebrow">A connected business</p>
                    <h2>Work, in sync.</h2>
                  </div>
                  <span className="workflow-menu" aria-hidden>•••</span>
                </div>

                <div className="workflow-map">
                  <div className="workflow-rail" aria-hidden>
                    <span />
                    <span />
                  </div>
                  <div className="workflow-node workflow-node-request">
                    <span className="workflow-node-icon" aria-hidden>↗</span>
                    <div>
                      <span className="workflow-node-label">01 / INTAKE</span>
                      <strong>Customer request</strong>
                      <small>Captured in one place</small>
                    </div>
                    <span className="workflow-node-check" aria-hidden>✓</span>
                  </div>
                  <div className="workflow-node workflow-node-process">
                    <span className="workflow-node-icon" aria-hidden>⌘</span>
                    <div>
                      <span className="workflow-node-label">02 / PROCESS</span>
                      <strong>Smart workflow</strong>
                      <small>People + automation</small>
                    </div>
                    <span className="workflow-node-check" aria-hidden>✓</span>
                  </div>
                  <div className="workflow-node workflow-node-team">
                    <span className="workflow-node-icon" aria-hidden>↗</span>
                    <div>
                      <span className="workflow-node-label">03 / OUTCOME</span>
                      <strong>Your team, in flow</strong>
                      <small>More room for good work</small>
                    </div>
                    <span className="workflow-node-check" aria-hidden>✓</span>
                  </div>
                </div>

                <div className="workflow-footer">
                  <span>DESIGNED FOR REAL OPERATIONS</span>
                  <div>
                    <span>Software</span>
                    <span>AI</span>
                    <span>Automation</span>
                  </div>
                </div>
              </div>
            </div>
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
