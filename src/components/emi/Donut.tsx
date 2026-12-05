"use client";

import { motion } from "framer-motion";
import { rupeesCompact } from "@/lib/format";
import { EASE } from "@/lib/motion";

const R = 70;
const C = 2 * Math.PI * R;

/** Principal (red-500) vs interest (red-200) donut with centre label. */
export function Donut({ principal, interest }: { principal: number; interest: number }) {
  const total = principal + interest || 1;
  const pShare = principal / total;
  const pPct = Math.round(pShare * 100);
  const pLen = C * pShare;

  return (
    // Container query: side-by-side only when the card itself is wide enough (the results column is narrow at ~1024px).
    <div className="@container">
    <figure className="flex flex-col items-center gap-6 @md:flex-row @md:gap-8">
      <svg
        viewBox="0 0 180 180"
        className="h-44 w-44 shrink-0"
        role="img"
        aria-label={`Principal ${rupeesCompact(principal)} (${pPct}%), interest ${rupeesCompact(interest)} (${100 - pPct}%)`}
      >
        <g transform="rotate(-90 90 90)">
        <circle cx="90" cy="90" r={R} fill="none" stroke="var(--color-red-200)" strokeWidth="20" />
        <motion.circle
          cx="90"
          cy="90"
          r={R}
          fill="none"
          stroke="var(--color-red-500)"
          strokeWidth="20"
          strokeLinecap="butt"
          initial={false}
          animate={{ strokeDasharray: `${pLen} ${C - pLen}` }}
          transition={{ duration: 0.6, ease: EASE }}
        />
        </g>
        <g>
          <text x="90" y="86" textAnchor="middle" className="fill-ink text-[26px] font-extrabold" style={{ fontVariantNumeric: "tabular-nums" }}>
            {pPct}%
          </text>
          <text x="90" y="108" textAnchor="middle" className="fill-muted text-[12px] font-semibold">
            principal
          </text>
        </g>
      </svg>
      <figcaption className="w-full space-y-3">
        <Legend swatch="bg-red-500" label="Principal" value={rupeesCompact(principal)} pct={pPct} />
        <Legend swatch="bg-red-200" label="Total interest" value={rupeesCompact(interest)} pct={100 - pPct} />
      </figcaption>
    </figure>
    </div>
  );
}

function Legend({ swatch, label, value, pct }: { swatch: string; label: string; value: string; pct: number }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-n-150 pb-3 last:border-0">
      <span className="flex items-center gap-2 whitespace-nowrap text-[15px] text-n-800">
        <span className={`h-3 w-3 rounded-full ${swatch}`} aria-hidden="true" />
        {label}
      </span>
      <span className="whitespace-nowrap text-right">
        <span className="t-num text-[16px] text-ink">{value}</span>
        <span className="t-small ml-2 text-muted">{pct}%</span>
      </span>
    </div>
  );
}
