import Link from "next/link";
import { MapPinOff } from "lucide-react";
import { projects } from "@/data/projects";
import { Backdrop } from "@/components/layout/Backdrop";
import { ProjectCard } from "@/components/project/ProjectCard";
import { Reveal, RevealItem, Stagger } from "@/components/ui/Reveal";
import { NotFoundSearch } from "@/components/about/NotFoundSearch";

const popular = ["satvik-green", "madhuvan", "nrk-futurex"].map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);

const links = [
  { label: "All projects", href: "/projects" },
  { label: "How we help", href: "/services" },
  { label: "Property guide", href: "/guide" },
  { label: "Get in touch", href: "/contact" },
];

export default function NotFound() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
        <Backdrop />
        <div className="container-site flex flex-col items-center text-center">
          <Reveal>
            <span className="grid h-16 w-16 place-items-center rounded-full bg-red-50 text-red-500">
              <MapPinOff className="h-8 w-8" strokeWidth={1.8} />
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="t-eyebrow mt-8 text-muted">Error 404</p>
            <h1 className="t-h1 mt-4 max-w-[16ch]">
              This plot isn&apos;t on <span className="text-red-500">our map</span>.
            </h1>
            <p className="t-body-l mx-auto mt-4 max-w-[48ch] text-muted">The page you&apos;re looking for has moved or never existed. Search a project or area instead.</p>
            <p lang="hi" className="hindi mt-2">
              रास्ता भटक गए? हम सही जगह ले चलते हैं।
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-12 w-full">
            <NotFoundSearch />
          </Reveal>
          <nav aria-label="Helpful links" className="mt-6">
            <ul className="flex flex-wrap justify-center gap-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center rounded-full border border-pinkline bg-red-50 px-4 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <section className="pb-24 lg:pb-32">
        <div className="container-site">
          <h2 className="t-h3">Popular projects</h2>
          <Stagger className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popular.map((p) => (
              <RevealItem key={p.slug} className="h-full">
                <ProjectCard project={p} />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
