"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { F, LeadForm } from "@/components/forms/LeadForm";
import { Button } from "@/components/ui/Button";
import { waService } from "@/data/site";
import { EASE } from "@/lib/motion";

type Mode = "visit" | "enquire" | "brochure";
/** `service` pre-selects the Service field (service pages); `message` pre-fills the message. */
type OpenArgs = { project?: string; mode?: Mode; service?: string; message?: string };

const Ctx = createContext<{ open: (a?: OpenArgs) => void }>({ open: () => {} });
export const useEnquiry = () => useContext(Ctx);

const copy: Record<Mode, { title: string; sub: string; cta: string }> = {
  visit: { title: "Book a free site visit", sub: "Tell us where you'd like to go. We'll plan the route and call to fix a time.", cta: "Book my visit" },
  enquire: { title: "Talk to an advisor", sub: "Share a few details and an advisor will call you back.", cta: "Send enquiry" },
  brochure: { title: "Get the brochure", sub: "We'll share the brochure on WhatsApp and call if you have questions.", cta: "Send me the brochure" },
};

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [args, setArgs] = useState<OpenArgs | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const open = useCallback((a: OpenArgs = {}) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setArgs(a);
  }, []);
  const close = useCallback(() => {
    setArgs(null);
    setTimeout(() => lastFocus.current?.focus(), 50);
  }, []);

  useEffect(() => {
    if (!args) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    setTimeout(() => panel.current?.querySelector<HTMLElement>("input")?.focus(), 350);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [args, close]);

  const mode = args?.mode ?? "visit";
  const c = copy[mode];

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {args && (
          <motion.div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={close} aria-hidden="true" />
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-labelledby="enq-title"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-lg bg-white p-6 shadow-card-hover sm:max-w-[520px] sm:rounded-lg sm:p-8"
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-n-200 sm:hidden" aria-hidden="true" />
              <button onClick={close} aria-label="Close" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-n-100 hover:text-ink">
                <X className="h-5 w-5" />
              </button>
              <p className="t-eyebrow text-red-700">{args.service ?? (args.project && args.project !== "Not sure yet" ? args.project : "Max Realty")}</p>
              <h2 id="enq-title" className="mt-2 text-[28px] font-extrabold leading-tight tracking-[-0.02em]">
                {args.service ? "Talk to an expert" : c.title}
              </h2>
              <p className="mt-2 text-muted">{args.service ? "Share a few details and an advisor who handles this will call you back." : c.sub}</p>
              {args.service ? (
                <LeadForm
                  className="mt-6"
                  source={`modal:service`}
                  fields={[F.name, F.phone, F.service, F.messageOptional]}
                  defaults={{ service: args.service, ...(args.message ? { message: args.message } : {}) }}
                  submitLabel="Request a call"
                  waHref={waService(args.service)}
                />
              ) : (
                <LeadForm
                  className="mt-6"
                  source={`modal:${mode}`}
                  fields={mode === "brochure" ? [F.name, F.phone] : [F.name, F.phone, F.project, F.timeline]}
                  defaults={args.project ? { project: args.project } : {}}
                  submitLabel={c.cta}
                  waProject={args.project}
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

/** Any "Enquire" / "Book a site visit" button. Opens the modal. */
export function EnquireButton({
  project,
  service,
  mode = "visit",
  children,
  ...btn
}: { project?: string; service?: string; mode?: Mode; children: React.ReactNode } & Omit<React.ComponentProps<typeof Button>, "href" | "onClick" | "children">) {
  const { open } = useEnquiry();
  return (
    <Button {...(btn as object)} onClick={() => open({ project, service, mode })}>
      {children}
    </Button>
  );
}
