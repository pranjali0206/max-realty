import { hasType, projects, typeLabels, type ProjectType } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HScroll } from "@/components/ui/HScroll";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/project/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { devanagariSerif, playfair } from "@/components/home/hero/fonts";
import { typeQuotes } from "@/content/home";
import { cn } from "@/lib/cn";

const order = Object.keys(typeLabels) as ProjectType[];

export function ProjectsByType() {
  return (
    <section className={cn("relative pb-8 pt-16 lg:pb-10 lg:pt-[120px]", playfair.variable, devanagariSerif.variable)}>
      <div className="container-site">
        <SectionHeader
          eyebrow="Projects"
          title="Projects we trust. {accent}"
          accent="Plots we stand behind."
          intro="Every project is RERA-registered, visited by our team and backed by an established developer."
        />
      </div>

      <div className="mt-12 flex flex-col gap-16">
        {order.map((type) => {
          const list = projects.filter((p) => hasType(p, type));
          if (!list.length) return null;
          return (
            <div key={type} id={`type-${type}`} className="scroll-mt-24">
              <div className="container-site flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                <Reveal>
                  {/* Big type name + a short line for it (same style as the hero quote); no project count */}
                  <h3 className="font-[family-name:var(--font-playfair)] text-[44px] font-semibold leading-none tracking-[-0.015em] text-ink md:text-[64px]">
                    {typeLabels[type]}
                  </h3>
                  <div className="mt-4 flex gap-3">
                    <span className="-mt-1 font-[family-name:var(--font-playfair)] text-[40px] leading-[0.8] text-coral" aria-hidden="true">
                      “
                    </span>
                    <div>
                      <p lang="hi" className="font-[family-name:var(--font-deva-serif)] text-[20px] font-semibold leading-[1.4] text-red-700 md:text-[22px]">
                        {typeQuotes[type].hindi}
                      </p>
                      <p className="mt-1 text-[14px] text-muted">{typeQuotes[type].english}</p>
                    </div>
                  </div>
                </Reveal>
                <Reveal delay={0.1} className="shrink-0">
                  <a href={`/projects?type=${type}`} className="text-[15px] font-semibold text-red-600 transition-colors hover:text-red-700">
                    View all →
                  </a>
                </Reveal>
              </div>

              <div className="mt-6">
                <HScroll label={`${typeLabels[type]} projects`}>
                  {list.map((p) => (
                    <div key={p.slug} className="w-[86%] shrink-0 snap-start sm:w-[360px] lg:w-[384px]">
                      <ProjectCard project={p} compact />
                    </div>
                  ))}
                  <div className="flex w-[70%] shrink-0 snap-start sm:w-[280px]">
                    <a
                      href={`/projects?type=${type}`}
                      className="group flex w-full flex-col justify-between border-[1.5px] border-dashed border-pinkline bg-red-50 p-6 transition-colors hover:border-red-500"
                    >
                      <span className="t-eyebrow text-red-700">See more</span>
                      <span className="text-[22px] font-extrabold leading-tight tracking-[-0.02em]">
                        All {typeLabels[type].toLowerCase()} in Indore
                        <span className="mt-4 block text-red-500 transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </span>
                    </a>
                  </div>
                </HScroll>
              </div>
            </div>
          );
        })}
      </div>

      <div className="container-site -mt-8 flex">
        <Button href="/projects" variant="secondary">
          View all projects
        </Button>
      </div>
    </section>
  );
}
