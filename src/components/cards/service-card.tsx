import Link from "next/link";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group relative flex flex-col justify-between bg-paper p-8 md:p-10 h-full transition-all duration-300 hover:-translate-y-1 hover:bg-wash/35 hover:shadow-[0_18px_40px_-15px_rgba(6,24,46,0.12)]">
      {/* Top accent bar that draws in on hover */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-signal to-pulse transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />

      <div>
        <span className="inline-flex items-center rounded-sm border border-signal/20 bg-wash px-2.5 py-1 annotation text-signal">
          {service.track}
        </span>
        <h3 className="display-md mt-5 transition-colors duration-200 group-hover:text-signal">
          {service.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-graphite">
          {service.summary}
        </p>
      </div>

      <Link
        href={`/services#${service.id}`}
        className="annotation mt-8 inline-flex items-center gap-2 text-signal transition-all duration-200 group-hover:gap-3"
      >
        <span>Explore track</span>
        <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
          &rarr;
        </span>
      </Link>
    </div>
  );
}
