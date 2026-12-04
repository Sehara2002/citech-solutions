import { Hero } from "@/components/sections/hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { FeaturedWork } from "@/components/sections/featured-work";
import { ProcessGrid } from "@/components/sections/process-grid";
import { ScopeSelector } from "@/components/sections/scope-selector";
import { Cta } from "@/components/sections/cta";
import { Marquee } from "@/components/ui/marquee";
import { WelcomeCurtain } from "@/components/sections/welcome-curtain";

export const dynamic = "force-dynamic";

/** Pages compose sections. No layout logic lives here. */
export default function HomePage() {
  return (
    <>
      <WelcomeCurtain>
        <Hero />
      </WelcomeCurtain>
      <Marquee />
      <ServicesGrid />
      <FeaturedWork />
      <ScopeSelector />
      <ProcessGrid eyebrow="How it goes" title="Four steps, in order, every time." tone="paper" />
      <Cta />
    </>
  );
}
