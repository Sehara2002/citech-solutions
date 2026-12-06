import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";

export function Cta() {
  return (
    <section className="band band-wash relative overflow-hidden">
      <div className="absolute inset-0 blueprint opacity-50" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[38rem] rounded-full bg-signal/8 blur-3xl"
      />

      <div className="shell relative">
        <FadeIn className="mx-auto max-w-3xl rounded-sm border border-line bg-paper/90 backdrop-blur-md p-8 sm:p-12 md:p-14 text-center shadow-[0_24px_60px_-24px_rgba(21,80,224,0.14)]">
          <p className="annotation text-signal">Next step</p>
          <h2 className="display-lg mt-4">Have a project in mind?</h2>
          <p className="lede mt-5 mx-auto max-w-xl">
            Tell us what you need, and we&apos;ll discuss how we can help.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn btn-primary">
              Start a Project
            </Link>
            <Link href="/services" className="btn btn-ghost">
              View Services
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
