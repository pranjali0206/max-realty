import { clientVideos } from "@/data/site";
import { HScroll } from "@/components/ui/HScroll";
import { Reveal } from "@/components/ui/Reveal";
import { VideoCard } from "./VideoCard";
import { ProjectsCarousel } from "./ProjectsCarousel";

export function Reels() {
  return (
    <>
      <ProjectsCarousel />

      <section className="section-y relative bg-n-50">
        <div className="container-site">
          <Reveal>
            <h3 className="t-h3">From our clients</h3>
            <p className="mt-2 text-muted">Families who bought through Max Realty, in their own words.</p>
          </Reveal>
        </div>
        <HScroll label="Client videos" className="mt-8" itemGap="gap-4 md:gap-6" controls={false}>
          {clientVideos.map((c) => (
            <div key={c.id} className="w-[54%] shrink-0 snap-start sm:w-[220px] lg:w-[276px]">
              <VideoCard title={c.name} caption={c.project} src={c.src} poster={c.poster} tone="dark" />
            </div>
          ))}
        </HScroll>
      </section>
    </>
  );
}
