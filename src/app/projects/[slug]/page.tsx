import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects, similarProjects, statusLabels, typeLabels } from "@/data/projects";
import { priceLabel, priceText } from "@/lib/format";
import { PhotoHero } from "@/components/layout/PhotoHero";
import { HeroActions } from "@/components/layout/HeroActions";
import { CtaStrip } from "@/components/layout/CtaStrip";
import { F, LeadForm } from "@/components/forms/LeadForm";
import { Gallery } from "@/components/project-detail/Gallery";
import { EnquiryCard } from "@/components/project-detail/EnquiryCard";
import { FloorPlans } from "@/components/project-detail/FloorPlans";
import { ProjectIntro, SimilarPanel } from "@/components/project-detail/ProjectIntro";
import { About, AtAGlance, Amenities, DetailSection, Highlights, Location, PricingTable } from "@/components/project-detail/sections";

type Props = { params: Promise<{ slug: string }> };

// All slugs are prerendered via generateStaticParams; the page may block on params.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.name}, ${p.area}`,
    description: `${p.name} by ${p.developer}: ${typeLabels[p.type].toLowerCase()} in ${p.area}, Indore. ${p.sizeRange}. ${priceText(p.price)}. Book a free site visit with Max Realty.`,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const similar = similarProjects(project);
  const { main, unit } = priceLabel(project.price);
  const types = [project.type, ...(project.alsoTypes ?? [])].map((t) => typeLabels[t]).join(" & ");

  return (
    <>
      <PhotoHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: project.name }]}
        tag={`${project.developer} · ${statusLabels[project.status]}`}
        title={project.name}
        intro={`${types} in ${project.area}, Indore. ${project.sizeRange}. RERA-registered, with a free guided site visit from Max Realty.`}
        image={{ src: project.images[0], alt: `${project.name}, ${project.area}` }}
        actions={<HeroActions project={project.name} primary="Book a free site visit" />}
        stats={[
          { value: main, label: unit === "total" ? "Starting price" : `Price ${unit}` },
          { value: typeLabels[project.type], label: "Property type" },
          { value: project.area.split(",")[0], label: "Location, Indore" },
          { value: "RERA", label: "Registered project" },
        ]}
      />

      <ProjectIntro project={project} />

      <div className="relative isolate border-t border-n-150 pt-12 lg:pt-16">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
            <div className="min-w-0 lg:col-span-8 lg:pr-6">
              <section aria-labelledby="photos-h">
                <h2 id="photos-h" className="sr-only">
                  Photos and videos
                </h2>
                <Gallery project={project} />
              </section>

              <div className="mt-12 lg:mt-16">
                <AtAGlance project={project} />
                <About project={project} />
                <Highlights project={project} />
                <Amenities project={project} />
                <DetailSection
                  id="plans"
                  eyebrow={project.type === "plots" ? "Plot layout" : "Floor plans"}
                  title={project.type === "plots" ? "Plot sizes & layout" : "Floor plans"}
                  intro="Pick a size to see its layout. Your advisor can walk you through it on site."
                >
                  <FloorPlans project={project} />
                </DetailSection>
                <PricingTable project={project} />
                <Location project={project} />
                <section id="enquire" aria-labelledby="enquire-h" className="scroll-mt-28 border-t border-n-150 py-12 lg:py-16">
                  <div className="relative isolate overflow-hidden rounded-lg border border-pinkline bg-n-75 p-6 md:p-12">
                    <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" aria-hidden="true" />
                    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
                      <div>
                        <p className="t-eyebrow text-muted">Enquire</p>
                        <h2 id="enquire-h" className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] md:text-[32px]">
                          Interested in {project.name}?
                        </h2>
                        <p className="mt-4 text-muted">Leave your number. An advisor who knows this project will call with the latest price, availability and visit slots.</p>
                        <p lang="hi" className="hindi mt-2">
                          सही प्रॉपर्टी, सही दाम, सही सलाह
                        </p>
                      </div>
                      <div className="rounded-md bg-white p-6 shadow-card">
                        <LeadForm source={`project:${project.slug}`} fields={[F.name, F.phone, F.timelineSelect]} defaults={{ project: project.name }} waProject={project.name} />
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <div className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24">
                <EnquiryCard project={project} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <SimilarPanel similar={similar} />

      <CtaStrip project={project.name} title="Walk the site with " accent="us." sub={`Free site visit to ${project.name}. We'll plan the route.`} />
    </>
  );
}
