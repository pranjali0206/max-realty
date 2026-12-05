import type { Metadata } from "next";
import { allServices, type ServiceContent } from "@/content/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import {
  Disclaimer,
  DocumentsChecklist,
  IconCards,
  RelatedBlock,
  ServiceCtaBand,
  ServiceEnquirySection,
  ServiceFaq,
  ServiceHero,
  StepsTimeline,
  WhyMaxRealty,
} from "./blocks";
import { breadcrumbLd, JsonLd, serviceLd } from "./schema";

const path = (s: ServiceContent) => `/services/${s.slug}`;

/** Per-page metadata: unique title/description, canonical, OG image = hero image. */
export function serviceMetadata(s: ServiceContent): Metadata {
  return {
    title: { absolute: s.seo.title },
    description: s.seo.description,
    alternates: { canonical: path(s) },
    openGraph: {
      title: s.seo.title,
      description: s.seo.description,
      url: path(s),
      images: [{ url: s.image.hero, width: 1200, height: 900, alt: s.image.heroAlt }],
    },
    twitter: { card: "summary_large_image", title: s.seo.title, description: s.seo.description, images: [s.image.hero] },
  };
}

/**
 * Shared template for the five service pages. Section order:
 * breadcrumb + hero → what we do → how it works → [page-specific] → documents → why us →
 * FAQ → related services + projects → CTA band → inline enquiry form.
 *
 * `deepFirst` moves the page-specific section directly under the hero (used for the EMI tool,
 * where the calculator is the reason people come to the page).
 */
export function ServicePageLayout({ content: s, children, deepFirst = false }: { content: ServiceContent; children?: React.ReactNode; deepFirst?: boolean }) {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "How We Help", href: "/services" },
    { label: s.title, href: path(s) },
  ];

  const deep = children ? (
    <>
      {children}
      {s.disclaimer && (
        <div className="container-site -mt-8 pb-16 lg:-mt-12 lg:pb-24">
          <Reveal>
            <Disclaimer className="max-w-[760px] rounded-md border border-n-150 bg-n-50 p-4">{s.disclaimer}</Disclaimer>
          </Reveal>
        </div>
      )}
    </>
  ) : null;

  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: s.title, serviceType: s.serviceType, description: s.seo.description, path: path(s), image: s.image.hero }),
          breadcrumbLd(crumbs),
        ]}
      />

      <ServiceHero
        crumbs={[crumbs[0], crumbs[1], { label: s.title }]}
        title={s.h1}
        accent={s.accent}
        lead={s.oneLiner}
        intro={s.intro}
        ticks={s.ticks}
        hindi={s.hindi}
        service={s.title}
        image={s.image.hero}
        imageAlt={s.image.heroAlt}
        chip={s.heroChip}
      />

      {deepFirst && deep}

      <section className="bg-n-50 section-y">
        <div className="container-site">
          <SectionHeader eyebrow="What we do" title={s.whatWeDo.title} accent={s.whatWeDo.accent} intro={s.whatWeDo.intro} />
          <IconCards className="mt-12" items={s.whatWeDo.items} />
        </div>
      </section>

      <section className="section-y">
        <div className="container-site">
          <SectionHeader eyebrow="How it works" title={s.steps.title} accent={s.steps.accent} />
          <StepsTimeline className="mt-12" steps={s.steps.items} />
        </div>
      </section>

      {!deepFirst && deep}

      {s.documents && <DocumentsChecklist slug={s.slug} documents={s.documents} />}

      <WhyMaxRealty />

      <ServiceFaq faqs={s.faqs} />

      <RelatedBlock services={allServices.filter((x) => x.slug !== s.slug)} projectSlugs={s.relatedProjects} />

      <ServiceCtaBand title={s.cta.title} sub={s.cta.sub} hindi={s.cta.hindi} service={s.title} />

      <ServiceEnquirySection service={s.title} title={s.form.title} intro={s.form.intro} source={`service:${s.slug}`} />
    </>
  );
}
