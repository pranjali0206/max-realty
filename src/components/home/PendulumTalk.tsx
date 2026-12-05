"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { pendulum as P } from "@/content/pendulum";
import { waText } from "@/data/site";

const T = 2.2; // seconds for a full left → right → left swing
const A_MAX_DESKTOP = 28; // degrees
const A_MAX_MOBILE = 24;

type Geo = { px: number; py: number; L: number; A: number; bx: number; by: number; bw: number; bh: number; hm: number; W: number };

/**
 * Pendulum wipe. The string is a moving split line through two stacked headlines: everything LEFT of the
 * line shows "LET'S TALK!", everything RIGHT of it shows the current question. Each frame the line through
 * the pivot and the bob is turned into two clip-path polygons. No fades or slides: the wipe is the only
 * transition. The question changes at the RIGHT extreme, while it is completely hidden.
 *
 * Geometry is solved from the measured headline width so that at each extreme the line clears the text
 * (full reveal) and the bob stays on screen: swing up to 28° (24° on phones), pivot above the section.
 */
export function PendulumTalk() {
  const reduce = !!useReducedMotion();
  const wa = waText(P.whatsappText);
  const [q, setQ] = useState(0);

  const rootRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const armRef = useRef<HTMLDivElement>(null);
  const bobRef = useRef<HTMLButtonElement>(null);
  const layerA = useRef<HTMLDivElement>(null);
  const layerB = useRef<HTMLDivElement>(null);
  const measurer = useRef<HTMLDivElement>(null);
  const geo = useRef<Geo | null>(null);
  const inView = useRef(false);

  // Solve geometry from the real sizes (on mount, on resize, after fonts load)
  useEffect(() => {
    const root = rootRef.current;
    const box = boxRef.current;
    if (!root || !box) return;

    const solve = () => {
      const W = root.clientWidth;
      const H = root.clientHeight;
      const widest = Math.max(...[...(measurer.current?.children ?? [])].map((el) => (el as HTMLElement).offsetWidth), 0);
      const desktop = W >= 768;
      const hm = widest / 2 + (desktop ? 28 : 10); // half the widest line + a little air
      const bob = bobRef.current?.offsetWidth ?? 100;
      const hookY = 0.62 * H - bob / 2; // bob centre rests at ~62% of the height
      const bobCy = hookY + 6 + bob / 2; // bob centre (it hangs just below the hook)
      const limit = W / 2 - bob * 0.62 - 12; // furthest the bob centre may go from the middle (tilted square + air)
      const bx = box.offsetLeft;
      const by = box.offsetTop;
      const bw = box.offsetWidth;
      const bh = box.offsetHeight;
      // biggest angle that still keeps the bob on screen while the line clears the text at the top of the box
      let tanA = Math.min(Math.tan(((desktop ? A_MAX_DESKTOP : A_MAX_MOBILE) * Math.PI) / 180), (limit - hm) / Math.max(1, bobCy - by));
      tanA = Math.max(tanA, Math.tan((3 * Math.PI) / 180));
      // pivot height so the line at the top of the text box sits exactly hm from the centre at the extreme
      const lift = Math.max(hm / tanA - by, 0.25 * H);
      const py = -lift;
      const px = W / 2;
      const L = hookY - py;
      geo.current = { px, py, L, A: (Math.atan(tanA) * 180) / Math.PI, bx, by, bw, bh, hm, W };

      const arm = armRef.current;
      if (arm) {
        arm.style.top = `${py}px`;
        arm.style.height = `${L}px`;
        arm.style.left = reduce ? `${Math.min(px + hm + bob / 2, W - bob / 2 - 10)}px` : `${px}px`;
      }
    };

    solve();
    const ro = new ResizeObserver(solve);
    ro.observe(root);
    document.fonts?.ready.then(solve);
    const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting), { threshold: 0.1 });
    io.observe(root);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [reduce]);

  // The swing + the wipe
  useEffect(() => {
    if (reduce) {
      // no swing: bob hangs straight at the right, "LET'S TALK!" fully shown
      if (layerA.current) layerA.current.style.clipPath = "polygon(0 0, 0 0, 0 0)";
      if (layerB.current) layerB.current.style.clipPath = "none";
      if (armRef.current) armRef.current.style.transform = "none";
      return;
    }
    let phase = -Math.PI / 2; // start at the LEFT: the first question fully visible
    let cycle = Math.floor((phase - Math.PI / 2) / (2 * Math.PI));
    let last = performance.now();
    let raf = 0;
    let painted: Geo | null = null;

    const frame = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      const g = geo.current;
      const live = !!g && inView.current && !document.hidden;
      // off screen (or tab hidden): keep the loop idle, no DOM writes unless the geometry changed
      if (!live && painted === g) {
        raf = requestAnimationFrame(frame);
        return;
      }
      painted = g;
      if (live) {
        phase += (2 * Math.PI * dt) / T;
        // passing the RIGHT extreme (sin = 1): the question is fully hidden → swap in the next one
        const c = Math.floor((phase - Math.PI / 2) / (2 * Math.PI));
        if (c !== cycle) {
          cycle = c;
          setQ((n) => (n + 1) % P.questions.length);
        }
      }
      if (g) {
        const theta = g.A * Math.sin(phase); // + = bob to the RIGHT
        const t = Math.tan((theta * Math.PI) / 180);
        // CSS rotate is clockwise-positive, which swings a hanging bob LEFT, hence the minus sign
        if (armRef.current) armRef.current.style.transform = `rotate(${-theta}deg)`;
        // the string line x(y) = px + (y − py)·tanθ, intersected with the headline box's top and bottom
        const xt = g.px + (g.by - g.py) * t - g.bx;
        const xb = g.px + (g.by + g.bh - g.py) * t - g.bx;
        if (layerB.current) layerB.current.style.clipPath = `polygon(-10px -40px, ${xt}px -40px, ${xb}px ${g.bh + 40}px, -10px ${g.bh + 40}px)`;
        if (layerA.current) layerA.current.style.clipPath = `polygon(${xt}px -40px, ${g.bw + 10}px -40px, ${g.bw + 10}px ${g.bh + 40}px, ${xb}px ${g.bh + 40}px)`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const lines = (text: string) =>
    text.split("\n").map((l, i, all) => (
      <span key={i}>
        {l}
        {i < all.length - 1 && <br />}
      </span>
    ));

  return (
    <section ref={rootRef} aria-labelledby="talk-title" className="pdw relative isolate h-[560px] overflow-hidden bg-[#fff6f6] md:h-[640px]">
      <h2 id="talk-title" className="sr-only">
        {P.srSentence}
      </h2>

      {/* faint static decoration: two thin circles partly off the edges + two small dot grids */}
      <span className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[380px] w-[380px] rounded-full border-[1.5px] border-[#f6d9db]" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-28 -top-24 -z-10 h-[320px] w-[320px] rounded-full border-[1.5px] border-[#f6d9db]" aria-hidden="true" />
      <span className="pointer-events-none absolute left-[8%] top-[30%] -z-10 h-16 w-24 bg-[radial-gradient(#f1c9cc_1.4px,transparent_1.4px)] [background-size:12px_12px]" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-[22%] right-[8%] -z-10 h-16 w-24 bg-[radial-gradient(#f1c9cc_1.4px,transparent_1.4px)] [background-size:12px_12px]" aria-hidden="true" />

      <Image src="/brand/max-realty-logo.png" alt="Max Realty" width={1159} height={451} sizes="120px" className="absolute left-1/2 top-6 z-30 h-auto w-[96px] -translate-x-1/2 md:top-7 md:w-[118px]" />

      {/* the two stacked headlines, split by the string (decorative; the sr-only heading carries the meaning) */}
      <div
        ref={boxRef}
        className="absolute inset-x-0 top-[92px] z-10 h-[2em] text-[clamp(28px,8.2vw,52px)] font-extrabold uppercase leading-none tracking-[-0.01em] md:top-[108px] md:text-[clamp(44px,6vw,96px)]"
        aria-hidden="true"
      >
        {reduce && <p className="absolute -top-8 inset-x-0 text-center text-[14px] font-bold tracking-[0.12em] text-[#6b2a30]">{P.questions[0].replace("\n", " ")}</p>}
        {/* Layer A: the question (right of the string) */}
        <div ref={layerA} className="absolute inset-0 flex items-center justify-center text-center text-[#2a1013] [filter:drop-shadow(0_6px_14px_rgba(120,10,20,0.15))]">
          <span>{lines(P.questions[q])}</span>
        </div>
        {/* Layer B: the answer (left of the string) */}
        <div ref={layerB} className="absolute inset-0 flex items-center justify-center text-center [filter:drop-shadow(0_6px_14px_rgba(120,10,20,0.15))]" style={{ clipPath: "polygon(0 0, 0 0, 0 0)" }}>
          <span className="bg-[linear-gradient(180deg,#ff5a5f,#a3111b)] bg-clip-text text-transparent [-webkit-text-fill-color:transparent]">{P.answer}</span>
        </div>
        {/* invisible measurer: every line of every question + the answer, for the geometry */}
        <div ref={measurer} className="pointer-events-none invisible absolute left-0 top-0">
          {[...P.questions.flatMap((x) => x.split("\n")), P.answer].map((l, i) => (
            <span key={i} className="absolute whitespace-nowrap">
              {l}
            </span>
          ))}
        </div>
      </div>

      {/* string + bob, rotating about the pivot above the section (geometry set in JS). Above the text. */}
      <div ref={armRef} className="absolute left-1/2 top-0 z-20 h-[60%] w-0" style={{ transformOrigin: "0 0" }}>
        <span className="absolute left-0 top-0 h-full w-[3px] -translate-x-1/2 bg-[#3a1e22]" aria-hidden="true" />
        <div className="absolute left-0 top-full -translate-x-1/2">
          <span className="absolute left-1/2 top-[-9px] z-10 h-[18px] w-[18px] -translate-x-1/2 rounded-full border-[3px] border-[#3a1e22] bg-[#fff6f6]" aria-hidden="true" />
          <button
            ref={bobRef}
            type="button"
            onClick={() => window.open(wa, "_blank", "noopener,noreferrer")}
            aria-label="Chat with Max Realty on WhatsApp"
            className="relative mt-1.5 grid h-[76px] w-[76px] place-items-center rounded-[24%] bg-[linear-gradient(145deg,#ec1824,#8e0d16)] text-white shadow-[0_18px_28px_rgba(90,10,15,0.28)] md:h-[110px] md:w-[110px]"
          >
            <span className="text-[26px] font-extrabold leading-none tracking-[-0.02em] md:text-[38px]">MR</span>
            <span className="absolute bottom-[19%] left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-full bg-white/90 md:h-1 md:w-10" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* bottom centre */}
      <div className="absolute inset-x-4 bottom-6 z-30 text-center md:bottom-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6b2a30] sm:text-[11px] sm:tracking-[0.24em] md:text-[13px] md:tracking-[0.28em]">{P.tagline}</p>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-bold text-[#c8141f] hover:text-[#a3111b]">
          {P.cta} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
