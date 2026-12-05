"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Counts up from 0 over 1.6s (ease-out) when it enters view. Indian digit grouping. */
export function Counter({ to, suffix = "", duration = 1.6 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    // Reduced motion: jump straight to the final value. (Rendering `to` directly would differ from the
    // server HTML and break hydration, because the preference is only known on the client.)
    const c = animate(0, to, { duration: reduce ? 0 : duration, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref} className="t-num" aria-label={`${to.toLocaleString("en-IN")}${suffix}`}>
      <span aria-hidden="true">
        {n.toLocaleString("en-IN")}
        {suffix}
      </span>
    </span>
  );
}
