"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeUp, inView, reveal, stagger } from "@/lib/motion";

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Single element fade-up (opacity 0→1, y 24→0), once at 20% visibility. */
export function Reveal({ delay = 0, y = 24, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ ...reveal, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers its <RevealItem> children by 80–100ms. */
export function Stagger({ step = 0.09, delay = 0, children, ...rest }: HTMLMotionProps<"div"> & { step?: number; delay?: number }) {
  return (
    <motion.div variants={stagger(step, delay)} initial="hidden" whileInView="show" viewport={inView} {...rest}>
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, ...rest }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={fadeUp} {...rest}>
      {children}
    </motion.div>
  );
}

export function RevealLi({ children, ...rest }: HTMLMotionProps<"li">) {
  return (
    <motion.li variants={fadeUp} {...rest}>
      {children}
    </motion.li>
  );
}
