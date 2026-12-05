import type { Metadata } from "next";
import { Clapperboard, MapPinned, UsersRound, UserCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaStrip } from "@/components/layout/CtaStrip";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { LeadForm, type FieldDef } from "@/components/forms/LeadForm";
import { BenefitGrid, DeveloperLogos, Steps } from "@/components/partners/Blocks";

export const metadata: Metadata = {
  title: "Developer Connect",
  description: "List your RERA-registered project with Max Realty: verified buyer leads, site-visit management and digital marketing in Indore.",
};

const benefits = [
  { icon: UserCheck, title: "Verified buyer leads", text: "Every enquiry is called and qualified on budget and timeline before it reaches your sales desk." },
  { icon: MapPinned, title: "Site-visit management", text: "We schedule, transport and accompany buyers on site visits, then share feedback after each one." },
  { icon: UsersRound, title: "Sales team since 2014", text: "Advisors who know Indore's corridors and have sold new projects here since 2014." },
  { icon: Clapperboard, title: "Digital & reel marketing", text: "Walkthrough reels, WhatsApp campaigns and a project page on our site, built for mobile buyers." },
];

const steps = [
  { title: "Share project", text: "Send project details, layout, price list and RERA number using the form below." },
  { title: "We verify RERA & papers", text: "Our team checks registration, title and approvals before anything goes live." },
  { title: "Go live", text: "Project page, reels and advisor briefing, usually within [X] working days." },
  { title: "Leads flow in", text: "Qualified buyers, booked site visits and regular updates on every lead." },
];

const fields: FieldDef[] = [
  { name: "company", kind: "text", label: "Company", required: true, autoComplete: "organization" },
  { name: "name", kind: "text", label: "Contact person", required: true, autoComplete: "name" },
  { name: "phone", kind: "phone", label: "Phone", required: true },
  { name: "email", kind: "email", label: "Email", autoComplete: "email" },
  { name: "projectName", kind: "text", label: "Project name", required: true },
  { name: "rera", kind: "text", label: "RERA No." },
  { name: "city", kind: "text", label: "City", span: 2, autoComplete: "address-level2" },
];

const faqs = [
  { q: "Which projects do you take on?", a: "[ANSWER: criteria, e.g. RERA-registered projects in and around Indore with clear title.]" },
  { q: "How are you paid?", a: "[ANSWER: commission structure for developers, to be filled by Max Realty.]" },
  { q: "Do you need exclusivity?", a: "[ANSWER: exclusive vs non-exclusive mandates.]" },
  { q: "How do you report on leads?", a: "[ANSWER: reporting format and frequency, e.g. weekly lead sheet and visit feedback.]" },
  { q: "Do I need to create an account?", a: "No. There's no login. Share your project through the form and our team will contact you directly." },
];

export default function DevelopersPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Developer Connect" }]}
        eyebrow="For developers"
        title="List your project with {accent}."
        accent="Max Realty"
        intro="We sell new projects from established developers to Indore families, NRIs and investors. Share your project and we'll take it from verification to site visits."
      />

      <section className="section-y bg-n-50 !pt-16 lg:!pt-24">
        <div className="container-site">
          <SectionHeader eyebrow="Why list with us" title="A sales team that {accent}." accent="shows up" intro="Leads are only useful if someone follows up. That's the part we do best." />
          <BenefitGrid items={benefits} />
        </div>
      </section>

      <section className="section-y">
        <div className="container-site">
          <SectionHeader eyebrow="How it works" title="Live in {accent}." accent="four steps" intro="No portal, no account. Just a conversation with our team." />
          <Steps steps={steps} />
        </div>
      </section>

      <section className="section-y bg-n-75">
        <div className="container-site">
          <SectionHeader eyebrow="Partners" title="Developers we {accent}." accent="work with" />
          <DeveloperLogos />
        </div>
      </section>

      <section id="list-project" className="section-y scroll-mt-24">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Share your project" title="Tell us about your {accent}." accent="project" intro="We reply within [X] working days. RERA number helps us verify faster." hindi="आपका प्रोजेक्ट, हमारी ज़िम्मेदारी।" />
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-12">
              <LeadForm
                fields={fields}
                columns={2}
                source="developer-connect"
                submitLabel="Submit project"
                successTitle="Thanks! Our team will review your project."
                successText="We'll call you to collect the layout, price list and documents."
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-n-50">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="FAQ" title="Questions from {accent}." accent="developers" />
          </div>
          <Reveal className="lg:col-span-8">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaStrip title="Prefer to talk it " accent="through?" sub="Meet our team at the Bengali Square office or invite us to your site." hindi="" />
    </>
  );
}
