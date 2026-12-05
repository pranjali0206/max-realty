import { HeroHub } from "@/components/home/HeroHub";
import { StatsStrip } from "@/components/home/StatsStrip";
import { ProjectsByType } from "@/components/home/ProjectsByType";
import { AboutMax } from "@/components/home/AboutMax";
import { QuoteBanner } from "@/components/home/QuoteBanner";
import { Reels } from "@/components/home/Reels";
import { HowWeHelp } from "@/components/home/HowWeHelp";
import { ExploreByLocation } from "@/components/home/explore-map/ExploreByLocation";
import { Faq } from "@/components/home/Faq";
import { LetsMeet } from "@/components/home/LetsMeet";
import { CtaStrip } from "@/components/layout/CtaStrip";

export default function Home() {
  return (
    <>
      <HeroHub />
      <StatsStrip />
      <ProjectsByType />
      <AboutMax />
      <HowWeHelp />
      <QuoteBanner />
      <Reels />
      <ExploreByLocation />
      <CtaStrip />
      <Faq />
      <LetsMeet />
    </>
  );
}
