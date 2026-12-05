"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Horizontal row with scroll-snap, native touch momentum, mouse drag with momentum (desktop)
 * and prev/next buttons. Children should be the snap items.
 */
export function HScroll({
  children,
  label,
  className,
  itemGap = "gap-6",
  controls = true,
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
  itemGap?: string;
  controls?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ x: 0, left: 0, v: 0, t: 0, lastX: 0, moved: false, raf: 0 });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const by = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 280), behavior: "smooth" });
  };

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    cancelAnimationFrame(drag.current.raf);
    drag.current = { ...drag.current, x: e.clientX, lastX: e.clientX, left: ref.current.scrollLeft, v: 0, t: performance.now(), moved: false };
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging || !ref.current) return;
    const d = drag.current;
    const now = performance.now();
    d.v = (e.clientX - d.lastX) / Math.max(now - d.t, 1);
    d.lastX = e.clientX;
    d.t = now;
    if (Math.abs(e.clientX - d.x) > 4) d.moved = true;
    ref.current.scrollLeft = d.left - (e.clientX - d.x);
  };
  const onUp = () => {
    if (!dragging) return;
    setDragging(false);
    const el = ref.current;
    if (!el) return;
    let v = drag.current.v * 16;
    const step = () => {
      if (Math.abs(v) < 0.5) {
        el.style.scrollSnapType = "";
        return;
      }
      el.scrollLeft -= v;
      v *= 0.92;
      drag.current.raf = requestAnimationFrame(step);
    };
    el.style.scrollSnapType = "none";
    step();
  };

  return (
    <div className={cn("relative", className)}>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className={cn(
          "no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-8 pt-2 md:scroll-px-6 md:px-6",
          "lg:scroll-px-[max(24px,calc((100vw-1200px)/2))] lg:px-[max(24px,calc((100vw-1200px)/2))]",
          itemGap,
          dragging ? "cursor-grabbing select-none [scroll-snap-type:none]" : "lg:cursor-grab",
        )}
      >
        {children}
      </div>
      {controls && (
        <div className="container-site flex justify-end gap-2">
          <button
            onClick={() => by(-1)}
            disabled={!canPrev}
            aria-label="Previous"
            className="grid h-12 w-12 place-items-center rounded-full border border-n-200 bg-white text-ink transition-colors hover:border-red-500 hover:text-red-600 disabled:border-n-150 disabled:text-n-400"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={1.8} />
          </button>
          <button
            onClick={() => by(1)}
            disabled={!canNext}
            aria-label="Next"
            className="grid h-12 w-12 place-items-center rounded-full border border-n-200 bg-white text-ink transition-colors hover:border-red-500 hover:text-red-600 disabled:border-n-150 disabled:text-n-400"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>
      )}
    </div>
  );
}
