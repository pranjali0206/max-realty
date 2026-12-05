"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

/** Set after the first client mount; never set on the server. */
let hydrated = false;

/**
 * Route transition: quick fade + 12px slide (300ms) on client-side navigation.
 * The first (server-rendered) load is NOT faded in: rendering the SSR HTML at opacity 0
 * would hide the page until JavaScript hydrates and push LCP back by seconds on mobile.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [animateIn] = useState(() => hydrated);
  useEffect(() => {
    hydrated = true;
  }, []);

  return (
    <motion.div initial={animateIn ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }}>
      {children}
    </motion.div>
  );
}
