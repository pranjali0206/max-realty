import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Home, LayoutGrid, MapPin, Sparkles, Store, type LucideIcon } from "lucide-react";
import { statusLabels, typeLabels, type Project, type ProjectType } from "@/data/projects";
import { ProjectCard } from "@/components/project/ProjectCard";
import { Reveal, RevealItem, Stagger } from "@/components/ui/Reveal";

/**
 * "Why this project" block (after the photo hero): two-tone heading, the first about paragraph, round photo
 * thumbnails + three quick facts on the left; three stacked cards linking down the page on the right.
 */
export function ProjectIntro({ project }: { project: Project }) {
  const about =
    project.about?.find((p) => !p.startsWith("[")) ??
    `${project.name} is a ${typeLabels[project.type].toLowerCase()} project by ${project.developer} in ${project.area}, Indore.`;
  const thumbs = project.images.slice(0, 4);

  const cards: { icon: LucideIcon; title: [string, string]; text: string; href: string }[] = [
    {
      icon: MapPin,
      title: ["Explore", "the location"],
      text: `${project.area}, Indore. See the map, nearby places and the route for your site visit.`,
      href: "#location",
    },
    {
      icon: LayoutGrid,
      title: ["Check sizes", project.type === "plots" ? "and the plot layout" : "and floor plans"],
      text: `${project.sizeRange}. Pick a size to see its layout and price.`,
      href: "#plans",
    },
    project.features.length
      ? {
          icon: Sparkles,
          title: ["See what", "you get inside"],
          text: `${project.features.length} amenities listed by the developer, from ${project.features.slice(0, 2).join(" to ").toLowerCase()}.`,
          href: "#amenities",
        }
      : {
          icon: Sparkles,
          title: ["Read", "the key facts"],
          text: "Type, status, possession, developer and the RERA number, all in one place.",
          href: "#glance",
        },
  ];

  const facts = [
    { value: typeLabels[project.type], label: "Property type" },
    { value: statusLabels[project.status], label: "Status" },
    { value: "RERA", label: "Registered project" },
  ];

  return (
    <section aria-labelledby="intro-h" className="py-14 lg:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
        <Reveal className="flex flex-col">
          <h2 id="intro-h" className="text-[36px] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink md:text-[48px]">
            Built by
            <br />
            <span className="text-[#7f7f8b]">{project.developer}</span>
          </h2>
          <p className="mt-5 max-w-[460px] text-[15px] leading-[1.7] text-body md:text-[16px]">{about}</p>

          <div className="mt-10 lg:mt-auto lg:pt-16">
            <ul className="flex" aria-label="Photos">
              {thumbs.map((src, i) => (
                <li key={src} className="relative -ml-2.5 h-12 w-12 overflow-hidden rounded-full border-[3px] border-white bg-n-100 shadow-soft first:ml-0 md:h-14 md:w-14">
                  <Image src={src} alt={`${project.name}, photo ${i + 1}`} fill sizes="56px" className="object-cover" />
                </li>
              ))}
            </ul>
            <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-[13px] text-muted">{f.label}</dt>
                  <dd className="text-[17px] font-extrabold tracking-[-0.01em] text-ink md:text-[19px]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* thin vertical rule with a short dark segment, as in the reference */}
        <div className="relative hidden w-px bg-n-150 lg:block" aria-hidden="true">
          <span className="absolute left-[-1px] top-[30%] h-16 w-[3px] bg-ink" />
        </div>

        <Stagger step={0.08} className="flex flex-col gap-5">
          {cards.map(({ icon: Icon, title, text, href }) => (
            <RevealItem key={href}>
              <a
                href={href}
                className="group relative block border border-n-150 bg-white p-5 pb-7 transition-[border-color,box-shadow] duration-300 hover:border-pinkline hover:shadow-card md:p-6 md:pb-8"
              >
                <span className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-red-600 text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="text-[18px] font-bold leading-[1.3] text-ink md:text-[19px]">
                    {title[0]}
                    <br />
                    {title[1]}
                  </span>
                </span>
                <span className="mt-3 block max-w-[440px] text-[14px] leading-[1.6] text-muted">{text}</span>
                <span
                  className="absolute -bottom-4 right-5 grid h-8 w-14 place-items-center border border-n-150 bg-white text-ink transition-colors group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

const typeIcons: Record<ProjectType, LucideIcon> = { plots: MapPin, villas: Home, apartments: Building2, commercial: Store };

/** "Find your dream home": grey panel with a raised tab, type links + search button, then similar projects. */
export function SimilarPanel({ similar }: { similar: Project[] }) {
  return (
    <section aria-labelledby="similar-h" className="pb-16 pt-12 lg:pb-24">
      <div className="container-site">
        <div className="relative bg-[#efeeea] px-5 pb-12 pt-12 md:px-10 md:pt-14 lg:px-14">
          {/* raised tab on the top edge */}
          <span className="absolute -top-7 left-1/2 h-7 w-[46%] -translate-x-1/2 bg-[#efeeea] [clip-path:polygon(7%_0,93%_0,100%_100%,0_100%)]" aria-hidden="true" />
          <h2 id="similar-h" className="text-center text-[32px] font-extrabold leading-[1.1] tracking-[-0.025em] text-ink md:text-[44px]">
            Find your <span className="text-[#7f7f8b]">dream home</span>
          </h2>
          <p className="mt-3 text-center text-[15px] text-muted">Projects of the same type, or in the same corridor.</p>

          <nav aria-label="Browse by type" className="mx-auto mt-8 flex max-w-[860px] flex-wrap justify-center gap-3">
            {(Object.keys(typeLabels) as ProjectType[]).map((t) => {
              const Icon = typeIcons[t];
              return (
                <Link
                  key={t}
                  href={`/projects?type=${t}`}
                  className="inline-flex min-h-11 items-center gap-2 bg-white px-5 text-[14px] font-semibold text-ink shadow-[0_2px_8px_rgba(22,22,29,0.06)] transition-colors hover:text-red-700"
                >
                  <Icon className="h-4 w-4 text-n-600" strokeWidth={1.8} aria-hidden="true" />
                  {typeLabels[t]}
                </Link>
              );
            })}
            <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 bg-ink px-6 text-[14px] font-semibold text-white transition-colors hover:bg-red-600">
              All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>

          {similar.length > 0 && (
            <Stagger className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
              {similar.map((p) => (
                <RevealItem key={p.slug} className="w-[85%] shrink-0 snap-start md:w-auto">
                  <ProjectCard project={p} compact />
                </RevealItem>
              ))}
            </Stagger>
          )}
        </div>
      </div>
    </section>
  );
}
