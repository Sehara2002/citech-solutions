import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses, and protects information you share with us.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        lede={`How ${SITE.name} handles the information you share when visiting our website or contacting our team.`}
      />

      <Section>
        <article className="prose">
          <p className="annotation text-graphite">Last updated: December 2026</p>

          <h2>1. Information we collect</h2>
          <p>
            When you submit an inquiry through our{" "}
            <Link href="/contact">contact form</Link>, we collect the details
            you choose to provide: your name, email address, optional phone
            number, optional organization name, selected service, and project
            details.
          </p>
          <p>
            We do not run third-party advertising trackers or sell personal
            information to third parties.
          </p>

          <h2>2. How we use your information</h2>
          <p>We use the information you submit solely to:</p>
          <ul>
            <li>Respond to your project inquiry and follow up with questions.</li>
            <li>Prepare project scopes, proposals, or technical estimates.</li>
            <li>Maintain communication during active client engagements.</li>
          </ul>

          <h2>3. Cookies and sessions</h2>
          <p>
            Our public website does not require user accounts or tracking
            cookies. Essential session cookies are used strictly for
            authenticated internal content management.
          </p>

          <h2>4. Data security and retention</h2>
          <p>
            Inquiry emails are transmitted over encrypted connections (TLS) and
            retained only as long as needed to handle your request or maintain an
            ongoing business relationship.
          </p>

          <h2>5. Your rights and contact</h2>
          <p>
            You may request access to, correction of, or deletion of any
            personal details you have shared with us at any time. To make a
            request, email us at{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or write to{" "}
            {SITE.legalName}, {SITE.location}.
          </p>
        </article>
      </Section>
    </>
  );
}
