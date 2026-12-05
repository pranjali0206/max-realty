"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

const slider = cn(
  "h-11 w-full cursor-pointer appearance-none bg-transparent",
  // WebKit track + thumb
  "[&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full",
  "[&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--color-red-500)_var(--pct),var(--color-n-200)_var(--pct))]",
  "[&::-webkit-slider-thumb]:-mt-[9px] [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full",
  "[&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-red-500 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_4px_12px_rgba(236,24,36,0.28)]",
  "[&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-200 hover:[&::-webkit-slider-thumb]:scale-110 active:[&::-webkit-slider-thumb]:scale-95",
  // Firefox
  "[&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-n-200",
  "[&::-moz-range-progress]:h-1.5 [&::-moz-range-progress]:rounded-full [&::-moz-range-progress]:bg-red-500",
  "[&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-red-500 [&::-moz-range-thumb]:bg-white",
  "focus-visible:outline-none focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-red-500/25 focus-visible:[&::-moz-range-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-red-500/25",
);

/**
 * Slider + editable number box. `display`/`parse` convert between the stored number and the
 * text shown in the box (e.g. Indian grouping for rupees).
 */
export function RangeField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  prefix,
  suffix,
  display = (n) => String(n),
  parse = (s) => Number(s.replace(/[^\d.]/g, "")),
  minLabel,
  maxLabel,
  note,
  boxWidth = "w-40",
  inputMode = "numeric",
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
  prefix?: string;
  suffix?: string;
  display?: (n: number) => string;
  parse?: (s: string) => number;
  minLabel: string;
  maxLabel: string;
  note?: string;
  boxWidth?: string;
  inputMode?: "numeric" | "decimal";
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const pct = ((value - min) / (max - min)) * 100;
  const clamp = (n: number) => Math.min(max, Math.max(min, Math.round(n / step) * step));

  const commit = () => {
    if (draft === null) return;
    const n = parse(draft);
    if (!Number.isNaN(n)) onChange(clamp(n));
    setDraft(null);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <label htmlFor={`${id}-r`} className="text-[15px] font-semibold text-ink">
            {label}
          </label>
          {note && <p className="t-small mt-0.5 text-muted">{note}</p>}
        </div>
        <div className={cn("flex h-12 items-center rounded-sm border border-n-200 bg-white px-3 transition-[border-color,box-shadow] focus-within:border-red-500 focus-within:ring-4 focus-within:ring-red-500/15", boxWidth)}>
          {prefix && <span className="font-semibold text-muted">{prefix}</span>}
          <input
            id={`${id}-n`}
            aria-label={`${label} value`}
            inputMode={inputMode}
            className="t-num w-full min-w-0 bg-transparent px-1 text-right text-[17px] text-ink outline-none focus-visible:outline-none"
            value={draft ?? display(value)}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && commit()}
          />
          {suffix && <span className="shrink-0 font-semibold text-muted">{suffix}</span>}
        </div>
      </div>
      <input
        id={`${id}-r`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={`${prefix ?? ""}${display(value)}${suffix ? ` ${suffix}` : ""}`}
        className={cn(slider, "mt-2")}
        style={{ ["--pct" as string]: `${pct}%` }}
      />
      <div className="t-small flex justify-between text-muted">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}
