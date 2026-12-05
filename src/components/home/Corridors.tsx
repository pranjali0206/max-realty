"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { corridors, waLink, type CorridorId } from "@/data/site";
import { getProject, type Project } from "@/data/projects";
import { priceLabel } from "@/lib/format";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/**
 * Bounds of public/images/maps/indore-corridors.webp: OpenStreetMap tiles (zoom 12) stitched once and softened
 * (scratchpad stitch script). Pins are placed with the same Web-Mercator projection, so they sit on the real spot.
 * Only projects with a verified `geo` get a pin; the rest show "Map pin coming soon" on their card.
 */
const MAP = { north: 22.858, south: 22.598, west: 75.792, east: 76.032, width: 699, height: 821 };
const mx = (lng: number) => (lng + 180) / 360;
const my = (lat: number) => {
  const r = (lat * Math.PI) / 180;
  return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2;
};


const NAVY = "#0f2a4f";
const short = (name: string) => name.split(" · ")[0];
const pinLabel = (p: Project) => (p.price.value ? `${priceLabel(p.price).main.replace("From ", "")}${p.price.unit === "per-sqft" ? "/sq ft" : ""}` : p.name);

const byCorridor = corridors.map((c) => ({
  ...c,
  list: c.projects.map((s) => getProject(s)).filter((p): p is Project => !!p),
}));
const allPins = byCorridor.flatMap((c) => c.list.filter((p) => p.geo).map((p) => ({ p, corridor: c.id })));
const pct = (g: { lat: number; lng: number }) => ({
  x: ((mx(g.lng) - mx(MAP.west)) / (mx(MAP.east) - mx(MAP.west))) * 100,
  y: ((my(g.lat) - my(MAP.north)) / (my(MAP.south) - my(MAP.north))) * 100,
});
/** Pins near the top edge, or whose label would collide with an earlier pin of the same corridor, get their label below the pin. */
const flipped = new Set(
  allPins
    .filter(({ p, corridor }, i) =>
      pct(p.geo!).y < 10 || // too close to the top edge for a label above
      allPins.slice(0, i).some((o) => {
        if (o.corridor !== corridor) return false;
        const a = pct(p.geo!), b = pct(o.p.geo!);
        return Math.abs(a.x - b.x) < 14 && Math.abs(a.y - b.y) < 6;
      }),
    )
    .map(({ p }) => p.slug),
);

export function Corridors() {
  const [active, setActive] = useState<CorridorId>("ujjain-road");
  const [picked, setPicked] = useState<string | null>(null);
  const current = byCorridor.find((c) => c.id === active)!;

  const pickPin = (slug: string, corridor: CorridorId) => {
    setActive(corridor);
    setPicked(slug);
    requestAnimationFrame(() => document.getElementById(`corr-card-${slug}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };

  return (
    <section
      id="corridors"
      aria-labelledby="corridors-title"
      className="relative isolate overflow-hidden py-20 lg:py-28"
      style={{ background: "linear-gradient(118deg,#f1e9de 0%,#ebe1d4 34%,#c9cbd0 52%,#5d7598 70%,#173661 86%,#0d2547 100%)" }}
    >
      {/* soft light flares, as in the reference */}
      <span className="pointer-events-none absolute right-[18%] top-[8%] -z-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.7),rgba(255,255,255,0)_65%)]" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-[14%] left-[46%] -z-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.45),rgba(255,255,255,0)_65%)]" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-40 top-[-10%] -z-10 h-[620px] w-[620px] rounded-full border border-white/25" aria-hidden="true" />

      <div className="container-site">
        <div className="max-w-[640px]">
          <SectionHeader
            id="corridors-title"
            eyebrow="Where to buy"
            title="Four corridors. {accent}"
            accent="Find the one that suits you."
            intro="Indore is growing in four clear directions. Pick a corridor to see where its projects sit on the map."
          />
        </div>

        {/* glass panel: chips + map | stacked project cards */}
        <Reveal className="mt-10 rounded-[28px] border border-white/60 bg-white/35 p-3 shadow-[0_30px_80px_rgba(13,37,71,0.22)] backdrop-blur-xl md:p-4 lg:mt-12">
          <div className="flex flex-col gap-3 rounded-[20px] bg-white/70 p-2 md:p-2.5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <div role="group" aria-label="Choose a corridor" className="flex flex-wrap gap-2">
            {byCorridor.map((c) => {
              const on = c.id === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setActive(c.id);
                    setPicked(null);
                  }}
                  className={cn(
                    "inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold transition-colors",
                    on ? "text-white shadow-[0_6px_16px_rgba(15,42,79,0.3)]" : "bg-white text-ink hover:bg-n-100",
                  )}
                  style={on ? { backgroundColor: NAVY } : undefined}
                >
                  <span className={cn("t-num text-[12px]", on ? "text-white/70" : "text-muted")}>{c.no}</span>
                  {short(c.name)}
                  <span className={cn("t-num text-[12px]", on ? "text-white/70" : "text-muted")}>({c.list.length})</span>
                </button>
              );
            })}
          </div>
            <p aria-live="polite" className="px-2 pb-1 text-[13px] leading-snug text-n-800 lg:max-w-[440px] lg:pb-0 lg:text-right lg:text-[14px]">
              <span className="font-bold text-ink">{current.name}.</span> {current.why}
            </p>
          </div>

          <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-3 md:mt-4 md:gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
            {/* real map */}
            <div className="relative overflow-hidden rounded-[20px] bg-[#f2efe9]" style={{ aspectRatio: `${MAP.width} / ${MAP.height}` }}>
              <Image src="/images/maps/indore-corridors.webp" alt="" fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
              <ul aria-label="Project locations">
                {allPins.map(({ p, corridor }) => {
                  const on = corridor === active;
                  const sel = picked === p.slug;
                  const below = flipped.has(p.slug);
                  const { x, y } = pct(p.geo!);
                  return (
                    <li key={p.slug} className={cn("absolute -translate-x-1/2", below ? "-translate-y-[28px]" : "-translate-y-full", on ? "z-20" : "z-10", sel && "z-30")} style={{ left: `${x}%`, top: `${y}%` }}>
                      <button
                        type="button"
                        onClick={() => pickPin(p.slug, corridor)}
                        className={cn("group flex items-center transition-[opacity,transform] duration-300", below ? "flex-col-reverse" : "flex-col", on ? "opacity-100" : "opacity-55 hover:opacity-100", sel && "scale-110")}
                        aria-label={`${p.name}, ${p.area}`}
                      >
                        {on && (
                          <span
                            className={cn("my-0.5 whitespace-nowrap rounded-[8px] px-2 py-1 text-[11px] font-bold text-white shadow-[0_6px_14px_rgba(15,42,79,0.3)] md:text-[12px]", sel && "bg-red-600!")}
                            style={{ backgroundColor: NAVY }}
                          >
                            {pinLabel(p)}
                          </span>
                        )}
                        <MapPin
                          className={cn("drop-shadow-[0_3px_4px_rgba(15,42,79,0.35)]", on ? "h-7 w-7" : "h-5 w-5", sel ? "text-red-600" : "")}
                          style={sel ? undefined : { color: NAVY }}
                          fill="currentColor"
                          stroke="white"
                          strokeWidth={1.4}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
              {!current.list.some((p) => p.geo) && (
                <p className="absolute inset-x-3 bottom-8 rounded-[10px] bg-white/90 px-3 py-2 text-center text-[13px] text-n-800 shadow-soft backdrop-blur">
                  Exact pins for the {short(current.name)} projects are being confirmed. Ask an advisor for directions.
                </p>
              )}
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-0 right-0 bg-white/85 px-2 py-0.5 text-[10px] text-n-800 hover:underline"
              >
                © OpenStreetMap contributors
              </a>
            </div>

            {/* stacked glass cards for the active corridor */}
            <ol aria-label={`Projects on ${current.name}`} aria-live="polite" className="flex flex-col gap-3">
              {current.list.map((p, i) => {
                const sel = picked === p.slug || (!picked && i === 0);
                const { main, unit } = priceLabel(p.price);
                return (
                  <li
                    key={p.slug}
                    id={`corr-card-${p.slug}`}
                    onMouseEnter={() => setPicked(p.slug)}
                    className={cn(
                      "relative flex gap-3 rounded-[18px] border bg-white/75 p-2.5 backdrop-blur-md transition-[transform,box-shadow,border-color] duration-300 md:gap-4 md:p-3",
                      sel ? "border-white shadow-[0_18px_40px_rgba(13,37,71,0.22)] lg:-translate-x-5 lg:scale-[1.02]" : "border-white/60 shadow-[0_6px_18px_rgba(13,37,71,0.08)]",
                    )}
                  >
                    <div className="relative h-[92px] w-[108px] shrink-0 overflow-hidden rounded-[12px] bg-n-100 md:h-[104px] md:w-[136px]">
                      <Image src={p.images[0]} alt="" fill sizes="136px" className="object-cover" />
                      <span className="absolute left-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-[12px] font-bold text-ink">{i + 1}</span>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="truncate text-[16px] font-bold leading-tight text-ink md:text-[17px]">{p.name}</h3>
                      <p className="mt-1 truncate text-[13px] text-n-800 md:text-[14px]">
                        <span className="font-semibold text-ink">
                          {main}
                          {unit === "total" ? "" : unit}
                        </span>{" "}
                        <span className="text-n-400" aria-hidden="true">
                          |
                        </span>{" "}
                        {p.area}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] text-muted md:text-[13px]">{p.geo ? p.sizeRange : "Map pin coming soon · ask an advisor"}</p>
                      <div className="mt-auto flex gap-2 pt-2">
                        <Link
                          href={`/projects/${p.slug}`}
                          className="inline-flex min-h-9 items-center rounded-full px-4 text-[13px] font-semibold text-white transition-colors hover:bg-red-600!"
                          style={{ backgroundColor: NAVY }}
                        >
                          View details<span className="sr-only"> of {p.name}</span>
                        </Link>
                        <a
                          href={waLink(p.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp about ${p.name}`}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-n-200 bg-white px-3 text-[13px] font-semibold text-ink transition-colors hover:border-success hover:text-success"
                        >
                          <WhatsAppIcon size={16} />
                          <span className="hidden sm:inline">Ask</span>
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
