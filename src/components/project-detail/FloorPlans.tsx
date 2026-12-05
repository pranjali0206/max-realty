"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileImage } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { EASE, spring } from "@/lib/motion";
import { useEnquiry } from "@/components/layout/Enquiry";

/** Tabs per unit type / size band. Plans are placeholders until the developer shares them. */
export function FloorPlans({ project }: { project: Project }) {
  const isPlot = project.type === "plots";
  const tabs = project.units?.length ? project.units.map((u) => (isPlot ? u.size : `${u.type} · ${u.size}`)) : [isPlot ? "Master layout" : "[UNIT TYPE]"];
  const [i, setI] = useState(0);
  const { open } = useEnquiry();

  return (
    <div>
      <div role="tablist" aria-label={isPlot ? "Plot sizes" : "Unit types"} className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {tabs.map((t, k) => (
          <button
            key={t}
            role="tab"
            id={`plan-tab-${k}`}
            aria-selected={i === k}
            aria-controls="plan-panel"
            onClick={() => setI(k)}
            className={cn(
              "relative inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-sm font-semibold transition-colors",
              i === k ? "border-red-500 text-white" : "border-n-200 bg-white text-ink hover:border-n-400",
            )}
          >
            {i === k && <motion.span layoutId="plan-pill" transition={spring} className="absolute inset-0 rounded-full bg-red-600" />}
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>
      <div id="plan-panel" role="tabpanel" aria-labelledby={`plan-tab-${i}`} className="mt-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="relative grid aspect-[16/9] place-items-center overflow-hidden rounded-lg border border-dashed border-n-200 bg-n-50"
          >
            <div className="bg-grid absolute inset-0 opacity-80" aria-hidden="true" />
            <svg viewBox="0 0 320 180" className="absolute inset-8 h-[calc(100%-64px)] w-[calc(100%-64px)] opacity-40" aria-hidden="true">
              {isPlot ? (
                <g fill="none" stroke="#16161D" strokeOpacity="0.35" strokeWidth="1.5">
                  {[0, 1, 2, 3, 4, 5].map((c) => (
                    <rect key={`a${c}`} x={16 + c * 48} y="16" width="44" height="60" />
                  ))}
                  {[0, 1, 2, 3, 4, 5].map((c) => (
                    <rect key={`b${c}`} x={16 + c * 48} y="104" width="44" height="60" />
                  ))}
                  <rect x={16 + (i % 6) * 48} y="16" width="44" height="60" fill="#EC1824" fillOpacity="0.25" stroke="#EC1824" />
                </g>
              ) : (
                <g fill="none" stroke="#16161D" strokeOpacity="0.35" strokeWidth="1.5">
                  <rect x="20" y="16" width="280" height="148" />
                  <line x1="140" y1="16" x2="140" y2="164" />
                  <line x1="20" y1="96" x2="140" y2="96" />
                  <line x1="220" y1="16" x2="220" y2="100" />
                  <line x1="140" y1="100" x2="300" y2="100" />
                </g>
              )}
            </svg>
            <div className="relative mx-6 flex max-w-sm flex-col items-center rounded-md bg-white/90 p-6 text-center shadow-soft backdrop-blur">
              <FileImage className="h-6 w-6 text-red-500" strokeWidth={1.8} />
              <p className="mt-3 font-semibold">{isPlot ? "Plot layout" : "Floor plan"}: {tabs[i]}</p>
              <p className="mt-1 text-[14px] text-muted">[PLAN IMAGE] Detailed plan shared on request.</p>
              <button
                onClick={() => open({ project: project.name, mode: "brochure" })}
                className="mt-4 inline-flex min-h-11 items-center rounded-full border-[1.5px] border-red-500 px-5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
              >
                Get the full layout
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
