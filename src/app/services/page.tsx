import type { Metadata } from "next";
import { UserRound } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealItem, Stagger } from "@/components/ui/Reveal";
import { ServiceCard, ServiceCtaBand, ServiceEnquirySection, ServiceFaq, ServiceHero, StepsTimeline, WhyMaxRealty } from "@/components/services/blocks";
import { breadcrumbLd, JsonLd } from "@/components/services/schema";
import { allServices } from "@/content/services";
import { servicesHub as hub } from "@/content/services/hub";
import { processSteps, site } from "@/data/site";

const title = "Property Services in Indore: Loans, Legal, Valuation & Resale | Max Realty";
const description =
  "How Max Realty helps you buy, finance and sell property in Indore: home loans, legal and document checks, EMI calculator, property valuation and resale assistance.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", images: [{ url: hub.image.src, width: 1600, height: 900, alt: hub.image.alt }] },
  twitter: { card: "summary_large_image", title, description, images: [hub.image.src] },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "How We Help", href: "/services" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${site.name} services`,
            itemListElement: allServices.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: new URL(`/services/${s.slug}`, site.url).toString() })),
          },
        ]}
      />

      <ServiceHero
        crumbs={[{ label: "Home", href: "/" }, { label: "How We Help" }]}
        title={hub.h1}
        accent={hub.accent}
        intro={hub.intro}
        hindi={hub.hindi}
        service="Buying a property"
        image={hub.image.src}
        imageAlt={hub.image.alt}
        chip={{ icon: UserRound, label: "With you", value: "One advisor, first call to registry" }}
      />

      <section className="pt-8 pb-16 lg:pb-24">
        <div className="container-site">
          <h2 className="sr-only">Our services</h2>
          {/* 2 wide cards on top, 3 below (6-column grid on desktop) */}
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {allServices.map((s, i) => (
              <RevealItem key={s.slug} className={i < 2 ? "lg:col-span-3" : i === 4 ? "sm:col-span-2 lg:col-span-2" : "lg:col-span-2"}>
                <ServiceCard s={s} large priority={i < 3} />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-n-50 section-y">
        <div className="container-site">
          <SectionHeader eyebrow="How we work" title="Five steps, {accent}." accent="one advisor" intro="Whether you're buying your first plot or your third home, this is how it goes." />
          <StepsTimeline className="mt-12" steps={processSteps} />
        </div>
      </section>

      <WhyMaxRealty />

      <ServiceFaq faqs={hub.faqs} title="Questions about our {accent}." accent="services" />

      <ServiceCtaBand title={hub.cta.title} sub={hub.cta.sub} hindi={hub.cta.hindi} service="Buying a property" />

      <ServiceEnquirySection service="Buying a property" title="Tell us what you need" intro="One call, and we'll point you to the right help." source="service:hub" />
    </>
  );
}
