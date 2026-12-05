"use client";

import { CalendarCheck } from "lucide-react";
import { useEnquiry } from "@/components/layout/Enquiry";
import { WhatsAppIcon } from "@/components/ui/icons";
import { waLink } from "@/data/site";
import { heroBtn } from "./PhotoHero";

/** Hero buttons for the projects pages: open the enquiry modal + WhatsApp. */
export function HeroActions({ project, primary }: { project?: string; primary: string }) {
  const { open } = useEnquiry();
  return (
    <>
      <button type="button" onClick={() => open({ project, mode: project ? "visit" : "enquire" })} className={heroBtn.primary}>
        <CalendarCheck className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        {primary}
      </button>
      <a href={waLink(project)} target="_blank" rel="noopener noreferrer" className={heroBtn.ghost}>
        <WhatsAppIcon />
        WhatsApp us
      </a>
    </>
  );
}
