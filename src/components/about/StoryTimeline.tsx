"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Building2, Flag, Handshake, Users, type LucideIcon } from "lucide-react";
import { EASE } from "@/lib/motion";

type Milestone = { year: string; title: string; text: string; icon: LucideIcon };

const milestones: Milestone[] = [
  { year: "2014", title: "Max Realty is founded", text: "Prashant Goyal opens the first office in Indore with one promise: show buyers only projects he would buy himself.", icon: Flag },
  { year: "[YEAR]", title: "[MILESTONE]", text: "[One line, e.g. first developer partnership or first township sold out.]", icon: Handshake },
  { year: "[YEAR]", title: "[MILESTONE]", text: "[One line, e.g. moved to the Bengali Square office.]", icon: Building2 },
  { year: "[YEAR]", title: "[MILESTONE]", text: "[One line, e.g. MP RERA agent registration, NRI desk or reel channel.]", icon: BadgeCheck },
  { year: "Today", title: "[X]+ families served", text: "Still one advisor from first visit to registry. [CONFIRM NUMBER BEFORE LAUNCH]", icon: Users },
];

/** Soft pastel discs with a coloured glow behind each (mint → teal → aqua → sky → periwinkle). */
const tones = [
  { disc: "linear-gradient(145deg,#e3f4ea,#c3e5d2)", edge: "#9fcdb3", glow: "#6fb88f", ink: "#1f5a3f" },
  { disc: "linear-gradient(145deg,#c8eeee,#93d6d8)", edge: "#6dbcc0", glow: "#2aa3a8", ink: "#155e63" },
  { disc: "linear-gradient(145deg,#e6f7f8,#c4e7ea)", edge: "#9ccfd4", glow: "#d59a4a", ink: "#245c63" },
  { disc: "linear-gradient(145deg,#cfe1fa,#a6c6f2)", edge: "#84a9e2", glow: "#3f66d0", ink: "#1f3f86" },
  { disc: "linear-gradient(145deg,#e1ecfd,#c2d6f7)", edge: "#a3bdea", glow: "#5a80e0", ink: "#2a4790" },
];

// geometry, in the SVG's 1000 × 300 box: disc centres alternate between a high and a low lane
const N = milestones.length;
const cx = (i: number) => ((i + 0.5) * 1000) / N;
const HIGH = 80;
const LOW = 220;
const cy = (i: number) => (i % 2 === 0 ? HIGH : LOW);
const R = 14; // corner radius of the elbows

/** One continuous stepped line: in from the left, elbow down/up between each pair of discs, out to the right. */
const path = (() => {
  let d = `M0 ${cy(0)} H${cx(0)}`;
  for (let i = 0; i < N - 1; i++) {
    const y1 = cy(i);
    const y2 = cy(i + 1);
    const xm = (cx(i) + cx(i + 1)) / 2;
    const dir = y2 > y1 ? 1 : -1;
    d += ` H${xm - R} Q${xm} ${y1} ${xm} ${y1 + dir * R} V${y2 - dir * R} Q${xm} ${y2} ${xm + R} ${y2} H${cx(i + 1)}`;
  }
  return d + ` H1000`;
})();

/**
 * Horizontal story timeline, after a "soft discs on a stepped line" infographic: five pastel discs zig-zag
 * between two lanes, joined by one thin line that draws itself in. Text sits above the high discs and
 * below the low ones. Narrow screens scroll it sideways (it stays horizontal everywhere).
 */
export function StoryTimeline() {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] md:mx-0 md:px-0">
      <div className="relative mx-auto min-w-[1040px] max-w-[1120px] md:min-w-[900px]">
        {/* text above the high discs */}
        <div className="grid grid-cols-5" aria-hidden="true">
          {milestones.map((m, i) => (
            <div key={i} className="flex h-[170px] items-end justify-center px-3 pb-2 md:h-[150px]">
              {i % 2 === 0 && <Caption m={m} i={i} />}
            </div>
          ))}
        </div>

        {/* the band: line + discs */}
        <div role="list" aria-label="Max Realty timeline" className="relative h-[300px]">
          <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <motion.path
              d={path}
              fill="none"
              stroke="#3a4656"
              strokeWidth={1.4}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 2.2, ease: EASE }}
            />
          </svg>
          {/* small hollow dots where each branch leaves its disc */}
          {milestones.slice(0, -1).map((_, i) => (
            <span
              key={`dot${i}`}
              className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.4px] border-[#3a4656] bg-[#eef4fb]"
              style={{ left: `${(cx(i) + 78) / 10}%`, top: cy(i) }}
              aria-hidden="true"
            />
          ))}

          {milestones.map((m, i) => {
            const t = tones[i % tones.length];
            const Icon = m.icon;
            return (
              <div role="listitem" key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${cx(i) / 10}%`, top: cy(i) }}>
                <span className="sr-only">
                  {m.year}: {m.title}. {m.text}
                </span>
                {/* coloured glow, offset down-right like a soft cast shadow */}
                <span
                  className="absolute left-[38%] top-[42%] -z-10 h-[150px] w-[150px] rounded-full opacity-55 blur-[34px]"
                  style={{ background: t.glow }}
                  aria-hidden="true"
                />
                <motion.span
                  initial={{ scale: 0.7, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.25 + i * 0.18 }}
                  className="group relative grid h-[132px] w-[132px] place-items-center rounded-full transition-transform duration-300 ease-out hover:-translate-y-1 lg:h-[148px] lg:w-[148px]"
                  style={{
                    background: t.disc,
                    boxShadow: `inset 0 2px 0 rgba(255,255,255,0.75), inset 0 -3px 0 ${t.edge}, 0 3px 0 ${t.edge}, 0 18px 30px -16px rgba(30,50,80,0.35)`,
                  }}
                  aria-hidden="true"
                >
                  <span className="flex flex-col items-center gap-2">
                    <span className="grid h-11 w-11 place-items-center rounded-full border-[1.5px]" style={{ borderColor: t.ink, color: t.ink }}>
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <span className="t-num text-[17px] font-bold tracking-[-0.01em]" style={{ color: t.ink }}>
                      {m.year}
                    </span>
                  </span>
                </motion.span>
              </div>
            );
          })}
        </div>

        {/* text below the low discs */}
        <div className="grid grid-cols-5" aria-hidden="true">
          {milestones.map((m, i) => (
            <div key={i} className="flex h-[170px] items-start justify-center px-3 pt-2 md:h-[150px]">
              {i % 2 === 1 && <Caption m={m} i={i} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Caption({ m, i }: { m: Milestone; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: i % 2 === 0 ? -12 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.35 + i * 0.18 }}
      className="max-w-[24ch] text-center"
    >
      <p className="text-[17px] font-bold leading-snug tracking-[-0.01em] text-ink">{m.title}</p>
      <p className="mt-1.5 text-[14px] leading-[1.55] text-muted">{m.text}</p>
    </motion.div>
  );
}
