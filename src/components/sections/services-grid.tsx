import { Stagger } from "@/components/motion/stagger";
import { StaggerItem } from "@/components/motion/stagger-item";
import { ServiceCard } from "@/components/cards/service-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SERVICES } from "@/data/services";

export function ServicesGrid() {
  return (
    <Section>
      <SectionHeading eyebrow="What We Do" title="Practical software built for real business needs." />

      <Stagger className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4 border border-line">
        {SERVICES.map((service) => (
          <StaggerItem key={service.id}>
            <ServiceCard service={service} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}