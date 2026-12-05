"use client";

import { useSearchParams } from "next/navigation";
import { F, LeadForm } from "@/components/forms/LeadForm";
import { waService } from "@/data/site";
import { emi } from "@/lib/emi";
import { groupIN, rupeesCompact } from "@/lib/format";

/** Reads ?amount=&rate=&years= (sent by the EMI calculator) into a readable message. */
export function emiMessageFromParams(p: URLSearchParams | null) {
  const amount = Number(p?.get("amount"));
  const rate = Number(p?.get("rate"));
  const years = Number(p?.get("years"));
  if (!(amount > 0 && rate >= 0 && years > 0)) return "";
  return `EMI plan: loan ${rupeesCompact(amount)} at ${rate}% for ${years} years (about ₹${groupIN(emi(amount, rate, years))}/month). Please help me get it sanctioned.`;
}

function PrefilledForm({ service, source }: { service: string; source: string }) {
  const message = emiMessageFromParams(useSearchParams());
  return <Form service={service} source={source} message={message} />;
}

function Form({ service, source, message }: { service: string; source: string; message?: string }) {
  return (
    <LeadForm
      key={message ?? ""}
      className="mt-6"
      source={source}
      fields={[F.name, F.phone, F.service, F.messageOptional]}
      defaults={{ service, ...(message ? { message } : {}) }}
      submitLabel="Request a call back"
      waHref={waService(service)}
    />
  );
}

/** Inline form at the bottom of every service page. Wrap in <Suspense> (reads search params). */
export function ServiceEnquiryForm({ service, source, prefill = true }: { service: string; source: string; prefill?: boolean }) {
  return prefill ? <PrefilledForm service={service} source={source} /> : <Form service={service} source={source} />;
}
