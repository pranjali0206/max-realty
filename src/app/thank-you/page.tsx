import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, Check, FileCheck2, LayoutGrid } from "lucide-react";
import { site, telLink, waLink } from "@/data/site";
import { Backdrop } from "@/components/layout/Backdrop";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealItem, Stagger } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

const next = [
  { icon: LayoutGrid, title: "Browse all projects", href: "/projects", text: "14 verified projects across Indore" },
  { icon: Calculator, title: "Plan your EMI", href: "/services/emi-calculator", text: "See what fits your monthly budget" },
  { icon: FileCheck2, title: "Read the buying guide", href: "/guide", text: "RERA, documents and registry, simply explained" },
];

export default function ThankYouPage() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32">
      <Backdrop />
      <div className="container-site flex flex-col items-center text-center">
        <Reveal>
          <span className="relative grid h-20 w-20 place-items-center rounded-full bg-success/10 text-success">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-success/20" aria-hidden="true" />
            <Check className="relative h-10 w-10" strokeWidth={2.2} />
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="t-eyebrow mt-8 text-muted">Enquiry received</p>
          <h1 className="t-h1 mt-4 max-w-[18ch]">Thanks! Our advisor will call you soon.</h1>
          <p className="t-body-l mx-auto mt-4 max-w-[52ch] text-muted">
            We usually call back within office hours ({site.hours}). Need an answer now? Message us on WhatsApp or call directly.
          </p>
          <p lang="hi" className="hindi mt-2">
            {site.hindiLine}
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Button href={waLink()} variant="whatsapp" size="lg" icon={<WhatsAppIcon />}>
            Chat on WhatsApp
          </Button>
          <Button href={telLink} variant="outline" size="lg" arrow={false}>
            Call {site.phoneDisplay}
          </Button>
        </Reveal>

        <Stagger className="mt-24 grid w-full max-w-[960px] gap-4 text-left md:grid-cols-3">
          {next.map((n) => (
            <RevealItem key={n.href}>
              <Link href={n.href} className="group flex h-full flex-col rounded-md border border-n-150 bg-white p-6 shadow-card transition-[transform,box-shadow] duration-300 ease-out-premium hover:-translate-y-1 hover:shadow-card-hover">
                <n.icon className="h-6 w-6 text-red-500" strokeWidth={1.8} />
                <span className="mt-4 font-bold">{n.title}</span>
                <span className="t-small mt-1 text-muted">{n.text}</span>
                <span className="t-small mt-4 font-semibold text-red-700 transition-transform duration-300 group-hover:translate-x-1">Go →</span>
              </Link>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
