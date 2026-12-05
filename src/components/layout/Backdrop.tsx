"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Section background: faint 56px grid (with a gentle parallax) + soft red glow blobs
 * drifting on 26–32s loops. Use sparingly behind key sections.
 */
export function Backdrop({ glows = "both", grid = true, className }: { glows?: "left" | "right" | "both" | "none"; grid?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  return (
    <div ref={ref} className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)} aria-hidden="true">
      {grid && <motion.div style={{ y }} className="bg-grid mask-fade-y absolute -inset-y-10 inset-x-0 opacity-70" />}
      {(glows === "left" || glows === "both") && (
        <div className="animate-drift absolute -left-32 top-10 h-[360px] w-[360px] rounded-full bg-red-500/[0.09] blur-[100px]" />
      )}
      {(glows === "right" || glows === "both") && (
        <div className="animate-drift-slow absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-red-300/[0.16] blur-[110px]" />
      )}
    </div>
  );
}
