import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { FadeIn } from "@/components/motion/fade-in";
import { Section } from "@/components/ui/section";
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
    value: "linkedin.com/company/citech",
    href: SOCIALS.linkedin,
  },
];

export default function ContactPage() {
  return (
    <Section flush>
      <FadeIn>
        <p className="annotation">Contact</p>
        <h1 className="display-xl mt-6 max-w-3xl">
          Let&apos;s talk about your project.
        </h1>
      </FadeIn>

      <div className="mt-14 grid gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20 overflow-hidden">
        <FadeIn delay={0.1} x={-24} y={0}>
          <p className="lede">
            Send us the details of what you&apos;re looking to build. We&apos;ll
            reply within one working day.
          </p>

          <dl className="mt-10 border-t border-line">
            {DIRECT.map((item) => (
              <div
                key={item.label}
                className="flex justify-between gap-4 border-b border-line py-4"
              >
                <dt className="annotation">{item.label}</dt>
                <dd className="text-sm">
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

        <FadeIn delay={0.2} x={24} y={0}>
          <ContactForm />
        </FadeIn>
      </div>
    </Section>
  );
}