import type { StyleSpecification, ExpressionSpecification } from "maplibre-gl";

/**
 * Satellite map for "Explore by location": aerial imagery with white place and road names on top.
 *
 * - Imagery: MapTiler Satellite when NEXT_PUBLIC_MAP_KEY is set, otherwise Esri World Imagery.
 *   TODO before launch: Esri's terms expect an ArcGIS account (free tier) for production use. Either add a
 *   MapTiler key (recommended; also untested so far) or register the site with ArcGIS Location Platform.
 * - Labels: MapTiler vector tiles (with key) or OpenFreeMap (free, no key), both on the OpenMapTiles schema.
 */
const name: ExpressionSpecification = ["coalesce", ["get", "name:en"], ["get", "name:latin"], ["get", "name"]];
const cls = (...v: string[]): ExpressionSpecification => ["match", ["get", "class"], v, true, false];

const ESRI_ATTR =
  'Imagery <a href="https://www.esri.com/" target="_blank" rel="noopener">© Esri</a>, Maxar, Earthstar Geographics, and the GIS User Community';
const OFM_ATTR =
  '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
const MT_ATTR =
  '<a href="https://www.maptiler.com/copyright/" target="_blank" rel="noopener">© MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>';

const halo = { "text-color": "#ffffff", "text-halo-color": "rgba(10,14,20,0.85)", "text-halo-width": 1.4, "text-halo-blur": 0.4 };

export function mapStyle(key: string): StyleSpecification {
  const maptiler = !!key;
  return {
    version: 8,
    glyphs: maptiler ? `https://api.maptiler.com/fonts/{fontstack}/{range}.pbf?key=${key}` : "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    sources: {
      sat: maptiler
        ? { type: "raster", url: `https://api.maptiler.com/tiles/satellite-v2/tiles.json?key=${key}`, tileSize: 512 }
        : {
            type: "raster",
            tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
            tileSize: 256,
            maxzoom: 18,
            attribution: ESRI_ATTR,
          },
      omt: maptiler
        ? { type: "vector", url: `https://api.maptiler.com/tiles/v3-openmaptiles/tiles.json?key=${key}`, attribution: MT_ATTR }
        : { type: "vector", url: "https://tiles.openfreemap.org/planet", attribution: OFM_ATTR },
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#1d2620" } },
      // slightly warmer and softer than raw imagery so pins and cards stand out
      { id: "sat", type: "raster", source: "sat", paint: { "raster-saturation": -0.15, "raster-contrast": 0.05, "raster-brightness-max": 0.92 } },
      {
        id: "major-road",
        type: "line",
        source: "omt",
        "source-layer": "transportation",
        minzoom: 10,
        filter: cls("motorway", "trunk", "primary"),
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#ffd9a8", "line-opacity": 0.45, "line-width": ["interpolate", ["linear"], ["zoom"], 10, 0.8, 15, 3] },
      },
      {
        id: "road-label",
        type: "symbol",
        source: "omt",
        "source-layer": "transportation_name",
        minzoom: 13,
        layout: { "symbol-placement": "line", "text-field": name, "text-font": ["Noto Sans Regular"], "text-size": 11 },
        paint: halo,
      },
      {
        id: "place-minor",
        type: "symbol",
        source: "omt",
        "source-layer": "place",
        minzoom: 11,
        filter: cls("suburb", "neighbourhood", "quarter", "village", "hamlet"),
        layout: { "text-field": name, "text-font": ["Noto Sans Regular"], "text-size": ["interpolate", ["linear"], ["zoom"], 11, 11, 15, 13], "text-max-width": 8 },
        paint: halo,
      },
      {
        id: "place-major",
        type: "symbol",
        source: "omt",
        "source-layer": "place",
        filter: cls("city", "town"),
        layout: { "text-field": name, "text-font": ["Noto Sans Regular"], "text-size": ["interpolate", ["linear"], ["zoom"], 8, 14, 13, 19], "text-letter-spacing": 0.04 },
        paint: { ...halo, "text-halo-width": 1.8 },
      },
    ],
  };
}
