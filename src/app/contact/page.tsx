import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { FadeIn } from "@/components/motion/fade-in";
import { Section } from "@/components/ui/section";
import { CursorGlow } from "@/components/ui/cursor-glow";
import { SITE, SOCIALS } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Let's talk about your project. ${SITE.name} replies within one working day.`,
};

const DIRECT: Array<{ label: string; value: string; href?: string }> = [
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  {
    label: "Phone",
    value: SITE.phone,
    href: `tel:${SITE.phone.replace(/\s/g, "")}`,
  },
  { label: "Address", value: SITE.location },
  {
    label: "LinkedIn",
    value: "linkedin.com/company/citech-software-solutions",
    href: SOCIALS.linkedin,
  },
];

export default function ContactPage() {
  return (
    <Section flush className="contact-page">
      <div className="contact-intro-wrap">
        <CursorGlow />
        <FadeIn className="contact-intro">
          <p className="page-hero-kicker">
            <span aria-hidden />
            Contact
          </p>
          <h1 className="display-xl mt-6 max-w-3xl">
            Let&apos;s make your next idea work.
          </h1>
          <p className="lede mt-6 max-w-2xl">
            Tell us what you&apos;re looking to build. We&apos;ll get back to you
            within one working day.
          </p>
        </FadeIn>
      </div>

      <div className="contact-layout">
        <FadeIn delay={0.1} x={-24} y={0} className="contact-copy">
          <p className="annotation text-signal">A real conversation, no pressure</p>
          <p className="lede">
            Share a little about the challenge, the people it affects, and what
            a better outcome could look like.
          </p>

          <dl className="mt-8 border-t border-line">
            {DIRECT.map((item) => (
              <div
                key={item.label}
                className="flex justify-between gap-4 border-b border-line py-4"
              >
                <dt className="annotation shrink-0">{item.label}</dt>
                <dd className="min-w-0 text-right text-sm [overflow-wrap:anywhere]">
                  {item.href ? (
                    <a href={item.href} className="link">{item.value}</a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        <FadeIn delay={0.2} x={24} y={0} className="contact-form-panel">
          <div className="mb-7">
            <p className="annotation text-signal">Start a project</p>
            <h2 className="display-md mt-2">What can we help you solve?</h2>
          </div>
          <ContactForm />
        </FadeIn>
      </div>
    </Section>
  );
}