import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { PhotoHero } from "@/components/layout/PhotoHero";
import { HeroActions } from "@/components/layout/HeroActions";
import { CantFindCard, ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export const metadata: Metadata = {
  title: "All projects",
  description: "Verified plots, villas, apartments and commercial projects across Indore's four growth corridors. Filter by type, area, status and budget.",
};

export default function ProjectsPage() {
  return (
    <>
      <PhotoHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        tag={`${projects.length} projects · RERA-registered`}
        title="Stop renting."
        accent="Start owning."
        intro="Every project here is RERA-registered and from a developer we have worked with. Filter by type, area or budget, or ask an advisor to shortlist for you."
        image={{
          src: "/images/projects-page/rent-vs-own.webp",
          alt: 'Two hands playing rock-paper-scissors: "Keep Renting" throws scissors, "Explore Homeownership" throws rock and wins.',
          fit: "contain",
          aspect: "736 / 640",
        }}
        actions={<HeroActions primary="Get a free shortlist" />}
      />
      <ProjectsExplorer />
      <CantFindCard />
      <div className="h-16 lg:h-24" />
    </>
  );
}
