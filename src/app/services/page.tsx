import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { ServiceDetail } from "@/components/sections/service-detail";
import { ProcessGrid } from "@/components/sections/process-grid";
import { PageHeader } from "@/components/ui/page-header";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software development, web and mobile development, AI and automation, and ongoing support and maintenance.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Software built for real business needs."
        lede="Custom software, web and mobile apps, AI automation, and ongoing support shaped around your workflow."
      />

      {SERVICES.map((service, i) => (
        <ServiceDetail
          key={service.id}
          service={service}
          tone={i % 2 === 1 ? "wash" : "paper"}
        />
      ))}

      <ProcessGrid
        eyebrow="Not sure what you need?"
        title="Describe the problem, and we'll help you explore the options."
        tone="ink"
      >
        <FadeIn className="mt-14">
          <Link href="/contact" className="btn btn-ghost">
            Start a Project
          </Link>
        </FadeIn>
      </ProcessGrid>
    </>
  );
}