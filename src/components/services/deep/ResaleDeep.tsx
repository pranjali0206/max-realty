import { BadgeIndianRupee } from "lucide-react";
import { LeadForm, type FieldDef } from "@/components/forms/LeadForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { isPlaceholder, serviceConfig } from "@/config/services";
import { waService } from "@/data/site";
import { StepsTimeline } from "../blocks";

const sellSteps = [
  { title: "Valuation", desc: "A realistic asking price from recent deals nearby." },
  { title: "Paperwork check", desc: "Title and approvals reviewed before buyers ask." },
  { title: "Listing & marketing", desc: "Photos, Instagram reels and our buyer network." },
  { title: "Verified-buyer visits", desc: "Only screened buyers visit, with feedback after each." },
  { title: "Negotiation", desc: "Fair price and clear payment terms, agreed in writing." },
  { title: "Registry", desc: "Agreement, payments and registry handled with you." },
];

const listFields: FieldDef[] = [
  { name: "name", kind: "text", label: "Owner name", required: true, autoComplete: "name" },
  { name: "phone", kind: "phone", label: "Phone", required: true },
  { name: "propertyType", kind: "select", label: "Property type", options: ["Plot", "Villa / independent house", "Apartment", "Commercial"], required: true },
  { name: "location", kind: "text", label: "Location / colony", required: true },
  { name: "size", kind: "text", label: "Size (e.g. 1500 sq ft)" },
  { name: "expectedPrice", kind: "text", label: "Expected price (e.g. ₹65 L)" },
  { name: "photos", kind: "photos", label: "Add photos (optional)", span: 2 },
  { name: "consent", kind: "consent", label: "I own this property (or am authorised to sell it) and agree that Max Realty may contact me about selling it.", span: 2 },
];

export function ResaleDeep() {
  const fee = serviceConfig.resale.feeDetails;
  return (
    <>
      <section className="bg-n-50 section-y">
        <div className="container-site">
          <SectionHeader eyebrow="Our process" title="How we sell your {accent}." accent="property" intro="Six stages, one advisor. You'll know what's happening at every step." />
          <StepsTimeline className="mt-12" steps={sellSteps} />
        </div>
      </section>

      <section id="list-property" className="scroll-mt-24 section-y">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="List your property" title="Tell us what you're {accent}." accent="selling" intro="Takes two minutes. An advisor will call to understand the property and plan the next steps." />
            <Reveal className="mt-8 flex gap-3 rounded-md border border-n-150 bg-n-50 p-5">
              <BadgeIndianRupee className="mt-0.5 h-5 w-5 shrink-0 text-red-500" strokeWidth={1.8} aria-hidden="true" />
              <div>
                <p className="font-semibold text-ink">Commission and fees</p>
                <p className={isPlaceholder(fee) ? "t-num text-muted" : "text-muted"}>{fee}</p>
              </div>
            </Reveal>
          </div>
          <Reveal className="rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-8 lg:col-span-7">
            <LeadForm
              source="service:resale-assistance:listing"
              fields={listFields}
              defaults={{ service: "Resale Assistance" }}
              columns={2}
              submitLabel="List my property"
              successTitle="Thanks! We'll call you about your property."
              successText="Usually within working hours. Have more photos or papers? Send them on WhatsApp."
              waHref={waService("Resale Assistance")}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
