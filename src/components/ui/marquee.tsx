const CAPABILITIES = [
  "Next.js & TypeScript",
  "Applied AI Systems",
  "Evaluation Harnesses",
  "Postgres & Data Pipelines",
  "Workflow Automation",
  "Cloud & CI/CD",
  "Architecture Reviews",
  "Zero Lock-In Handover",
];

/**
 * Infinite horizontal capability strip with edge-fade mask.
 * Pauses on hover; reduced-motion stops the track cleanly.
 */
export function Marquee() {
  const items = [...CAPABILITIES, ...CAPABILITIES];

  return (
    <div
      className="border-y border-line bg-wash/60 py-4 overflow-hidden select-none"
      aria-label="Core capabilities"
    >
      <div className="marquee-mask flex w-full overflow-hidden">
        <div className="animate-marquee flex w-max shrink-0 items-center gap-10 pr-10">
          {items.map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center gap-10 shrink-0">
              <span className="annotation whitespace-nowrap text-ink/75">
                {item}
              </span>
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-signal/60 shrink-0"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
