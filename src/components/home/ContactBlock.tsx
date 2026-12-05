import { MapPin, Navigation, Phone } from "lucide-react";
import { site, telLink, waLink } from "@/data/site";
import { F, LeadForm } from "@/components/forms/LeadForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, Stagger, RevealItem } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Backdrop } from "@/components/layout/Backdrop";

export function ContactBlock() {
  const rows = [
    { icon: <Phone className="h-5 w-5" strokeWidth={1.8} />, label: "Call", value: site.phoneDisplay, href: telLink },
    { icon: <WhatsAppIcon />, label: "WhatsApp", value: "Message us anytime", href: waLink() },
    { icon: <MapPin className="h-5 w-5" strokeWidth={1.8} />, label: "Office", value: `${site.address.line1}, Bengali Square, Indore`, href: site.mapsUrl },
  ];
  return (
    <section className="section-y relative isolate overflow-hidden bg-n-75" id="contact">
      <Backdrop glows="left" />
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <SectionHeader eyebrow="Get in touch" title="Tell us what you're {accent}" accent="looking for." intro="Budget, area, plot or home. Share a little and an advisor will call with options that fit." hindi={site.hindiLine} />
          <Stagger className="mt-12 grid gap-4">
            {rows.map((r) => (
              <RevealItem key={r.label}>
                <a
                  href={r.href}
                  {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-h-16 items-center gap-4 rounded-md border border-n-150 bg-white px-6 py-4 transition-[border-color,box-shadow] hover:border-pinkline hover:shadow-card"
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${r.label === "WhatsApp" ? "bg-success/10 text-success" : "bg-red-50 text-red-500"}`}>{r.icon}</span>
                  <span className="flex-1">
                    <span className="block text-[13px] font-semibold text-muted">{r.label}</span>
                    <span className="block font-bold text-ink">{r.value}</span>
                  </span>
                  <span className="text-red-500 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                </a>
              </RevealItem>
            ))}
            <RevealItem>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold link-u decoration-n-200 hover:text-red-700 hover:decoration-red-500">
                <Navigation className="h-4 w-4 text-red-500" strokeWidth={1.8} /> Open in Google Maps
              </a>
            </RevealItem>
          </Stagger>
        </div>
        <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
          <div className="rounded-lg border border-n-150 bg-white p-6 shadow-card-hover md:p-8">
            <h3 className="t-h3">Send an enquiry</h3>
            <p className="mt-1 text-[15px] text-muted">We reply within working hours.</p>
            <LeadForm className="mt-6" source="home:contact" fields={[F.name, F.phone, F.project]} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
