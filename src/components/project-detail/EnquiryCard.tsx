"use client";

import { CalendarCheck, Download, ShieldCheck } from "lucide-react";
import type { Project } from "@/data/projects";
import { site, telLink, waLink } from "@/data/site";
import { priceLabel } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { useEnquiry } from "@/components/layout/Enquiry";

/** Desktop sticky enquiry card. Brochure asks for a phone number first (modal "brochure" mode). */
export function EnquiryCard({ project, className }: { project: Project; className?: string }) {
  const { open } = useEnquiry();
  const { main, unit } = priceLabel(project.price);
  return (
    <aside aria-label={`Enquire about ${project.name}`} className={cn("rounded-lg border border-n-150 bg-white p-6 shadow-card", className)}>
      <p className="t-eyebrow text-muted">{unit === "total" ? "Starting price" : "Rate"}</p>
      <p className="mt-2 flex items-baseline gap-1">
        <span className="t-num text-[32px] leading-none tracking-[-0.02em]">{main}</span>
        <span className="text-sm font-semibold text-muted">{unit === "total" ? "onwards" : unit}</span>
      </p>
      <p className="mt-2 text-[13px] text-muted">Indicative. Your advisor confirms the latest price.</p>
      <div className="mt-6 grid gap-3">
        <Button onClick={() => open({ project: project.name, mode: "visit" })} size="lg" className="w-full" magnetic icon={<CalendarCheck strokeWidth={1.8} />} arrow={false}>
          Book free site visit
        </Button>
        <Button href={waLink(project.name)} variant="whatsapp" size="lg" className="w-full" icon={<WhatsAppIcon />}>
          WhatsApp now
        </Button>
        <Button onClick={() => open({ project: project.name, mode: "brochure" })} variant="outline" size="lg" className="w-full" icon={<Download strokeWidth={1.8} />} arrow={false}>
          Download brochure
        </Button>
      </div>
      <div className="mt-6 flex items-start gap-3 border-t border-n-150 pt-6 text-[14px] text-muted">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-red-500" strokeWidth={1.8} />
        <p>
          Prefer to talk? Call{" "}
          <a href={telLink} className="t-num font-semibold text-ink link-u decoration-n-200 hover:text-red-700">
            {site.phoneDisplay}
          </a>
        </p>
      </div>
    </aside>
  );
}

/** Mobile-only CTA row under the title block (the global bottom bar covers Call / WhatsApp / Book). */
export function MobileCtas({ project }: { project: Project }) {
  const { open } = useEnquiry();
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
      <button onClick={() => open({ project: project.name, mode: "visit" })} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-4 text-[15px] font-semibold text-white shadow-red">
        <CalendarCheck className="h-5 w-5" strokeWidth={1.8} /> Free site visit
      </button>
      <button onClick={() => open({ project: project.name, mode: "brochure" })} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-red-500 px-4 text-[15px] font-semibold text-red-600">
        <Download className="h-5 w-5" strokeWidth={1.8} /> Brochure
      </button>
    </div>
  );
}
