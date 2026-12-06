import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms governing the use of the ${SITE.name} website and services.`,
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        lede={`Terms and conditions for using the ${SITE.name} website and engaging with our team.`}
      />

      <Section>
        <article className="prose">
          <p className="annotation text-graphite">Last updated: December 2026</p>

          <h2>1. Use of this website</h2>
          <p>
            By accessing this website, you agree to use it only for lawful
            purposes and in a way that does not infringe the rights of others
            or restrict their use of the site.
          </p>

          <h2>2. Project engagements</h2>
          <p>
            Information on this website, including service descriptions and
            case studies, is for general informational purposes. All client
            software development, AI, and consulting work is governed by a
            separate written scope or service agreement signed by both parties.
          </p>

          <h2>3. Intellectual property</h2>
          <p>
            All text, graphics, code, and design elements on this website are
            the property of {SITE.legalName} unless otherwise stated. Ownership
            of deliverables created during client projects is defined in each
            project&apos;s written agreement.
          </p>

          <h2>4. Third-party links</h2>
          <p>
            This website may contain links to external sites. We are not
            responsible for the content, availability, or privacy practices of
            third-party websites.
          </p>

          <h2>5. Limitation of liability</h2>
          <p>
            While we keep information on this site accurate and up to date, the
            website is provided &ldquo;as is&rdquo; without warranties of any
            kind. To the fullest extent permitted by law, {SITE.legalName} is
            not liable for any indirect or consequential loss arising from the
            use of this site.
          </p>

          <h2>6. Privacy and contact</h2>
          <p>
            Your use of this site is also subject to our{" "}
            <Link href="/privacy">Privacy Policy</Link>. If you have questions
            about these terms, please contact us at{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or{" "}
            <Link href="/contact">send us a message</Link>.
          </p>
        </article>
      </Section>
    </>
  );
}
