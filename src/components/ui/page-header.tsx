import type { ReactNode } from "react";
import { FadeIn } from "@/components/motion/fade-in";
import { CursorGlow } from "./cursor-glow";

export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero relative overflow-hidden">
      <div className="page-hero-orb" aria-hidden />
      <CursorGlow />
      <div className="shell relative z-10 page-hero-shell">
        <FadeIn className="page-hero-main">
          <p className="page-hero-kicker">
            <span aria-hidden />
            {eyebrow}
          </p>
          <h1 className="display-xl page-hero-title">{title}</h1>
          {lede && <p className="lede page-hero-lede">{lede}</p>}
        </FadeIn>
        {children && <div className="page-hero-children">{children}</div>}
      </div>
    </section>
  );
}
