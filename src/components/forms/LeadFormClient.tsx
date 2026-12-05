"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { waLink } from "@/data/site";
import type { FieldDef } from "./LeadForm";
import { cn } from "@/lib/cn";
import { EASE, spring } from "@/lib/motion";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ChoiceChips, ConsentField, PhoneField, PhotoField, SelectField, TextAreaField, TextField } from "./fields";
import { phoneError, sendEnquiry } from "@/lib/enquiry";
import { serviceConfig } from "@/config/services";

type Props = {
  fields: FieldDef[];
  source: string;
  submitLabel?: string;
  defaults?: Record<string, string>;
  columns?: 1 | 2;
  /** Text shown after a successful submit */
  successTitle?: string;
  successText?: string;
  waProject?: string;
  /** Overrides the WhatsApp link shown after submit (e.g. a service-specific message). */
  waHref?: string;
  className?: string;
  onDone?: () => void;
};

export function LeadForm({
  fields,
  source,
  submitLabel = "Send enquiry",
  defaults = {},
  columns = 1,
  successTitle = "Thanks! Our advisor will call you soon.",
  successText = "Usually within working hours. Want an answer right now? Message us on WhatsApp.",
  waProject,
  waHref,
  className,
}: Props) {
  const [values, setValues] = useState<Record<string, string>>(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "thanks">("idle");
  const [files, setFiles] = useState<File[]>([]);

  const set = (k: string, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.kind === "phone") {
        const err = phoneError(v);
        if (err) e[f.name] = err;
      } else if (f.kind === "consent") {
        if (v !== "yes") e[f.name] = "Please tick the box so we can contact you.";
      } else if ("required" in f && f.required && !v) {
        e[f.name] = `Please enter ${f.label.toLowerCase()}.`;
      } else if (f.kind === "email" && v && !/^\S+@\S+\.\S+$/.test(v)) {
        e[f.name] = "That email doesn't look right.";
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setState("sending");
    await sendEnquiry(values, source, files);
    setState("done");
    setTimeout(() => setState("thanks"), 900);
  };

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {state !== "thanks" ? (
          <motion.form
            key="form"
            noValidate
            onSubmit={submit}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
            className={cn("grid gap-4", columns === 2 && "sm:grid-cols-2")}
          >
            {fields.map((f) => {
              const span = f.span === 2 && columns === 2 ? "sm:col-span-2" : undefined;
              const common = { className: span, error: errors[f.name] };
              switch (f.kind) {
                case "phone":
                  return (
                    <PhoneField
                      {...common}
                      key={f.name}
                      name={f.name}
                      label={f.label}
                      required={f.required}
                      value={values[f.name] ?? ""}
                      onChange={(e) => set(f.name, e.target.value.replace(/[^\d ]/g, ""))}
                    />
                  );
                case "select":
                  return (
                    <SelectField
                      {...common}
                      key={f.name}
                      name={f.name}
                      label={f.label}
                      required={f.required}
                      options={f.options}
                      value={values[f.name] ?? ""}
                      onChange={(e) => set(f.name, e.target.value)}
                    />
                  );
                case "chips":
                  return (
                    <div key={f.name} className={span}>
                      <ChoiceChips legend={f.label} name={f.name} options={f.options} value={values[f.name] ?? ""} onChange={(v) => set(f.name, v)} />
                    </div>
                  );
                case "photos":
                  return (
                    <PhotoField
                      key={f.name}
                      className={span}
                      label={f.label}
                      files={files}
                      onChange={setFiles}
                      maxFiles={serviceConfig.uploads.maxFiles}
                      maxMb={serviceConfig.uploads.maxMb}
                      accept={serviceConfig.uploads.accept}
                    />
                  );
                case "consent":
                  return (
                    <ConsentField
                      key={f.name}
                      className={span}
                      label={f.label}
                      checked={values[f.name] === "yes"}
                      onChange={(c) => set(f.name, c ? "yes" : "")}
                      error={errors[f.name]}
                    />
                  );
                case "textarea":
                  return (
                    <TextAreaField
                      {...common}
                      key={f.name}
                      name={f.name}
                      label={f.label}
                      required={f.required}
                      value={values[f.name] ?? ""}
                      onChange={(e) => set(f.name, e.target.value)}
                    />
                  );
                default:
                  return (
                    <TextField
                      {...common}
                      key={f.name}
                      name={f.name}
                      type={f.kind === "email" ? "email" : "text"}
                      label={f.label}
                      required={f.required}
                      autoComplete={f.autoComplete}
                      value={values[f.name] ?? ""}
                      onChange={(e) => set(f.name, e.target.value)}
                    />
                  );
              }
            })}

            <div className={cn("flex flex-col gap-3 pt-2", columns === 2 && "sm:col-span-2")}>
              <motion.button
                type="submit"
                disabled={state !== "idle"}
                layout
                transition={spring}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "btn-shine relative mx-auto inline-flex min-h-14 items-center justify-center gap-3 overflow-hidden rounded-full font-semibold text-white shadow-red transition-colors duration-200",
                  state === "done" ? "w-14 bg-success" : "w-full bg-red-600 px-7 hover:bg-red-700 active:bg-red-900",
                )}
                aria-live="polite"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {state === "idle" && (
                    <motion.span key="i" className="inline-flex items-center gap-3" exit={{ opacity: 0 }}>
                      {submitLabel}
                      <span className="-mr-3 grid h-8 w-8 place-items-center rounded-full bg-white/20">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </motion.span>
                  )}
                  {state === "sending" && (
                    <motion.span key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                      <Loader2 className="h-5 w-5 animate-spin" /> Sending
                    </motion.span>
                  )}
                  {state === "done" && (
                    <motion.span key="d" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={spring}>
                      <Check className="h-6 w-6" strokeWidth={2.5} aria-label="Sent" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
              <p className="text-center text-[13px] text-muted">By sending, you agree we may contact you about your enquiry.</p>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex flex-col items-center py-6 text-center"
            role="status"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-success/10 text-success">
              <Check className="h-8 w-8" strokeWidth={2.2} />
            </span>
            <h3 className="t-h3 mt-6">{successTitle}</h3>
            <p className="mt-2 max-w-sm text-muted">{successText}</p>
            <a
              href={waHref ?? waLink(waProject ?? values.project)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-success px-6 font-semibold text-white transition hover:brightness-95"
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
