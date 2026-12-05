"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";

export type QA = { q: string; a: React.ReactNode };

/** Accessible accordion: smooth height animation, plus→minus icon, one open at a time. */
export function Accordion({ items, defaultOpen = 0, className }: { items: QA[]; defaultOpen?: number | null; className?: string }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  return (
    <div className={cn("divide-y divide-n-150 rounded-lg border border-n-150 bg-white shadow-card", className)}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={it.q}>
            <h3>
              <button
                id={`${id}-b`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex min-h-16 w-full items-center justify-between gap-6 px-6 py-5 text-left text-[17px] font-semibold tracking-[-0.01em] transition-colors hover:text-red-700 md:px-8"
              >
                {it.q}
                <span
                  className={cn(
                    "relative grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    isOpen ? "border-red-500 bg-red-500 text-white" : "border-n-200 text-ink group-hover:border-red-500",
                  )}
                  aria-hidden="true"
                >
                  <span className="absolute h-[1.8px] w-3.5 rounded-full bg-current" />
                  <motion.span
                    className="absolute h-3.5 w-[1.8px] rounded-full bg-current"
                    animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-p`}
                  role="region"
                  aria-labelledby={`${id}-b`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="max-w-[68ch] px-6 pb-6 text-muted md:px-8">{it.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
