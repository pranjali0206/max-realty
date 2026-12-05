"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";

export type CheckItem = { title: string; short: string; detail: React.ReactNode };

/**
 * Buyer's own checklist: tick what you've seen, expand any row for the plain-language
 * explanation. Ticks live in component state only (nothing is stored).
 */
export function LegalChecklist({ items }: { items: CheckItem[] }) {
  const [done, setDone] = useState<Set<number>>(new Set());
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  const pct = Math.round((done.size / items.length) * 100);

  const toggle = (i: number) =>
    setDone((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div className="rounded-lg border border-n-150 bg-white shadow-card">
      <div className="flex flex-col gap-3 border-b border-n-150 p-6 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p className="font-semibold text-ink" aria-live="polite">
          <span className="t-num">{done.size}</span> of <span className="t-num">{items.length}</span> checked
        </p>
        <div className="h-2 w-full overflow-hidden rounded-full bg-n-150 sm:w-56" role="progressbar" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={done.size} aria-label="Checklist progress">
          <motion.div className="h-full rounded-full bg-success" animate={{ width: `${pct}%` }} transition={{ duration: 0.4, ease: EASE }} />
        </div>
      </div>
      <ul className="divide-y divide-n-150">
        {items.map((it, i) => {
          const isOpen = open === i;
          const checked = done.has(i);
          const id = `${base}-${i}`;
          return (
            <li key={it.title}>
              <div className="flex items-start gap-4 px-6 py-4 md:px-8">
                <label className="mt-2 grid h-7 w-7 shrink-0 cursor-pointer place-items-center has-[:focus-visible]:rounded-[6px] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-red-500">
                  <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggle(i)} aria-label={`I've checked: ${it.title}`} />
                  <span
                    className={cn(
                      "grid h-6 w-6 place-items-center rounded-[6px] border-[1.5px] transition-colors duration-200",
                      checked ? "border-success bg-success text-white" : "border-n-400 bg-white text-transparent hover:border-red-500",
                    )}
                    aria-hidden="true"
                  >
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                </label>
                <div className="min-w-0 flex-1">
                  <h3>
                    <button
                      type="button"
                      id={`${id}-b`}
                      aria-expanded={isOpen}
                      aria-controls={`${id}-p`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex min-h-11 w-full items-center justify-between gap-4 text-left"
                    >
                      <span>
                        <span className={cn("block text-[17px] font-semibold tracking-[-0.01em] transition-colors group-hover:text-red-700", checked && "text-muted line-through decoration-n-400")}>{it.title}</span>
                        <span className="block text-[14px] text-muted">{it.short}</span>
                      </span>
                      <ChevronDown className={cn("h-5 w-5 shrink-0 text-muted transition-transform duration-300", isOpen && "rotate-180 text-red-500")} aria-hidden="true" />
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
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="max-w-[68ch] pb-2 pt-2 text-[15px] leading-relaxed text-n-800">{it.detail}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
