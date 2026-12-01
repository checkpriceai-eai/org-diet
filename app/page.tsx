import { Suspense } from "react";
import { ClosingCta } from "./components/closing-cta";
import { FeaturedLearning } from "./components/featured-learning";
import { HeroSlider } from "./components/hero-slider";
import { MembershipOverview } from "./components/membership-overview";
import { MissionSection } from "./components/mission-section";
import { PillarsSection } from "./components/pillars-section";
import { TokenIntroduction } from "./components/token-introduction";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      <Suspense
        fallback={<div className="h-[29rem] bg-primary-dark sm:h-[clamp(31rem,60svh,40rem)]" />}
      >
        <HeroSlider />
      </Suspense>
      <MissionSection />
      <PillarsSection />
      <FeaturedLearning />
      <MembershipOverview />
      <TokenIntroduction />
      <ClosingCta />
    </main>
  );
}
