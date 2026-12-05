// MapLibre GL v6 starts its tile worker from a separate file next to its own module, which bundlers don't ship.
// Copy it to public/ so it is served at /maplibre/maplibre-gl-worker.mjs (see explore-map/ExploreMap.tsx).
// Runs on `npm install` and before `npm run build` / `npm run dev`.
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const dist = dirname(require.resolve("maplibre-gl/dist/maplibre-gl.mjs"));
mkdirSync("public/maplibre", { recursive: true });
copyFileSync(join(dist, "maplibre-gl-worker.mjs"), "public/maplibre/maplibre-gl-worker.mjs");
console.log("maplibre worker copied to public/maplibre/");
