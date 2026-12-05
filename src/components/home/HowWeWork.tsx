"use client";

import { motion, useInView, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { processSteps } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EnquireButton } from "@/components/layout/Enquiry";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * 5-step timeline. The dotted line draws itself as you scroll; each numbered circle pops in
 * (scale 0.6→1) once the line reaches it. Horizontal on desktop, vertical on mobile.
 */
export function HowWeWork() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 85%", "end 55%"] });
  // Monotonic: once drawn, the line stays drawn when scrolling back up.
  const drawn = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => v > drawn.get() && drawn.set(v));
  const progress = useSpring(drawn, { stiffness: 120, damping: 30 });
  const [reached, setReached] = useState(0);
  const inView = useInView(track, { once: true, amount: 0.3 });

  useMotionValueEvent(progress, "change", (v) => {
    const n = Math.min(processSteps.length, Math.floor(v * (processSteps.length - 1) + 1.02));
    setReached((r) => Math.max(r, n));
  });

  return (
    <section className="section-y relative">
      <div className="container-site">
        <SectionHeader eyebrow="How we work" title="Five steps, {accent}" accent="one advisor." intro="No hand-offs between teams. The person you meet on day one stays with you till registry." />

        <div ref={track} className="relative mt-12 lg:mt-16">
          {/* Line: horizontal (desktop) */}
          <div className="absolute left-[10%] right-[10%] top-7 hidden h-[2px] lg:block" aria-hidden="true">
            <div className="absolute inset-0 [background-image:radial-gradient(circle,#E4E4EA_1.5px,transparent_1.6px)] [background-size:12px_2px]" />
            <motion.div
              style={{ scaleX: progress }}
              className="absolute inset-0 origin-left [background-image:radial-gradient(circle,#EC1824_1.5px,transparent_1.6px)] [background-size:12px_2px]"
            />
          </div>
          {/* Line: vertical (mobile) */}
          <div className="absolute bottom-8 left-7 top-7 w-[2px] lg:hidden" aria-hidden="true">
            <div className="absolute inset-0 [background-image:radial-gradient(circle,#E4E4EA_1.5px,transparent_1.6px)] [background-size:2px_12px]" />
            <motion.div
              style={{ scaleY: progress }}
              className="absolute inset-0 origin-top [background-image:radial-gradient(circle,#EC1824_1.5px,transparent_1.6px)] [background-size:2px_12px]"
            />
          </div>

          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((s, i) => {
              const on = inView && reached > i;
              return (
                <li key={s.title} className="flex gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={on ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0.35 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className={cn(
                      "relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full text-[20px] font-extrabold ring-8 ring-white transition-colors duration-300",
                      on ? "bg-red-500 text-white shadow-red" : "bg-n-100 text-muted",
                    )}
                    aria-hidden="true"
                  >
                    <span className="t-num">{i + 1}</span>
                  </motion.span>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={on ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 8 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="pt-2 lg:max-w-[200px] lg:pt-6"
                  >
                    <h3 className="text-[18px] font-bold leading-snug tracking-[-0.01em]">
                      <span className="sr-only">Step {i + 1}: </span>
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[15px] text-muted">{s.desc}</p>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:mt-16 lg:justify-center">
          <EnquireButton mode="enquire" size="lg" magnetic>
            Share your requirement
          </EnquireButton>
          <p className="text-[15px] text-muted">Takes 2 minutes. An advisor calls you back.</p>
        </Reveal>
      </div>
    </section>
  );
}
