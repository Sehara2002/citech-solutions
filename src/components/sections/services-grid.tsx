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

      <Stagger className="mt-14 grid gap-x-10 gap-y-12 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, i) => (
          <StaggerItem key={service.id}>
            <ServiceCard service={service} index={i} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
