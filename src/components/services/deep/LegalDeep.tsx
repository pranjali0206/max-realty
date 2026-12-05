import { ExternalLink, Landmark, Percent, Stamp } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealItem, Stagger } from "@/components/ui/Reveal";
import { isPlaceholder, serviceConfig } from "@/config/services";
import { StepsTimeline } from "../blocks";
import { LegalChecklist, type CheckItem } from "./LegalChecklist";

const rera = serviceConfig.reraPortalUrl;

const checks: CheckItem[] = [
  {
    title: "Title chain (30-year search)",
    short: "Who has owned this land, and is the seller's ownership clear?",
    detail:
      "Ownership is traced back through sale deeds and land records, typically for about 30 years, to make sure every transfer was valid and the seller has clear title to sell.",
  },
  {
    title: "RERA registration",
    short: "Is the project registered with MP RERA?",
    detail: (
      <>
        Projects that need registration must be registered with MP RERA before they&apos;re sold. Search the project on the{" "}
        <a href={rera} target="_blank" rel="noopener noreferrer" className="font-semibold text-red-700 underline underline-offset-4">
          MP RERA portal
        </a>{" "}
        and check that the promoter, land and layout match what you&apos;re being offered.
      </>
    ),
  },
  {
    title: "T&CP / layout approval",
    short: "Is the colony layout approved by Town & Country Planning?",
    detail: "The layout (roads, plots, open spaces) should be approved. Check that your plot number and size appear on the approved layout.",
  },
  {
    title: "Diversion (land-use) order",
    short: "Has the land been converted from agricultural use?",
    detail: "A diversion order changes land use from agricultural to residential or commercial. Without it, the land usually can't be used for a home or a colony.",
  },
  {
    title: "Nagar Nigam / colony approval",
    short: "Does the local body permit this colony?",
    detail: "Colony development needs permission from the local body (Nagar Nigam or Panchayat, depending on the area). We check the permission and the developer's registration.",
  },
  {
    title: "Encumbrance",
    short: "Is there any loan, mortgage or court case on the property?",
    detail: "We check registry records and ask for declarations so you don't inherit someone else's loan or dispute. If the property has a loan, the bank's release must be arranged at sale.",
  },
  {
    title: "Building permission",
    short: "For built homes: was the building sanctioned?",
    detail: "For villas, houses and flats, the building plan should be sanctioned, and what's built should broadly match the sanctioned plan.",
  },
  {
    title: "Possession & completion status",
    short: "What stage is the project at, and when is possession?",
    detail: "For ready homes, check completion or occupancy status. For under-construction projects, compare the construction stage with the payment schedule and the possession date in the agreement.",
  },
];

const buying = [
  { title: "Token / booking", desc: "A small amount to hold the property, with a receipt." },
  { title: "Agreement to sale", desc: "Price, payment schedule and timelines in writing." },
  { title: "Home loan", desc: "Sanction and disbursement, if you're taking a loan." },
  { title: "Registry", desc: "Sale deed signed and registered, stamp duty paid." },
  { title: "Mutation (naamantaran)", desc: "Property recorded in your name in local records." },
  { title: "Possession", desc: "Keys, handover documents and utility connections." },
];

function Rate({ value }: { value: string }) {
  // Placeholders like "[REGISTRATION_FEE_%]" have no spaces: shrink and allow breaking so the card never overflows.
  return isPlaceholder(value) ? <span className="t-num block text-[18px] break-all text-muted">{value}</span> : <span className="t-num text-ink">{value}</span>;
}

export function LegalDeep() {
  const { stampDutyPercent, registrationFeePercent } = serviceConfig.legal;
  return (
    <>
      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="Before you pay"
              title="What we {accent}."
              accent="check"
              intro="Use this as your own checklist. Tick each item once you've seen the document, and tap any row for a plain-language explanation."
            />
          </div>
          <Reveal className="lg:col-span-8">
            <LegalChecklist items={checks} />
          </Reveal>
        </div>
      </section>

      <section className="bg-n-50 section-y">
        <div className="container-site">
          <SectionHeader eyebrow="Buying process" title="From token to {accent}." accent="possession" intro="The usual order of steps when you buy. We're with you at each one." />
          <StepsTimeline className="mt-12" steps={buying} />
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Registry & stamp duty"
              title="What registry {accent}."
              accent="involves"
              intro="At registry, the sale deed is signed by buyer and seller in front of the sub-registrar, stamp duty and registration fee are paid, and the deed is registered in your name."
            />
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <RevealItem className="rounded-lg border border-n-150 bg-white p-6 shadow-soft">
              <Stamp className="h-6 w-6 text-red-500" strokeWidth={1.8} aria-hidden="true" />
              <h3 className="mt-4 text-[18px] font-bold">Stamp duty</h3>
              <p className="mt-1 text-[28px] font-extrabold">
                <Rate value={stampDutyPercent} />
              </p>
              <p className="mt-1 text-[14px] text-muted">of the property value</p>
            </RevealItem>
            <RevealItem className="rounded-lg border border-n-150 bg-white p-6 shadow-soft">
              <Percent className="h-6 w-6 text-red-500" strokeWidth={1.8} aria-hidden="true" />
              <h3 className="mt-4 text-[18px] font-bold">Registration fee</h3>
              <p className="mt-1 text-[28px] font-extrabold">
                <Rate value={registrationFeePercent} />
              </p>
              <p className="mt-1 text-[14px] text-muted">of the property value</p>
            </RevealItem>
            <RevealItem className="rounded-lg border border-n-150 bg-n-50 p-6 sm:col-span-2">
              <div className="flex gap-3">
                <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-red-500" strokeWidth={1.8} aria-hidden="true" />
                <div className="space-y-2 text-[15px] text-n-800">
                  <p>
                    Duty is usually charged on the higher of the agreement value and the government&apos;s guideline (collector) value for that location.
                  </p>
                  <p className="font-semibold text-ink">Rates change from time to time. Confirm the current rates with your advisor before you budget.</p>
                  <a href={rera} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-red-700 link-u decoration-red-200 hover:decoration-red-500">
                    Check a project on MP RERA <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </RevealItem>
          </Stagger>
        </div>
      </section>
    </>
  );
}
