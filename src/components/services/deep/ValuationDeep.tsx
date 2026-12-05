import { Building, CircleCheck, Layers3, MapPinned, Ruler, TrendingUp, Trees } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealItem, Stagger } from "@/components/ui/Reveal";
import { isPlaceholder, serviceConfig } from "@/config/services";
import { IconCards } from "../blocks";
import { ValuationRequestForm } from "./ValuationRequestForm";

const method = [
  { icon: TrendingUp, title: "Comparable recent deals", desc: "What similar properties nearby actually sold or were booked for, not just asking prices." },
  { icon: MapPinned, title: "Location & corridor", desc: "Road access, distance to key roads and how the corridor is developing." },
  { icon: Ruler, title: "Plot size & frontage", desc: "Size, shape, facing, road width and corner or park-facing positions." },
  { icon: CircleCheck, title: "Approvals", desc: "Diversion, layout approval and RERA status. Clean papers hold value." },
  { icon: Trees, title: "Amenities", desc: "Gated security, roads, water, power and open spaces in the colony." },
  { icon: Layers3, title: "Development stage", desc: "How built-up the area is today, and what's planned nearby." },
];

export function ValuationDeep() {
  const { guidelineRatePortalUrl, turnaroundDays } = serviceConfig.valuation;
  const portalReady = !isPlaceholder(guidelineRatePortalUrl);
  return (
    <>
      <section className="section-y">
        <div className="container-site">
          <SectionHeader eyebrow="Our method" title="How we value a {accent}." accent="property" intro="Six things that move the price. We look at all of them." />
          <IconCards className="mt-12" items={method} />
        </div>
      </section>

      <section className="bg-n-50 section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Good to know" title="Guideline rate vs {accent}." accent="market rate" intro="Two different numbers, often confused." />
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <RevealItem className="rounded-lg border border-n-150 bg-white p-6 shadow-soft md:p-8">
              <Building className="h-6 w-6 text-red-500" strokeWidth={1.8} aria-hidden="true" />
              <h3 className="mt-4 text-[19px] font-bold">Collector guideline rate</h3>
              <p className="mt-2 text-[15px] text-muted">
                The minimum value the state government sets for each location. Stamp duty is usually charged on this or the agreement value, whichever is higher. It&apos;s
                revised from time to time.
              </p>
              <p className="mt-4 text-[14px] font-semibold">
                {portalReady ? (
                  <a href={guidelineRatePortalUrl} target="_blank" rel="noopener noreferrer" className="text-red-700 underline underline-offset-4">
                    Check guideline rates on the MP government portal
                  </a>
                ) : (
                  <span className="text-muted">Official guideline-rate portal: {guidelineRatePortalUrl}</span>
                )}
              </p>
            </RevealItem>
            <RevealItem className="rounded-lg border border-n-150 bg-white p-6 shadow-soft md:p-8">
              <TrendingUp className="h-6 w-6 text-red-500" strokeWidth={1.8} aria-hidden="true" />
              <h3 className="mt-4 text-[19px] font-bold">Market rate</h3>
              <p className="mt-2 text-[15px] text-muted">
                What buyers actually pay today, based on demand, location, size and papers. It can be above or below the guideline rate. This is what our valuation estimates.
              </p>
            </RevealItem>
          </Stagger>
        </div>
      </section>

      <section id="request-valuation" className="scroll-mt-24 section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Request a valuation"
              title="Get a fair price {accent}."
              accent="range"
              intro={`Five quick steps. Our advisor will share a valuation within ${turnaroundDays} working days. We don't show automatic price estimates: every valuation is done by a person who knows the area.`}
            />
          </div>
          <Reveal className="rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-8 lg:col-span-7">
            <ValuationRequestForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
