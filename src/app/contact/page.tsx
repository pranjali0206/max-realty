import type { Metadata } from "next";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { site, telLink, waLink } from "@/data/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { F, LeadForm } from "@/components/forms/LeadForm";
import { Reveal, RevealItem, Stagger } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Get in Touch",
  description: "Call, WhatsApp or visit Max Realty at Manbhavan Nagar, Bengali Square, Indore.",
};

const cards = [
  { icon: <Phone className="h-6 w-6" strokeWidth={1.8} />, title: "Call", value: site.phoneDisplay, href: telLink, cta: "Call now", tone: "red" },
  { icon: <WhatsAppIcon size={24} />, title: "WhatsApp", value: "Replies during office hours", href: waLink(), cta: "Open chat", tone: "green" },
  { icon: <Mail className="h-6 w-6" strokeWidth={1.8} />, title: "Email", value: site.email, href: `mailto:${site.email}`, cta: "Write to us", tone: "red" },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Get in Touch" }]}
        eyebrow="Get in touch"
        title="Let's find the {accent}."
        accent="right property"
        intro="Call, message or drop by the office. Tell us what you're looking for and an advisor will take it from there."
        hindi="बात कीजिए, सलाह मुफ़्त है।"
      />

      <section className="pb-16 lg:pb-24">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Contact cards */}
          <Stagger className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {cards.map((c) => (
              <RevealItem key={c.title}>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full items-center gap-4 rounded-md border border-n-150 bg-white p-6 shadow-card transition-[transform,box-shadow] duration-300 ease-out-premium hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${c.tone === "green" ? "bg-success/10 text-success" : "bg-red-50 text-red-500"}`}>{c.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="t-eyebrow block text-muted">{c.title}</span>
                    <span className="mt-1 block truncate text-[17px] font-bold">{c.value}</span>
                  </span>
                  <span className="t-small hidden text-red-700 transition-transform duration-300 group-hover:translate-x-1 sm:inline">{c.cta} →</span>
                </a>
              </RevealItem>
            ))}
            <RevealItem className="sm:col-span-2 lg:col-span-1">
              <div className="h-full rounded-md border border-n-150 bg-white p-6 shadow-card">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-red-50 text-red-500">
                    <MapPin className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <div>
                    <span className="t-eyebrow block text-muted">Visit the office</span>
                    <address className="mt-1 not-italic text-[17px] font-bold leading-snug">
                      {site.address.line1}, {site.address.line2}
                      <span className="block font-medium text-muted">{site.address.city}</span>
                    </address>
                    <p className="mt-3 flex items-center gap-2 text-[15px] text-muted">
                      <Clock className="h-4 w-4 text-red-500" strokeWidth={1.8} /> {site.hours}
                    </p>
                    <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-u mt-4 inline-flex min-h-11 items-center gap-2 font-semibold decoration-n-200 hover:text-red-700 hover:decoration-red-500">
                      <Navigation className="h-4 w-4" strokeWidth={1.8} /> Get directions
                    </a>
                  </div>
                </div>
              </div>
            </RevealItem>
          </Stagger>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-lg border border-n-150 bg-white p-6 shadow-card md:p-12">
              <h2 className="t-h3">Send us a message</h2>
              <p className="mt-2 text-muted">Only your phone number is required. We reply within working hours.</p>
              <LeadForm
                className="mt-8"
                source="contact-page"
                columns={2}
                fields={[{ ...F.name, required: false } as typeof F.name, F.phone, F.email, F.project, F.message]}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 lg:pb-24">
        <div className="container-site">
          <Reveal className="overflow-hidden rounded-lg border border-n-150 shadow-card">
            <iframe
              src={site.mapsEmbed}
              title="Map showing Max Realty office at Manbhavan Nagar, Bengali Square, Indore"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[360px] w-full md:h-[480px]"
            />
          </Reveal>
        </div>
      </section>

      {/* Prefer to talk */}
      <section className="pb-16 lg:pb-24">
        <div className="container-site">
          <Reveal className="flex flex-col items-start justify-between gap-6 rounded-lg bg-n-900 p-8 text-white md:flex-row md:items-center md:p-12">
            <div>
              <p className="t-eyebrow text-white/60">Prefer to talk?</p>
              <p className="mt-2 text-[28px] font-extrabold tracking-[-0.02em]">
                Call <a href={telLink} className="t-num text-dark-accent hover:underline">{site.phoneDisplay}</a>
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href={telLink} size="lg" icon={<Phone strokeWidth={1.8} />} arrow={false}>
                Call now
              </Button>
              <Button href={waLink()} variant="whatsapp" size="lg" icon={<WhatsAppIcon />}>
                WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
