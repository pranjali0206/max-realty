"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EASE } from "@/lib/motion";

/**
 * The ONE red word/phrase in a heading. Each word is revealed by a soft left→right mask wipe
 * (transform-only: a sliding window with a counter-sliding inner span), staggered word by word,
 * so long phrases still wrap naturally on mobile. Triggered by the static wrapper so the
 * off-screen (clipped) spans never block the in-view check.
 * Reduced motion is handled by the root <MotionConfig reducedMotion="user"> (the wipe becomes instant);
 * no separate branch here, because rendering different markup on the client breaks hydration.
 */
export function AccentWord({ children, dark = false, color: colorClass }: { children: string; dark?: boolean; /** overrides the red / dark-accent colour */ color?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const words = String(children).split(" ");
  const color = colorClass ?? (dark ? "text-dark-accent" : "text-red-500");

  return (
    <span ref={ref} className={color}>
      <span className="sr-only">{children}</span>
      {words.map((w, i) => {
        const t = { duration: 0.7, ease: EASE, delay: 0.15 + i * 0.08 };
        return (
          <span key={i} aria-hidden="true">
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span className="inline-block" initial={{ x: "-101%" }} animate={inView ? { x: "0%" } : undefined} transition={t}>
                <motion.span className="inline-block" initial={{ x: "101%" }} animate={inView ? { x: "0%" } : undefined} transition={t}>
                  {w}
                </motion.span>
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </span>
  );
}
