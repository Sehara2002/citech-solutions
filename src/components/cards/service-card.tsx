import Link from "next/link";
import type { Service } from "@/data/services";

export function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index?: number;
}) {
  return (
    <div className="group relative flex h-full flex-col justify-between rounded-2xl p-5 -m-5 transition-colors duration-300 hover:bg-wash/55">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full bg-wash px-3 py-1 annotation text-signal">
            {service.track}
          </span>
          {typeof index === "number" && (
            <span className="annotation text-graphite/60">0{index + 1}</span>
          )}
        </div>
        <h3 className="display-md mt-5 transition-colors duration-200 group-hover:text-signal">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-graphite">
          {service.summary}
        </p>
      </div>

      <Link
        href={`/services#${service.id}`}
        className="annotation mt-7 inline-flex items-center gap-2 text-signal transition-all duration-200 group-hover:gap-3"
      >
        <span>Explore track</span>
        <span
          aria-hidden
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        >
          &rarr;
        </span>
      </Link>
    </div>
  );
}
