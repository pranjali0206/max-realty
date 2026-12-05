"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ChoiceChips, PhoneField, PhotoField, SelectField, TextField } from "@/components/forms/fields";
import { WhatsAppIcon } from "@/components/ui/icons";
import { serviceConfig } from "@/config/services";
import { corridors, waService } from "@/data/site";
import { phoneError, sendEnquiry } from "@/lib/enquiry";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";

const types = ["Plot", "Villa / independent house", "Apartment", "Commercial"] as const;
const areas = [...corridors.map((c) => c.name), "Other area"];
const units = ["sq ft", "sq m", "sq yd"] as const;
const purposes = ["Planning to sell", "Planning to buy", "Just want to know"] as const;
const steps = ["Property type", "Area", "Size", "Photos", "Contact"] as const;

/** "Request a valuation": property type → area/corridor → size → photos (optional) → contact. */
export function ValuationRequestForm() {
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Record<string, string>>({ unit: "sq ft" });
  const [files, setFiles] = useState<File[]>([]);
  const [err, setErr] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const headRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  const set = (k: string, val: string) => {
    setV((s) => ({ ...s, [k]: val }));
    if (err[k]) setErr((e) => ({ ...e, [k]: "" }));
  };

  // Move focus to the step heading for screen-reader and keyboard users (not on first render).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headRef.current?.focus();
  }, [step, state]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (step === 0 && !v.propertyType) e.propertyType = "Please choose a property type.";
    if (step === 1 && !v.area) e.area = "Please choose an area.";
    if (step === 1 && v.area === "Other area" && !v.locality?.trim()) e.locality = "Please enter the locality.";
    if (step === 2 && !(Number(v.size) > 0)) e.size = "Please enter the size as a number.";
    if (step === 4) {
      if (!v.name?.trim()) e.name = "Please enter your name.";
      const p = phoneError(v.phone ?? "");
      if (p) e.phone = p;
    }
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const next = async () => {
    if (!validate()) return;
    if (step < steps.length - 1) return setStep(step + 1);
    setState("sending");
    await sendEnquiry({ ...v, service: "Property Valuation", size: `${v.size} ${v.unit}` }, "service:property-valuation:request", files);
    setState("done");
  };

  if (state === "done") {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="flex flex-col items-center py-10 text-center" role="status">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-success/10 text-success">
          <Check className="h-8 w-8" strokeWidth={2.2} aria-hidden="true" />
        </span>
        <h3 ref={headRef} tabIndex={-1} className="t-h3 mt-6 outline-none">
          Thanks! Request received.
        </h3>
        <p className="mt-2 max-w-sm text-muted">Our advisor will share a valuation within {serviceConfig.valuation.turnaroundDays} working days. We may call to confirm a few details.</p>
        <a href={waService("Property Valuation")} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-success px-6 font-semibold text-white transition hover:brightness-95">
          <WhatsAppIcon /> Send more photos on WhatsApp
        </a>
      </motion.div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        next();
      }}
    >
      {/* Progress */}
      <ol className="flex gap-1.5" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className="flex-1">
            <span className={cn("block h-1.5 rounded-full transition-colors duration-300", i <= step ? "bg-red-500" : "bg-n-150")} aria-hidden="true" />
            <span className="sr-only">
              {s}
              {i < step ? " (done)" : i === step ? " (current)" : ""}
            </span>
          </li>
        ))}
      </ol>
      <p className="t-small mt-3 text-muted">
        Step {step + 1} of {steps.length}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25, ease: EASE }} className="mt-2 min-h-[260px]">
          <h3 ref={headRef} tabIndex={-1} className="text-[22px] font-bold tracking-[-0.01em] outline-none">
            {["What kind of property is it?", "Where is it?", "How big is it?", "Add photos (optional)", "Where should we send the valuation?"][step]}
          </h3>

          <div className="mt-6 grid gap-4">
            {step === 0 && (
              <>
                <ChoiceChips legend="Property type" name="propertyType" options={types} value={v.propertyType ?? ""} onChange={(x) => set("propertyType", x)} />
                {err.propertyType && <p role="alert" className="text-[13px] font-medium text-red-700">{err.propertyType}</p>}
              </>
            )}
            {step === 1 && (
              <>
                <ChoiceChips legend="Area / corridor" name="area" options={areas} value={v.area ?? ""} onChange={(x) => set("area", x)} />
                {err.area && <p role="alert" className="text-[13px] font-medium text-red-700">{err.area}</p>}
                <TextField
                  label={v.area === "Other area" ? "Locality" : "Locality or project name (optional)"}
                  required={v.area === "Other area"}
                  value={v.locality ?? ""}
                  onChange={(e) => set("locality", e.target.value)}
                  error={err.locality}
                />
              </>
            )}
            {step === 2 && (
              <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
                <TextField
                  label={v.propertyType === "Plot" ? "Plot size" : "Plot or built-up size"}
                  required
                  inputMode="decimal"
                  value={v.size ?? ""}
                  onChange={(e) => set("size", e.target.value.replace(/[^\d.]/g, ""))}
                  error={err.size}
                  hint={v.propertyType === "Plot" ? "Frontage and road width help too. Our advisor will ask on the call." : undefined}
                />
                <SelectField label="Unit" options={units} value={v.unit} onChange={(e) => set("unit", e.target.value)} />
              </div>
            )}
            {step === 3 && (
              <PhotoField
                label="Add photos of the property and road"
                files={files}
                onChange={setFiles}
                maxFiles={serviceConfig.uploads.maxFiles}
                maxMb={serviceConfig.uploads.maxMb}
                accept={serviceConfig.uploads.accept}
              />
            )}
            {step === 4 && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField label="Your name" required autoComplete="name" value={v.name ?? ""} onChange={(e) => set("name", e.target.value)} error={err.name} />
                  <PhoneField label="Phone" required value={v.phone ?? ""} onChange={(e) => set("phone", e.target.value.replace(/[^\d ]/g, ""))} error={err.phone} />
                </div>
                <ChoiceChips legend="Why do you need it? (optional)" name="purpose" options={purposes} value={v.purpose ?? ""} onChange={(x) => set("purpose", x)} />
              </>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-n-150 pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => setStep(step - 1)} className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold text-ink hover:text-red-700">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={state === "sending"}
          className="btn-shine relative inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full bg-red-600 px-6 font-semibold text-white shadow-red transition-colors hover:bg-red-700 disabled:opacity-70"
        >
          {state === "sending" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending
            </>
          ) : step === steps.length - 1 ? (
            <>
              Request valuation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              {step === 3 && files.length === 0 ? "Skip" : "Next"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      {step === 4 && <p className="mt-3 text-center text-[13px] text-muted">By sending, you agree we may contact you about your request.</p>}
    </form>
  );
}
