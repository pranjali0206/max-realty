"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { reels } from "@/data/site";
import { cn } from "@/lib/cn";

type Breakpoint = "mobile" | "tablet" | "desktop";
type Reel = (typeof reels)[number];

/** Rotation and scale per |offset| from the active card. Index = |d|. */
const ROT = [0, 16, 30, 42, 50];
const SCALE = [0.8, 0.9, 1.04, 1.24, 1.45];
const GAP = 14;
const LAST = ROT.length - 1;

const CONFIG: Record<Breakpoint, { cardW: number; cardH: number; maxD: number; labelRange: number }> = {
  desktop: { cardW: 200, cardH: 300, maxD: 4, labelRange: 2 },
  tablet: { cardW: 170, cardH: 255, maxD: 3, labelRange: 2 },
  mobile: { cardW: 220, cardH: 330, maxD: 2, labelRange: 0 },
};

const mod = (n: number, m: number) => ((n % m) + m) % m;
const noopSubscribe = () => () => {};

/** Centre x of each slot so neighbouring cards' projected widths sit exactly GAP apart. */
function slotXs(cardW: number) {
  const proj = SCALE.map((s, i) => cardW * s * Math.cos((ROT[i] * Math.PI) / 180));
  const xs = [0];
  for (let i = 1; i <= LAST; i++) xs.push(xs[i - 1] + proj[i - 1] / 2 + GAP + proj[i] / 2);
  return xs;
}

function lerp(table: number[], a: number) {
  if (a >= LAST) return table[LAST] + (a - LAST) * (table[LAST] - table[LAST - 1]);
  const i = Math.floor(a);
  return table[i] + (table[i + 1] - table[i]) * (a - i);
}

/** Geometry for a (possibly fractional, mid-drag) offset e. */
function geometry(e: number, xs: number[], maxD: number) {
  const a = Math.abs(e);
  const right = e >= 0;
  const opacity = a <= maxD - 1 ? 1 : a <= maxD ? 1 - 0.4 * (a - (maxD - 1)) : Math.max(0, 0.6 * (1 - (a - maxD)));
  return {
    a,
    x: (right ? 1 : -1) * lerp(xs, a),
    // Left cards turn their right (inner) side away, right cards their left — so outer edges are the tall ones.
    rot: (right ? -1 : 1) * lerp(ROT, Math.min(a, LAST)),
    scale: lerp(SCALE, Math.min(a, LAST)),
    opacity,
  };
}

function useBreakpoint(): Breakpoint {
  const [bp, setBp] = useState<Breakpoint>("desktop");
  useLayoutEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      setBp(w < 768 ? "mobile" : w < 1280 ? "tablet" : "desktop");
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);
  return bp;
}

export function ProjectsCarousel() {
  const n = reels.length;
  const bp = useBreakpoint();
  const { cardW, cardH, maxD, labelRange } = CONFIG[bp];
  // 520px on desktop; smaller breakpoints fit the tallest card they actually show.
  const rowH = bp === "desktop" ? 520 : Math.round(cardH * SCALE[maxD] + 60);
  const xs = useMemo(() => slotXs(cardW), [cardW]);
  // Only honour reduced motion after hydration, so server and first client render match.
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const prefersReduced = useReducedMotion();
  const reduce = hydrated && !!prefersReduced;

  const [index, setIndex] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [openVideo, setOpenVideo] = useState<number | null>(null);

  const dragStartX = useRef(0);
  const moved = useRef(false);
  const wheelLock = useRef(false);

  const go = useCallback((dir: 1 | -1) => setIndex((i) => i + dir), []);

  useEffect(() => {
    if (reduce || dragging || hovering || openVideo !== null) return;
    const t = setInterval(() => setIndex((i) => i + 1), 4000);
    return () => clearInterval(t);
  }, [reduce, dragging, hovering, openVideo]);

  useEffect(() => {
    if (openVideo === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenVideo(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openVideo]);

  const onSectionKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    moved.current = false;
    dragStartX.current = e.clientX;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 6) moved.current = true;
    setDragDelta(-dx / 120);
  };
  const endDrag = () => {
    if (!dragging) return;
    setDragging(false);
    setIndex((i) => i + Math.round(dragDelta));
    setDragDelta(0);
  };

  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 30 || wheelLock.current) return;
    wheelLock.current = true;
    go(e.deltaX > 0 ? 1 : -1);
    setTimeout(() => (wheelLock.current = false), 350);
  };

  // One extra (invisible) card each side so a drag never reveals an empty slot.
  // Keyed by absolute strip position, so a card keeps its DOM node while it slides and
  // nothing ever animates across the whole row when the loop wraps.
  const positions = Array.from({ length: (maxD + 1) * 2 + 1 }, (_, i) => index - maxD - 1 + i);
  const labelPositions = Array.from({ length: (labelRange + 1) * 2 + 1 }, (_, i) => index - labelRange - 1 + i);
  const shift = reduce ? 0 : dragDelta;
  const transition = dragging
    ? "opacity 500ms"
    : reduce
      ? "opacity 500ms"
      : "transform 700ms cubic-bezier(.2,.8,.2,1), opacity 500ms";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Project video tours"
      tabIndex={0}
      onKeyDown={onSectionKeyDown}
      className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-white pb-20 pt-10 focus:outline-none md:pt-12"
    >
      <div className="container-site flex flex-col items-center text-center">
        <div className="max-w-2xl">
          <p className="text-base font-semibold text-red-500">Watch our projects</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl">See the property before you visit.</h2>
          <p className="mt-3 text-sm text-muted">Site walkthroughs, project tours and honest reviews from our advisors.</p>
        </div>
        <Link
          href="/projects"
          className="mt-6 inline-flex items-center gap-3 rounded-full border border-n-200 bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-ink transition-colors hover:border-n-400"
        >
          See all projects
          <span className="grid h-8 w-8 place-items-center rounded-full bg-red-500 text-white">
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </span>
        </Link>
      </div>

      <div
        className="relative mt-12 w-full touch-pan-y select-none"
        style={{ height: rowH }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onWheel={onWheel}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {positions.map((p) => {
          const d = p - index;
          const dataIndex = mod(p, n);
          const g = geometry(d - shift, xs, maxD);
          return (
            <CarouselCard
              key={p}
              item={reels[dataIndex]}
              cardW={cardW}
              cardH={cardH}
              transform={`translate(-50%, -50%) translateX(${g.x}px) perspective(1200px) rotateY(${g.rot}deg) scale(${g.scale})`}
              opacity={g.opacity}
              zIndex={Math.round(100 - g.a * 10)}
              transition={transition}
              isActive={d === 0}
              hidden={Math.abs(d) > maxD}
              onClick={() => {
                if (moved.current) return;
                if (d === 0) setOpenVideo(dataIndex);
                else setIndex(p);
              }}
            />
          );
        })}

        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-[200] w-[8%] bg-gradient-to-r from-white to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-[200] w-[8%] bg-gradient-to-l from-white to-transparent" />
      </div>

      <div className="relative mt-7 h-14 w-full">
        {labelPositions.map((p) => {
          const d = p - index;
          const dataIndex = mod(p, n);
          const item = reels[dataIndex];
          const e = d - shift;
          const a = Math.abs(e);
          const x = (e >= 0 ? 1 : -1) * lerp(xs, a);
          const opacity = a <= labelRange ? 1 : Math.max(0, 1 - (a - labelRange));
          return (
            <div
              key={p}
              aria-hidden={Math.abs(d) > labelRange || undefined}
              className="absolute left-1/2 top-0 px-2 text-center"
              style={{ width: cardW, transform: `translateX(-50%) translateX(${x}px)`, opacity, transition }}
            >
              <p className="text-xs font-bold text-red-500">#{String(dataIndex + 1).padStart(2, "0")}</p>
              <p className="mt-1 truncate text-sm font-semibold text-ink">{item.title}</p>
              <p className="truncate text-xs text-muted">{item.tag}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          onClick={() => go(-1)}
          aria-label="Previous project"
          className="grid h-11 w-11 place-items-center rounded-full border border-n-200 bg-white text-ink transition-colors hover:border-red-500 hover:text-red-600"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.8} />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next project"
          className="grid h-11 w-11 place-items-center rounded-full border border-n-200 bg-white text-ink transition-colors hover:border-red-500 hover:text-red-600"
        >
          <ArrowRight className="h-5 w-5" strokeWidth={1.8} />
        </button>
      </div>

      <AnimatePresence>
        {openVideo !== null && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenVideo(null)}
          >
            <button
              onClick={() => setOpenVideo(null)}
              aria-label="Close video"
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <video
              key={openVideo}
              src={reels[openVideo].src}
              poster={reels[openVideo].poster}
              controls
              autoPlay
              playsInline
              className="max-h-[85vh] max-w-full rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function CarouselCard({
  item,
  cardW,
  cardH,
  transform,
  opacity,
  zIndex,
  transition,
  isActive,
  hidden,
  onClick,
}: {
  item: Reel;
  cardW: number;
  cardH: number;
  transform: string;
  opacity: number;
  zIndex: number;
  transition: string;
  isActive: boolean;
  hidden: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      aria-label={isActive ? `Play ${item.title}` : `Show ${item.title} — ${item.tag}`}
      className={cn("group absolute left-1/2 top-1/2", hidden && "pointer-events-none")}
      style={{ width: cardW, height: cardH, transform, opacity, zIndex, transition }}
    >
      {/* Rounded corners + clipping live here, not on the transformed element, so its 3D isn't flattened. */}
      <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-n-900 shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
        {isActive ? (
          <video src={item.src} poster={item.poster} autoPlay muted loop playsInline className="h-full w-full object-cover" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.poster} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover" />
        )}
        <span
          className={cn(
            "absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-card transition duration-300",
            isActive ? "scale-100 opacity-100" : "scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-80",
          )}
        >
          <Play className="ml-0.5 h-5 w-5 text-red-500" fill="currentColor" strokeWidth={0} />
        </span>
      </div>
    </button>
  );
}
