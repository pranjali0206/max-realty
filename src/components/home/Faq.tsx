import { homeFaqs, site, telLink } from "@/data/site";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Faq() {
  return (
    <section className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeader eyebrow="FAQ" title="Questions buyers {accent}" accent="ask us." intro="Straight answers. If yours isn't here, just call." />
            <Reveal delay={0.2} className="mt-8">
              <a href={telLink} className="t-num inline-flex min-h-11 items-center text-[20px] text-ink link-u decoration-red-300 hover:text-red-700">
                {site.phoneDisplay}
              </a>
            </Reveal>
          </div>
        </div>
        <Reveal className="lg:col-span-8">
          <Accordion items={homeFaqs.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Reveal>
      </div>
    </section>
  );
}
