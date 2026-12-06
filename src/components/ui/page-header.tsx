import type { ReactNode } from "react";
import { FadeIn } from "@/components/motion/fade-in";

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
    <section className="relative overflow-hidden bg-gradient-to-b from-paper via-paper to-wash/40">
      <div className="absolute inset-0 blueprint opacity-55" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 right-1/4 h-72 w-96 rounded-full bg-signal/5 blur-3xl"
      />

      <div className="shell relative py-14 md:py-20">
        <FadeIn>
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-signal/60" aria-hidden />
            <p className="annotation text-signal">{eyebrow}</p>
          </div>
          <h1 className="display-xl mt-6 max-w-4xl">{title}</h1>
          {lede && <p className="lede mt-8 max-w-xl">{lede}</p>}
        </FadeIn>
        {children}
      </div>
    </section>
  );
}
