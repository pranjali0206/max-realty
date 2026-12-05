import type { Transition, Variants } from "framer-motion";

/** Brand easing: ease-out cubic-bezier(0.22, 1, 0.36, 1). Never linear. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const spring: Transition = { type: "spring", stiffness: 260, damping: 24 };

export const reveal: Transition = { duration: 0.6, ease: EASE };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: reveal },
};

export const stagger = (step = 0.09, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

/** Trigger once at 20% visibility */
export const inView = { once: true, amount: 0.2 } as const;
