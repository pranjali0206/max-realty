import type { Metadata } from "next";
import { BadgeCheck, Car, Handshake, Wallet } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaStrip } from "@/components/layout/CtaStrip";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealItem, Stagger } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { LeadForm, type FieldDef } from "@/components/forms/LeadForm";
import { BenefitGrid, Steps } from "@/components/partners/Blocks";

export const metadata: Metadata = {
  title: "Partner Network",
  description: "For agents and channel partners in Indore: access verified projects, site-visit support and clear commission sharing with Max Realty.",
};

const benefits = [
  { icon: BadgeCheck, title: "14 verified projects", text: "Offer your buyers RERA-registered projects across all four Indore corridors." },
  { icon: Car, title: "Site visits handled", text: "We arrange visits and walk the site with you and your client." },
  { icon: Wallet, title: "Clear commission", text: "Sharing terms in writing before you bring a buyer. No surprises at closing." },
  { icon: Handshake, title: "Your client stays yours", text: "Every lead is tagged to you from the first enquiry to registry." },
];

const commission = [
  { title: "Register your lead", text: "[HOW LEADS ARE REGISTERED AND PROTECTED, e.g. WhatsApp the buyer's name and number before the visit.]" },
  { title: "Booking & agreement", text: "[WHEN COMMISSION IS EARNED, e.g. on booking amount or on agreement to sell.]" },
  { title: "Payout", text: "[HOW AND WHEN PAYMENT IS MADE, invoice and TDS details.]" },
];

const steps = [
  { title: "Apply", text: "Fill the form with your firm and city details." },
  { title: "Meet the team", text: "A short call or office visit to walk you through projects and terms." },
  { title: "Start sharing buyers", text: "Get project kits on WhatsApp and register your first lead." },
];

const fields: FieldDef[] = [
  { name: "name", kind: "text", label: "Your name", required: true, autoComplete: "name" },
  { name: "phone", kind: "phone", label: "Phone", required: true },
  { name: "email", kind: "email", label: "Email", autoComplete: "email" },
  { name: "firm", kind: "text", label: "Firm name", autoComplete: "organization" },
  { name: "city", kind: "text", label: "City", required: true, autoComplete: "address-level2" },
  { name: "rera", kind: "text", label: "RERA agent no. (optional)" },
];

const faqs = [
  { q: "Who can join the partner network?", a: "[ANSWER: eligibility, e.g. registered agents, channel partners, NRI consultants.]" },
  { q: "Do I need an MP RERA agent registration?", a: "[ANSWER: registration requirements.]" },
  { q: "How is a lead protected?", a: "[ANSWER: lead-tagging rules and validity period.]" },
  { q: "When is commission paid?", a: "[ANSWER: payout timing and documents needed.]" },
  { q: "Can I bring buyers from outside Indore?", a: "[ANSWER: NRI and out-of-city buyers, video site visits.]" },
];

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Partner Network" }]}
        eyebrow="For agents & channel partners"
        title="Grow with Indore's {accent}."
        accent="verified projects"
        intro="Bring your buyers, we bring the projects, site visits and paperwork support. Commission terms are shared in writing before you start."
      />

      <section className="section-y bg-n-50 !pt-16 lg:!pt-24">
        <div className="container-site">
          <SectionHeader eyebrow="Benefits" title="Why partners {accent}." accent="stay" />
          <BenefitGrid items={benefits} />
        </div>
      </section>

      <section className="section-y">
        <div className="container-site">
          <SectionHeader eyebrow="Commission" title="How commission sharing {accent}." accent="works" intro="Final terms are shared in writing when you join. The steps below are placeholders for Max Realty to fill in." />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {commission.map((c, i) => (
              <RevealItem key={c.title} className="h-full rounded-lg border border-dashed border-pinkline bg-red-50/50 p-8">
                <span className="t-num text-[14px] text-red-700">0{i + 1}</span>
                <h3 className="t-h3 mt-4">{c.title}</h3>
                <p className="mt-2 text-muted">{c.text}</p>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-y bg-n-75">
        <div className="container-site">
          <SectionHeader eyebrow="Join in 3 steps" title="Start this {accent}." accent="week" />
          <Steps steps={steps} />
        </div>
      </section>

      <section id="join" className="section-y scroll-mt-24">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Apply" title="Join the {accent}." accent="network" intro="Takes a minute. Our partner desk will call you back." hindi="साथ मिलकर, सही सौदा।" />
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-12">
              <LeadForm
                fields={fields}
                columns={2}
                source="partner-network"
                submitLabel="Apply to join"
                successTitle="Thanks! Our partner desk will call you."
                successText="Meanwhile, message us on WhatsApp for the current project list."
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-n-50">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="FAQ" title="Partner {accent}." accent="questions" />
          </div>
          <Reveal className="lg:col-span-8">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaStrip title="Have a buyer " accent="right now?" sub="Book a site visit for your client. We'll plan the route." hindi="" />
    </>
  );
}
