"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { hasType, projects, type Project, type ProjectType } from "@/data/projects";
import { corridors } from "@/data/site";
import { mapConfig } from "@/config/map";
import { priceText } from "@/lib/format";
import { cn } from "@/lib/cn";
import { googleMapsUrl } from "@/lib/maps";
import type { FlyTarget, MapPoint, Padding } from "./ExploreMap";

const ExploreMap = dynamic(() => import("./ExploreMap"), { ssr: false });

type Filter = "all" | ProjectType;
const chips: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "plots", label: "Plots" },
  { id: "villas", label: "Homes" },
  { id: "apartments", label: "Apartments" },
  { id: "commercial", label: "Commercial" },
];

const corridorName = Object.fromEntries(corridors.map((c) => [c.id, c.name]));

const subscribeDesktop = (cb: () => void) => {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useDesktop = () =>
  useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  );

/**
 * "Explore by location": a big satellite map in a box, with a row of small project tiles (photo + name) in
 * front of its lower edge. The first project is selected by default. Scrolling the row sideways moves the
 * selection along (and the map flies to its pin); scrolling the page up or down just passes by.
 * Pins and tiles highlight each other. Clicking the selected pin (or the "Open in Google Maps" button) opens
 * that location in Google Maps; clicking the selected tile opens its project page.
 */
export function ExploreByLocation() {
  const reduce = !!useReducedMotion();
  const desktop = useDesktop();
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLOListElement>(null);

  // projects grouped by corridor (so neighbours on the row are neighbours on the map), after the type filter
  const visible = useMemo(
    () => corridors.flatMap((c) => projects.filter((p) => p.corridor === c.id && (filter === "all" || hasType(p, filter)))),
    [filter],
  );
  const points: MapPoint[] = useMemo(
    () =>
      visible
        .filter((p) => p.geo)
        .map((p) => ({ slug: p.slug, lng: p.geo!.lng, lat: p.geo!.lat, label: mapConfig.pinsShowPrice && p.price.value ? priceText(p.price) : p.name })),
    [visible],
  );

  // the first project is selected until the visitor picks or scrolls to another
  const current = visible.find((p) => p.slug === active) ?? visible[0];
  const index = current ? visible.indexOf(current) : 0;

  // missing coordinates: tile still shows, no pin
  useEffect(() => {
    const missing = projects.filter((p) => !p.geo).map((p) => p.name);
    if (missing.length) console.info(`[Explore by location] No coordinates yet, shown without a pin: ${missing.join(", ")}`);
  }, []);

  // load the map only when the section is near the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // sideways scroll → selection. The scroll range is spread over all tiles, so the selected tile always sits
  // inside the visible window and the last tiles can be reached at the end of the row.
  const programmatic = useRef(false);
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let raf = 0;
    let settle = 0;
    const update = () => {
      raf = 0;
      if (programmatic.current) return;
      const max = row.scrollWidth - row.clientWidth;
      if (max <= 0) return;
      const i = Math.round((row.scrollLeft / max) * (visible.length - 1));
      const slug = visible[Math.min(visible.length - 1, Math.max(0, i))]?.slug;
      if (slug) setActive((a) => (a === slug ? a : slug));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
      clearTimeout(settle);
      settle = window.setTimeout(() => (programmatic.current = false), 160);
    };
    row.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
      row.removeEventListener("scroll", onScroll);
    };
  }, [visible]);

  // select a tile and scroll the ROW (never the page) so it is in view at the matching point of the range
  const select = useCallback(
    (slug: string, scroll = true) => {
      setActive(slug);
      const row = rowRef.current;
      const i = visible.findIndex((p) => p.slug === slug);
      if (!scroll || !row || i < 0) return;
      const max = row.scrollWidth - row.clientWidth;
      const left = visible.length > 1 ? (i / (visible.length - 1)) * max : 0;
      if (Math.abs(left - row.scrollLeft) < 2) return;
      programmatic.current = true;
      row.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    },
    [visible, reduce],
  );

  const step = (d: 1 | -1) => {
    const next = visible[Math.min(visible.length - 1, Math.max(0, index + d))];
    if (next) select(next.slug);
  };

  const onPinClick = (slug: string) => {
    // the selected pin opens that spot in Google Maps; any other pin selects its project
    if (current?.slug === slug) window.open(googleMapsUrl(current), "_blank", "noopener,noreferrer");
    else select(slug);
  };

  const target: FlyTarget = current?.geo
    ? { kind: "project", slug: current.slug, lng: current.geo.lng, lat: current.geo.lat }
    : current
      ? { kind: "corridor", id: current.corridor }
      : null;
  // first view: straight onto the first project, so there is no fly-in from the whole city
  const first = visible.find((p) => p.geo);
  const initial = first?.geo ? { longitude: first.geo.lng, latitude: first.geo.lat, zoom: mapConfig.projectZoom } : mapConfig.initial;
  // keep pins clear of the note (top) and the tiles that overlap the bottom of the map
  const padding: Padding = desktop ? { top: 70, right: 60, bottom: 90, left: 60 } : { top: 60, right: 24, bottom: 70, left: 24 };

  return (
    <section ref={sectionRef} id="explore" aria-labelledby="explore-title" className="bg-[#f7f4f2] py-20 lg:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="t-eyebrow text-muted">
              <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-red-500 align-middle" />
              Explore by location
            </p>
            <h2 id="explore-title" className="t-h2 mt-4 text-ink">
              Find your place on the <span className="text-red-600">map.</span>
            </h2>
            <p className="mt-4 max-w-[560px] text-[17px] leading-[1.6] text-muted">Slide through the projects and the pin follows. Tap the selected pin to open it in Google Maps.</p>
          </div>
          <div role="group" aria-label="Filter by property type" className="-mx-4 flex gap-1.5 overflow-x-auto px-4 py-1 [scrollbar-width:none] lg:mx-0 lg:gap-2 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
            {chips.map((c) => {
              const on = filter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setFilter(c.id);
                    setActive(null);
                    rowRef.current?.scrollTo({ left: 0 });
                  }}
                  className={cn(
                    "inline-flex min-h-10 shrink-0 items-center border px-3.5 text-[13px] font-semibold transition-colors lg:min-h-11 lg:px-5 lg:text-[14px]",
                    on ? "border-[#16161d] bg-[#16161d] text-white" : "border-n-200 bg-white text-ink hover:border-[#16161d]",
                  )}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* the map box: the big part of the section */}
        <div
          role="region"
          aria-label="Satellite map of Max Realty projects in Indore"
          className="relative mt-8 h-[460px] overflow-hidden rounded-lg bg-[#1d2620] sm:h-[520px] lg:mt-10 lg:h-[620px] [&_.maplibregl-ctrl-bottom-right]:bottom-[44px]! lg:[&_.maplibregl-ctrl-bottom-right]:bottom-[52px]!"
        >
          {!ready && <Image src={mapConfig.poster} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />}
          {near && (
            <ExploreMap
              points={points}
              target={target}
              activeSlug={current?.geo ? current.slug : null}
              hoverSlug={hover}
              padding={padding}
              dragPan={desktop}
              reduce={reduce}
              layoutKey={String(desktop)}
              initial={initial}
              onPinClick={onPinClick}
              onPinHover={setHover}
              onReady={() => setReady(true)}
            />
          )}
          {current && (
            <div className="absolute left-3 right-14 top-3 z-20 flex flex-col items-start gap-2 lg:left-5 lg:right-auto lg:top-5 lg:max-w-[420px]">
              {/* the selected location in Google Maps (directions, street view) */}
              <a
                href={googleMapsUrl(current)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 items-center gap-2 bg-white px-3.5 text-[13px] font-semibold text-ink shadow-[0_6px_14px_rgba(22,22,29,0.25)] transition-colors hover:text-red-700 lg:min-h-11 lg:text-[14px]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-red-600" strokeWidth={2} aria-hidden="true" />
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only">: {current.name} (opens in a new tab)</span>
              </a>
              {!current.geo && (
                <p className="bg-white px-3 py-2 text-[13px] text-n-800 shadow-[0_6px_14px_rgba(22,22,29,0.2)]">
                  <span className="font-semibold text-ink">{current.name}</span>: map pin coming soon. Showing its corridor, {corridorName[current.corridor]}.
                </p>
              )}
            </div>
          )}
        </div>

        {/* small tiles (photo + name) in front of the map's lower edge. Sideways scroll only; the page scrolls past freely. */}
        <div className="relative z-10 -mt-10 px-3 sm:px-5 lg:-mt-12 lg:px-8">
          <ol
            ref={rowRef}
            aria-label="Projects on the map"
            className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto overscroll-x-contain pb-3 pt-2 [scrollbar-width:thin] sm:snap-none lg:gap-3"
          >
            {visible.map((p, i) => (
              <ExploreTile
                key={p.slug}
                p={p}
                no={String(i + 1).padStart(2, "0")}
                on={current?.slug === p.slug}
                hovered={hover === p.slug}
                onSelect={() => select(p.slug, false)}
                onHover={(h) => setHover(h ? p.slug : null)}
              />
            ))}
          </ol>
        </div>

        {/* arrows + where you are */}
        <div className="mt-3 flex items-center justify-between gap-4 px-3 sm:px-5 lg:px-8">
          <p className="min-w-0 truncate text-[14px] text-muted" aria-live="polite">
            <span className="t-num text-ink">{String(index + 1).padStart(2, "0")}</span> / {String(visible.length).padStart(2, "0")}
            {current && (
              <>
                <span className="mx-2">·</span>
                <Link href={`/projects/${current.slug}`} prefetch className="font-semibold text-ink underline-offset-4 hover:text-red-700 hover:underline">
                  {current.name}
                </Link>
                <span className="hidden sm:inline">, {current.area}</span>
              </>
            )}
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={index === 0}
              aria-label="Previous project"
              className="grid h-11 w-11 place-items-center border border-n-200 bg-white text-ink transition-colors hover:border-[#16161d] disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={index >= visible.length - 1}
              aria-label="Next project"
              className="grid h-11 w-11 place-items-center bg-[#16161d] text-white transition-colors hover:bg-red-600 disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Small tile: photo + name. First tap selects it (map flies there); tapping the selected tile opens the project. */
function ExploreTile({
  p,
  no,
  on,
  hovered,
  onSelect,
  onHover,
}: {
  p: Project;
  no: string;
  on: boolean;
  hovered: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}) {
  const href = `/projects/${p.slug}`;
  return (
    <li
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      className="w-[40%] shrink-0 snap-start sm:w-[calc((100%-30px)/4)] lg:w-[calc((100%-60px)/6)]"
    >
      <Link
        href={href}
        prefetch
        onClick={(e) => {
          if (on) return; // already selected: follow the link
          e.preventDefault();
          onSelect();
        }}
        aria-label={on ? `${p.name}: open project page` : `${p.name}: show on the map`}
        className={cn(
          "group relative block overflow-hidden border-2 bg-white shadow-[0_10px_24px_rgba(22,22,29,0.18)] transition-[border-color,transform,box-shadow] duration-300 ease-out",
          on ? "-translate-y-1 border-red-600 shadow-[0_16px_32px_rgba(22,22,29,0.28)]" : "border-white",
          hovered && !on && "border-[#f58a8f]",
        )}
      >
        <span className="relative block aspect-[4/3] overflow-hidden bg-n-100">
          <Image src={p.images[0]} alt="" fill sizes="(min-width: 1024px) 190px, (min-width: 640px) 24vw, 40vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
          <span className={cn("absolute left-1.5 top-1.5 px-1 py-px text-[11px] font-bold tabular-nums", on ? "bg-red-600 text-white" : "bg-white/95 text-ink")}>{no}</span>
          {on && (
            <span className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center bg-red-600 text-white" aria-hidden="true">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
          )}
        </span>
        <span className={cn("block truncate px-2 py-1.5 text-[12.5px] font-bold leading-tight lg:text-[13px]", on ? "bg-red-600 text-white" : "text-ink")}>{p.name}</span>
      </Link>
    </li>
  );
}
