import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { CursorGlow } from "@/components/ui/cursor-glow";

export default function NotFound() {
  return (
    <section className="not-found-page relative overflow-hidden">
      <div className="not-found-orbit" aria-hidden />
      <CursorGlow />
      <div className="shell relative z-10 flex min-h-[72vh] items-center py-20">
        <FadeIn className="not-found-content">
          <p className="page-hero-kicker">
            <span aria-hidden />
            404 / Page not found
          </p>
          <p className="not-found-number" aria-hidden>404</p>
          <h1 className="display-xl mt-3 max-w-3xl">
            Looks like this link took a wrong turn.
          </h1>
          <p className="lede mt-6 max-w-lg">
            The page may have moved, or the address might be incomplete. Let&apos;s
            get you back to something useful.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              Back to home <span aria-hidden>&rarr;</span>
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact our team
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
