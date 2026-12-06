import { FadeIn } from "@/components/motion/fade-in";
import { Stagger } from "@/components/motion/stagger";
import { StaggerItem } from "@/components/motion/stagger-item";
import { Section } from "@/components/ui/section";
import type { Service } from "@/data/services";

export function ServiceDetail({
  service,
  tone,
}: {
  service: Service;
  tone: "paper" | "wash";
}) {
  return (
    <Section id={service.id} tone={tone}>
      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <FadeIn>
          <span className="inline-flex items-center rounded-sm border border-signal/20 bg-paper px-2.5 py-1 annotation text-signal">
            {service.track}
          </span>
          <h2 className="display-lg mt-5">{service.title}</h2>
        </FadeIn>

        <div>
          <FadeIn delay={0.1}>
            <p className="lede">{service.detailSummary}</p>
          </FadeIn>

          <Stagger className="mt-8 border-t border-line">
            {service.work.map((item, i) => (
              <StaggerItem key={item}>
                <div className="group flex items-baseline gap-4 border-b border-line py-4 px-2 -mx-2 rounded-sm transition-colors hover:bg-paper/80">
                  <span className="annotation text-signal/70">
                    0{i + 1}
                  </span>
                  <p className="text-sm text-ink transition-transform duration-200 group-hover:translate-x-1">
                    {item}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}
