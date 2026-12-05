"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId } from "react";
import { budgetOptions, statusLabels, typeLabels, type ProjectType } from "@/data/projects";
import { corridors } from "@/data/site";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";
import { sortLabels, type Filters } from "./filters";

type Set = <K extends keyof Filters>(k: K, v: Filters[K]) => void;

const typeOptions: (ProjectType | "all")[] = ["all", "plots", "villas", "apartments", "commercial"];

/** Type chips with a sliding red pill between options. */
export function TypeChips({ value, onChange, layoutKey }: { value: Filters["type"]; onChange: (v: Filters["type"]) => void; layoutKey: string }) {
  return (
    <div role="radiogroup" aria-label="Property type" className="flex flex-wrap gap-2">
      {typeOptions.map((t) => {
        const on = value === t;
        return (
          <button
            key={t}
            role="radio"
            aria-checked={on}
            onClick={() => onChange(t)}
            className={cn(
              "relative inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors duration-200",
              on ? "border-red-500 text-white" : "border-n-200 bg-white text-ink hover:border-n-400",
            )}
          >
            {on && <motion.span layoutId={`type-pill-${layoutKey}`} transition={spring} className="absolute inset-0 rounded-full bg-red-600" />}
            <span className="relative">{t === "all" ? "All types" : typeLabels[t]}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Compact select used in the sticky bar. Label is real but visually hidden in compact mode. */
export function MiniSelect({
  label,
  value,
  onChange,
  options,
  compact = true,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  compact?: boolean;
  className?: string;
}) {
  const id = useId();
  const active = value !== options[0]?.value;
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className={compact ? "sr-only" : "mb-2 block text-[13px] font-semibold text-ink"}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "h-11 w-full cursor-pointer appearance-none rounded-sm border bg-white pl-4 pr-10 text-sm font-semibold outline-none transition-[border-color,box-shadow] duration-200 hover:border-n-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/15",
            !compact && "h-14 text-[16px]",
            active ? "border-red-300 bg-red-50 text-red-700" : "border-n-200 text-ink",
          )}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.8} />
      </div>
    </div>
  );
}

export const areaOptions = [{ value: "all", label: "All areas" }, ...corridors.map((c) => ({ value: c.id, label: c.name }))];
export const statusOptions = [
  { value: "all", label: "Any status" },
  ...(Object.keys(statusLabels) as (keyof typeof statusLabels)[]).map((k) => ({ value: k, label: statusLabels[k] })),
];
export const budgetSelectOptions = [{ value: "all", label: "Any budget" }, ...budgetOptions.map((b) => ({ value: b.id, label: b.label }))];
export const sortOptions = (Object.keys(sortLabels) as (keyof typeof sortLabels)[]).map((k) => ({ value: k, label: `Sort: ${sortLabels[k]}` }));

export function SelectRow({ f, set, compact = true }: { f: Filters; set: Set; compact?: boolean }) {
  return (
    <>
      <MiniSelect compact={compact} label="Area" value={f.corridor} onChange={(v) => set("corridor", v as Filters["corridor"])} options={areaOptions} />
      <MiniSelect compact={compact} label="Status" value={f.status} onChange={(v) => set("status", v as Filters["status"])} options={statusOptions} />
      <MiniSelect compact={compact} label="Budget" value={f.budget} onChange={(v) => set("budget", v as Filters["budget"])} options={budgetSelectOptions} />
    </>
  );
}
