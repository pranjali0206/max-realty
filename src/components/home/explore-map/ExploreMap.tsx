"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Map, { AttributionControl, Layer, Marker, NavigationControl, Source, type MapRef } from "react-map-gl/maplibre";
import Supercluster from "supercluster";
import { getVersion, setWorkerUrl } from "maplibre-gl";
import type { CorridorId } from "@/data/site";
import { corridorGeo, mapConfig } from "@/config/map";
import { cn } from "@/lib/cn";
import { mapStyle } from "./style";

export type MapPoint = { slug: string; label: string; lng: number; lat: number };
export type FlyTarget = { kind: "project"; slug: string; lng: number; lat: number } | { kind: "corridor"; id: CorridorId } | null;
export type Padding = { top: number; right: number; bottom: number; left: number };

// The worker file is copied to public/ by scripts/copy-maplibre-worker.mjs (bundlers don't ship it).
setWorkerUrl(`/maplibre/maplibre-gl-worker.mjs?v=${getVersion()}`);

const corridorLines = {
  type: "FeatureCollection" as const,
  features: (Object.keys(corridorGeo) as CorridorId[]).map((id) => ({
    type: "Feature" as const,
    properties: { id },
    geometry: { type: "LineString" as const, coordinates: corridorGeo[id].line },
  })),
};

/**
 * MapLibre map for "Explore by location". Loaded lazily (next/dynamic, ssr:false) by ExploreByLocation.
 * Scroll zoom is off so the page always scrolls; drag + zoom buttons work (drag can be turned off on phones).
 */
export default function ExploreMap({
  points,
  target,
  activeSlug,
  hoverSlug,
  padding,
  dragPan,
  reduce,
  layoutKey,
  onPinClick,
  onPinHover,
  onReady,
  initial = mapConfig.initial,
}: {
  points: MapPoint[];
  target: FlyTarget;
  activeSlug: string | null;
  hoverSlug: string | null;
  padding: Padding;
  dragPan: boolean;
  reduce: boolean;
  /** changes when the map's box changes size (e.g. full-screen), so the canvas is resized */
  layoutKey: string;
  onPinClick: (slug: string) => void;
  onPinHover: (slug: string | null) => void;
  onReady: () => void;
  /** first view (defaults to the whole city) */
  initial?: { longitude: number; latitude: number; zoom: number };
}) {
  const ref = useRef<MapRef>(null);
  const style = useMemo(() => mapStyle(mapConfig.key), []);
  const [view, setView] = useState<{ zoom: number; bbox: [number, number, number, number] }>({ zoom: mapConfig.initial.zoom, bbox: [75.6, 22.5, 76.1, 22.95] });

  // clustering: only when zoomed out
  const index = useMemo(() => {
    const sc = new Supercluster<{ slug: string }>({ radius: 52, maxZoom: 12 });
    sc.load(points.map((p) => ({ type: "Feature", properties: { slug: p.slug }, geometry: { type: "Point", coordinates: [p.lng, p.lat] } })));
    return sc;
  }, [points]);
  const clusters = useMemo(() => index.getClusters(view.bbox, Math.floor(view.zoom)), [index, view]);
  const bySlug = useMemo(() => Object.fromEntries(points.map((p) => [p.slug, p])), [points]);

  const syncView = useCallback(() => {
    const m = ref.current;
    if (!m) return;
    const b = m.getBounds();
    setView({ zoom: m.getZoom(), bbox: [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()] });
  }, []);

  // fly to the focused project / corridor, debounced so fast scrolling only flies to the last one
  const targetKey = target ? (target.kind === "project" ? `p:${target.slug}` : `c:${target.id}`) : "";
  const paddingRef = useRef(padding);
  useEffect(() => {
    paddingRef.current = padding;
  });
  useEffect(() => {
    if (!target) return;
    const t = setTimeout(() => {
      const m = ref.current;
      if (!m) return;
      const pad = paddingRef.current;
      if (target.kind === "project") {
        const opts = { center: [target.lng, target.lat] as [number, number], zoom: mapConfig.projectZoom, pitch: 35, bearing: Math.round(Math.random() * 20 - 10), padding: pad };
        if (reduce) m.jumpTo(opts);
        else m.flyTo({ ...opts, duration: 1400, curve: 1.4, essential: true });
      } else {
        const b = corridorGeo[target.id].bounds;
        m.fitBounds(b, {
          padding: { top: pad.top + 60, right: pad.right + 60, bottom: pad.bottom + 60, left: pad.left + 60 },
          pitch: 0,
          bearing: 0,
          maxZoom: 13.5,
          duration: reduce ? 0 : 1400,
          essential: true,
        });
      }
    }, 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetKey, reduce]);

  useEffect(() => {
    ref.current?.resize();
  }, [layoutKey]);

  return (
    <Map
      ref={ref}
      mapStyle={style}
      initialViewState={initial}
      scrollZoom={false}
      dragRotate={false}
      touchPitch={false}
      dragPan={dragPan}
      touchZoomRotate={dragPan}
      attributionControl={false}
      onLoad={() => {
        syncView();
        onReady();
      }}
      onMoveEnd={syncView}
      style={{ position: "absolute", inset: 0 }}
    >
      <NavigationControl position="top-right" showCompass={false} />
      <AttributionControl position="bottom-right" compact={false} />

      <Source id="corridors" type="geojson" data={corridorLines}>
        <Layer
          id="corridor-band"
          type="line"
          layout={{ "line-cap": "round", "line-join": "round" }}
          paint={{ "line-color": "#ff5a62", "line-opacity": 0.42, "line-width": ["interpolate", ["linear"], ["zoom"], 10, 7, 14, 24] }}
        />
      </Source>

      {/* head office */}
      <Marker longitude={mapConfig.office.lng} latitude={mapConfig.office.lat} anchor="left" style={{ zIndex: 1 }}>
        <span className="flex items-center gap-1.5" aria-label={mapConfig.office.label} role="img">
          <span className="h-3 w-3 bg-[#16161d] outline-2 outline-white" />
          <span className="bg-white/90 px-1.5 py-0.5 text-[11px] font-semibold text-[#16161d]">{mapConfig.office.label}</span>
        </span>
      </Marker>

      {clusters.map((f) => {
        const [lng, lat] = f.geometry.coordinates as [number, number];
        const props = f.properties as { cluster?: boolean; cluster_id?: number; point_count?: number; slug?: string };
        if (props.cluster) {
          return (
            <Marker key={`c${props.cluster_id}`} longitude={lng} latitude={lat} anchor="center" style={{ zIndex: 5 }}>
              <button
                type="button"
                onClick={() => {
                  const z = Math.min(index.getClusterExpansionZoom(props.cluster_id!), 16);
                  ref.current?.flyTo({ center: [lng, lat], zoom: z, padding: paddingRef.current, duration: reduce ? 0 : 900 });
                }}
                className="grid h-9 min-w-9 place-items-center bg-[#16161d] px-2 text-[13px] font-bold text-white shadow-[0_6px_14px_rgba(22,22,29,0.25)] outline-2 outline-white"
                aria-label={`${props.point_count} projects here. Zoom in`}
              >
                {props.point_count}
              </button>
            </Marker>
          );
        }
        const p = bySlug[props.slug!];
        if (!p) return null;
        const on = p.slug === activeSlug;
        const hov = p.slug === hoverSlug;
        return (
          <Marker key={p.slug} longitude={p.lng} latitude={p.lat} anchor="bottom" style={{ zIndex: on ? 30 : hov ? 20 : 10 }}>
            <button
              type="button"
              onClick={() => onPinClick(p.slug)}
              onMouseEnter={() => onPinHover(p.slug)}
              onMouseLeave={() => onPinHover(null)}
              onFocus={() => onPinHover(p.slug)}
              onBlur={() => onPinHover(null)}
              aria-label={on ? `${p.label}: open in Google Maps (new tab)` : `${p.label}: show on the list`}
              className={cn("xm-pin flex origin-bottom flex-col items-center transition-transform duration-300", on && "scale-[1.15]")}
            >
              <span
                className={cn(
                  "relative whitespace-nowrap px-2.5 py-1.5 text-[13px] font-bold leading-none text-white shadow-[0_8px_18px_rgba(22,22,29,0.25)]",
                  on ? "xm-pulse bg-[linear-gradient(135deg,#ec1824,#a3111b)]" : "bg-[#16161d]",
                  hov && !on && "outline-2 outline-offset-2 outline-[#ec1824]",
                )}
              >
                {p.label}
              </span>
              <span className={cn("h-0 w-0 border-x-[6px] border-t-[8px] border-x-transparent", on ? "border-t-[#a3111b]" : "border-t-[#ec1824]")} aria-hidden="true" />
            </button>
          </Marker>
        );
      })}
    </Map>
  );
}
