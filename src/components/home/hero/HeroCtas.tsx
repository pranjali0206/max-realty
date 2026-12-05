"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEnquiry } from "@/components/layout/Enquiry";

const MotionLink = motion.create(Link);
const hoverSpring = { type: "spring", stiffness: 260, damping: 22 } as const;
const MAGNET = 6; // px, max pull toward the cursor

export function HeroCtas({ primary, secondary }: { primary: { label: string; href: string }; secondary: { label: string } }) {
  const { open } = useEnquiry();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(0, hoverSpring);
  const y = useSpring(0, hoverSpring);

  // Magnetic pull: desktop mouse only, never with reduced motion.
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current || !window.matchMedia("(min-width: 1024px)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const clamp = (v: number) => Math.max(-MAGNET, Math.min(MAGNET, v));
    x.set(clamp(((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * MAGNET));
    y.set(clamp(((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * MAGNET));
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-center sm:gap-7">
      <MotionLink
        ref={ref}
        href={primary.href}
        style={{ x, y }}
        whileTap={{ scale: 0.98 }}
        onPointerMove={onMove}
        onPointerLeave={reset}
        className="hh-btn inline-flex min-h-[58px] items-center justify-center gap-3 rounded-full px-9 text-[17px] font-semibold text-white shadow-[0_12px_28px_rgba(229,27,39,0.28)]"
      >
        {primary.label}
        <ArrowRight className="hh-arrow h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
      </MotionLink>

      <span className="hidden h-10 w-px bg-[#d9d2d2] sm:block" aria-hidden="true" />

      <button
        type="button"
        onClick={() => open({ mode: "enquire" })}
        className="hh-link inline-flex min-h-11 items-center justify-center rounded-none text-[17px] font-medium text-ink sm:justify-start"
      >
        <span className="relative pb-1.5">
          {secondary.label}
          <span className="hh-underline absolute inset-x-0 bottom-0 h-[2px] bg-ink" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
