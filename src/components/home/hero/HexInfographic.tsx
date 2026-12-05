import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, House, MapPin, Store, type LucideIcon } from "lucide-react";
import type { Category, CategoryIcon } from "@/data/categories";

/*
 * Honeycomb infographic: a centre cell (project photo) with four hexagon cards on four of its six
 * neighbouring cells (top-right, right, bottom-right, bottom-left), like the reference. The centre photo
 * sits in a blue → green neon ring. Each hexagon's edge that faces the centre carries a coloured band:
 * the hexagon ∩ a disc around the centre, so the four bands read as one broken ring. A centred "Explore by property type" title sits in the empty left cells.
 *
 * Everything is measured in "units" of a 600×600 box and rendered in cqw, so it scales exactly.
 */
const U = 600;
const C = { x: 285, y: 300 }; // centre cell
const S = 100; // hexagon circumradius (pointy-top): width √3·S, height 2·S
const W = Math.sqrt(3) * S;
const H = 2 * S;
const D = 180; // centre-to-neighbour distance (√3·S plus a small gap)
const R_BAND = 128; // outer edge of the coloured bands (disc around the centre)
const PHOTO = 80;
const RING = 87;
const NEIGHBOURS = [-60, 0, 60, 120]; // Plots, Homes, Apartments, Commercial (degrees, 0 = right)

/** Theme reds (not the exact brand red): coral → red → crimson → wine */
export const HEX_COLOURS = [
  ["#ff8a5c", "#ef4b37"],
  ["#f2414c", "#d0182a"],
  ["#c8243c", "#9c1a30"],
  ["#93203a", "#621021"],
] as const;

const icons: Record<CategoryIcon, LucideIcon> = { plots: MapPin, homes: House, apartments: Building2, commercial: Store };

const blurbs: Record<CategoryIcon, string> = {
  plots: "Plots in approved layouts across Indore's growth corridors.",
  homes: "Villas and independent homes in gated colonies.",
  apartments: "Flats in projects with lifts, parking and amenities.",
  commercial: "Shops and offices on Indore's busiest roads.",
};

const cq = (v: number) => `${Math.round((v / U) * 10000) / 100}cqw`;
const rad = (deg: number) => (deg * Math.PI) / 180;
const HEX_CLIP = "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)";

export function HexInfographic({ categories, image, imageAlt }: { categories: Category[]; image: string; imageAlt: string }) {
  return (
    <div className="hx-honey @container relative mx-auto aspect-square w-full max-w-[600px] lg:mx-0">
      {/* phones: no title or arrows, so slide the honeycomb cluster to the middle */}
      <div className="absolute inset-0 max-md:-translate-x-[5%]">
        {/* Title in the empty left cells (≥768px): a centred title block, not a paragraph */}
        <div className="absolute hidden text-center md:block" style={{ left: cq(34), top: cq(206), width: cq(190) }}>
          <p className="font-extrabold uppercase leading-none tracking-[0.06em] text-[#3f3f4a]" style={{ fontSize: cq(32) }}>
            Explore
          </p>
          <p className="mt-1.5 font-[family-name:var(--font-playfair)] italic leading-tight text-[#7d1426]" style={{ fontSize: cq(20) }}>
            by property type
          </p>
          <span className="mt-3 flex justify-center gap-2" aria-hidden="true">
            {HEX_COLOURS.map(([a, b]) => (
              <span key={a} className="rotate-45 rounded-[2px]" style={{ width: cq(10), height: cq(10), background: `linear-gradient(135deg, ${a}, ${b})` }} />
            ))}
          </span>
        </div>

        {/* Centre: photo inside a blue → green neon ring */}
        <div className="hx-img absolute" style={{ left: cq(C.x - RING), top: cq(C.y - RING), width: cq(2 * RING), height: cq(2 * RING) }}>
          <div
            className="hx-neon absolute inset-0 rounded-full"
            style={{
              background: "conic-gradient(from 210deg, #22d3ee, #3b82f6, #6366f1, #22c55e, #34d399, #22d3ee)",
              boxShadow: `0 0 ${cq(10)} rgba(34,211,238,0.85), 0 0 ${cq(26)} rgba(59,130,246,0.55), 0 0 ${cq(44)} rgba(52,211,153,0.45), inset 0 0 ${cq(6)} rgba(255,255,255,0.7)`,
            }}
            aria-hidden="true"
          />
          <div className="absolute rounded-full bg-white" style={{ inset: cq(4) }} aria-hidden="true" />
          <div className="absolute overflow-hidden rounded-full" style={{ inset: cq(RING - PHOTO) }}>
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 170px, 30vw" loading="eager" fetchPriority="high" className="object-cover" />
          </div>
        </div>

        {/* Hexagon cards */}
        <ul aria-label="Browse projects by type">
          {categories.map((c, i) => {
            const deg = NEIGHBOURS[i];
            const hx = C.x + D * Math.cos(rad(deg));
            const hy = C.y + D * Math.sin(rad(deg));
            const [c1, c2] = HEX_COLOURS[i];
            const Icon = icons[c.icon];
            // text sits a little away from the coloured band (i.e. away from the centre)
            const away = { x: 16 * Math.cos(rad(deg)), y: 16 * Math.sin(rad(deg)) };
            // the coloured disc, in the hexagon's own coordinates
            const disc = { left: C.x - (hx - W / 2) - R_BAND, top: C.y - (hy - H / 2) - R_BAND };
            return (
              <li
                key={c.type}
                className="hx-card pointer-events-none absolute"
                style={{ left: cq(hx - W / 2), top: cq(hy - H / 2), width: cq(W), height: cq(H), "--d": `${450 + i * 110}ms` } as CSSProperties}
              >
                {/* Only the hexagon shape is clickable: the link's own rectangle ignores the pointer, and its clipped
                    children take it, so a box corner can't catch clicks meant for the neighbouring hexagon. */}
                <Link href={c.href} className="hx-hex group pointer-events-none relative block h-full w-full">
                  {/* extruded base, giving the card a little depth */}
                  <span className="pointer-events-auto absolute inset-0 translate-y-[3.5%] bg-[linear-gradient(180deg,#e7e5e8,#c9c6cd)]" style={{ clipPath: HEX_CLIP }} aria-hidden="true" />
                  <span className="pointer-events-auto absolute inset-0 overflow-hidden bg-[linear-gradient(160deg,#ffffff_40%,#f4f2f4)]" style={{ clipPath: HEX_CLIP }}>
                    {/* coloured band = hexagon ∩ disc around the centre */}
                    <span
                      className="absolute rounded-full"
                      style={{ left: cq(disc.left), top: cq(disc.top), width: cq(2 * R_BAND), height: cq(2 * R_BAND), background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                      aria-hidden="true"
                    />
                    {/* content */}
                    <span
                      className="absolute inset-0 flex flex-col items-center justify-center text-center"
                      style={{ transform: `translate(${cq(away.x)}, ${cq(away.y)})`, padding: `0 ${cq(30)}` }}
                    >
                      <Icon className="shrink-0 text-[#4a4a57] transition-colors duration-300 group-hover:text-[#c8243c]" style={{ width: cq(24), height: cq(24) }} strokeWidth={1.6} aria-hidden="true" />
                      <span className="mt-[0.4em] font-extrabold uppercase tracking-[0.04em] text-ink" style={{ fontSize: `max(10px, ${cq(14)})` }}>
                        {c.label}
                      </span>
                      <span className="sr-only"> projects</span>
                      <span className="hx-blurb mt-[0.35em] leading-[1.35] text-muted" style={{ fontSize: `max(9px, ${cq(10)})` }} aria-hidden="true">
                        {blurbs[c.icon]}
                      </span>
                      <span className="mt-[0.5em] whitespace-nowrap font-bold uppercase tracking-[0.08em]" style={{ fontSize: `max(9px, ${cq(10.5)})`, color: c2 }} aria-hidden="true">
                        View →
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
