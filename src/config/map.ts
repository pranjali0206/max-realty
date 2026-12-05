import type { CorridorId } from "@/data/site";

/**
 * "Explore by location" map config (src/components/home/explore-map/*).
 *
 * Tiles: MapTiler when NEXT_PUBLIC_MAP_KEY is set, otherwise OpenFreeMap (free, no key, OpenStreetMap data).
 * Both serve the OpenMapTiles schema, so the same brand style (style.ts) works with either.
 */
export const mapConfig = {
  key: process.env.NEXT_PUBLIC_MAP_KEY ?? "",
  initial: { longitude: 75.8577, latitude: 22.7196, zoom: 11 },
  /** Zoom used when a project card comes into focus */
  projectZoom: 15.5,
  /** Show "From ₹X" / "₹X/sq ft" on pins instead of names, once prices are confirmed with the client */
  pinsShowPrice: false,
  office: { lat: 22.721884548957163, lng: 75.90568412698524, label: "Max Realty office" },
  /** Static picture of the styled map shown until MapLibre has loaded */
  poster: "/images/maps/explore-poster.webp",
} as const;

export type CorridorGeo = { line: [number, number][]; bounds: [[number, number], [number, number]] };

/**
 * APPROXIMATE corridor geometry ([lng, lat]), drawn as soft red bands. Traced through the corridor's verified
 * project locations and the main road it follows. TODO: refine against the real roads before launch.
 */
const lines: Record<CorridorId, [number, number][]> = {
  "ujjain-road": [
    [75.786, 22.726],
    [75.809, 22.76],
    [75.835, 22.79],
    [75.853, 22.806],
    [75.9, 22.825],
    [75.941, 22.834],
  ],
  mr10: [
    [75.905, 22.734],
    [75.889, 22.752],
    [75.871, 22.769],
    [75.854, 22.783],
    [75.846, 22.8],
  ],
  kanadia: [
    [75.905, 22.729],
    [75.9205, 22.7245],
    [75.9239, 22.7189],
    [75.9275, 22.7269],
    [75.945, 22.719],
    [75.9601, 22.7116],
  ],
  bypass: [
    [75.9661, 22.8006],
    [75.9661, 22.7906],
    [75.9725, 22.7498],
    [75.9613, 22.7492],
    [75.958, 22.71],
    [75.946, 22.665],
    [75.9364, 22.6249],
  ],
};

const boundsOf = (pts: [number, number][]): CorridorGeo["bounds"] => {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return [
    [Math.min(...xs), Math.min(...ys)],
    [Math.max(...xs), Math.max(...ys)],
  ];
};

export const corridorGeo = Object.fromEntries(
  (Object.keys(lines) as CorridorId[]).map((id) => [id, { line: lines[id], bounds: boundsOf(lines[id]) }]),
) as Record<CorridorId, CorridorGeo>;
