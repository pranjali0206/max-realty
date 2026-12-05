"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { MapPinOff, Search, SlidersHorizontal, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { projects } from "@/data/projects";
import { corridors } from "@/data/site";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";
import { ProjectCard } from "@/components/project/ProjectCard";
import { EnquireButton } from "@/components/layout/Enquiry";
import { MiniSelect, SelectRow, TypeChips, sortOptions } from "./FilterControls";
import { activeCount, applyFilters, corridorLabel, defaultFilters, parseFilters, suggestions, toSearch, type Filters } from "./filters";

const URL_EVENT = "projects:filters";
function subscribe(cb: () => void) {
  window.addEventListener(URL_EVENT, cb);
  window.addEventListener("popstate", cb);
  return () => {
    window.removeEventListener(URL_EVENT, cb);
    window.removeEventListener("popstate", cb);
  };
}

export function ProjectsExplorer() {
  const [sheet, setSheet] = useState(false);
  const [barShift, setBarShift] = useState(false);

  // The URL is the source of truth (?type= / ?corridor= / ?budget= / ?q=): shareable, and no
  // useSearchParams, so the page stays static. Server render uses the default filters.
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const f = useMemo(() => parseFilters(search), [search]);
  const setF = useCallback((next: Filters | ((s: Filters) => Filters)) => {
    const value = typeof next === "function" ? next(parseFilters(window.location.search)) : next;
    window.history.replaceState(null, "", `${window.location.pathname}${toSearch(value)}`);
    window.dispatchEvent(new Event(URL_EVENT));
  }, []);

  // The header hides on scroll-down on mobile; slide the sticky bar up with it.
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const mobile = window.matchMedia("(max-width: 1023px)").matches;
    setBarShift(mobile && y > 160 && y > prev);
  });

  useEffect(() => {
    if (!sheet) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheet(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [sheet]);

  const set = useCallback(<K extends keyof Filters>(k: K, v: Filters[K]) => setF((s) => ({ ...s, [k]: v })), [setF]);
  const results = useMemo(() => applyFilters(projects, f), [f]);
  const nActive = activeCount(f);
  const clear = () => setF((s) => ({ ...defaultFilters, sort: s.sort }));

  return (
    <>
      {/* Sticky filter bar */}
      <motion.div
        animate={{ y: barShift ? -64 : 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="sticky top-16 z-30 border-y border-n-150 bg-white/90 backdrop-blur-xl"
      >
        <div className="container-site flex min-h-[72px] items-center gap-3 py-3">
          {/* Desktop */}
          <div className="hidden flex-1 items-center gap-3 lg:flex">
            <TypeChips value={f.type} onChange={(v) => set("type", v)} layoutKey="bar" />
            <span className="mx-1 h-8 w-px bg-n-200" aria-hidden="true" />
            <div className="grid flex-1 grid-cols-3 gap-2 xl:max-w-[560px]">
              <SelectRow f={f} set={set} />
            </div>
          </div>
          {/* Mobile */}
          <button
            onClick={() => setSheet(true)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-n-200 px-4 text-sm font-semibold lg:hidden"
            aria-haspopup="dialog"
          >
            <SlidersHorizontal className="h-5 w-5 text-red-500" strokeWidth={1.8} />
            Filters
            {nActive > 0 && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-red-600 px-1.5 text-[12px] font-bold text-white">{nActive}</span>}
          </button>
          <MiniSelect className="ml-auto w-[190px] lg:w-[210px]" label="Sort projects" value={f.sort} onChange={(v) => set("sort", v as Filters["sort"])} options={sortOptions} />
        </div>
      </motion.div>

      <section className="container-site pt-8 pb-16 lg:pb-24" aria-labelledby="results-label">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <p id="results-label" className="text-[15px] text-muted" aria-live="polite">
            Showing <span className="t-num text-ink">{results.length}</span> of {projects.length} projects
          </p>
          {f.q && <ActiveChip label={`“${f.q}”`} onClear={() => set("q", "")} icon={<Search className="h-3.5 w-3.5" />} />}
          {f.corridor !== "all" && <ActiveChip label={corridorLabel(f.corridor)} onClear={() => set("corridor", "all")} />}
          {nActive > 0 && (
            <button onClick={clear} className="min-h-11 text-sm font-semibold text-ink link-u decoration-n-200 hover:text-red-700">
              Clear all
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {results.map((p, i) => (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: EASE, delay: Math.min(i, 6) * 0.04 }}
                >
                  <ProjectCard project={p} priority={i < 3} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <EmptyState f={f} onPickCorridor={(c) => setF({ ...defaultFilters, corridor: c, type: f.type })} onClear={clear} />
        )}
      </section>

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        {sheet && (
          <motion.div className="fixed inset-0 z-[90] flex items-end lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setSheet(false)} aria-hidden="true" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="filters-title"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.45, ease: EASE }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => info.offset.y > 120 && setSheet(false)}
              className="relative max-h-[88dvh] w-full overflow-y-auto rounded-t-lg bg-white px-5 pb-[max(env(safe-area-inset-bottom),24px)] pt-3"
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-n-200" aria-hidden="true" />
              <div className="flex items-center justify-between">
                <h2 id="filters-title" className="text-[22px] font-extrabold tracking-[-0.02em]">
                  Filters
                </h2>
                <button onClick={() => setSheet(false)} aria-label="Close filters" className="grid h-11 w-11 place-items-center rounded-full hover:bg-n-100">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6 space-y-6">
                <div>
                  <p className="mb-2 text-[13px] font-semibold text-ink">Type</p>
                  <TypeChips value={f.type} onChange={(v) => set("type", v)} layoutKey="sheet" />
                </div>
                <SelectRow f={f} set={set} compact={false} />
              </div>
              <div className="sticky bottom-0 -mx-5 mt-8 flex gap-3 border-t border-n-150 bg-white px-5 pt-4">
                <button onClick={clear} className="min-h-14 flex-1 rounded-full border border-n-200 font-semibold text-ink">
                  Clear
                </button>
                <button onClick={() => setSheet(false)} className="min-h-14 flex-[2] rounded-full bg-red-600 font-semibold text-white shadow-red">
                  Show {results.length} {results.length === 1 ? "project" : "projects"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ActiveChip({ label, onClear, icon }: { label: string; onClear: () => void; icon?: React.ReactNode }) {
  return (
    <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-pinkline bg-red-50 pl-3 pr-1 text-[13px] font-semibold text-red-700">
      {icon}
      {label}
      <button onClick={onClear} aria-label={`Remove filter ${label}`} className="grid h-7 w-7 place-items-center rounded-full hover:bg-red-100">
        <X className="h-3.5 w-3.5" />
      </button>
    </span>
  );
}

function EmptyState({ f, onPickCorridor, onClear }: { f: Filters; onPickCorridor: (c: Filters["corridor"]) => void; onClear: () => void }) {
  const near = suggestions(f);
  const others = corridors.filter((c) => c.id !== f.corridor);
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
      <div className="relative overflow-hidden rounded-lg border border-dashed border-pinkline bg-n-75 px-6 py-12 text-center md:px-12">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-red-500 shadow-soft">
          <MapPinOff className="h-6 w-6" strokeWidth={1.8} />
        </span>
        <h2 className="t-h3 mt-6">No projects match. Try another area</h2>
        <p className="mx-auto mt-2 max-w-[48ch] text-muted">Change a filter, pick a nearby corridor, or tell an advisor what you need. We often know of projects before they are listed.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {others.map((c) => (
            <button
              key={c.id}
              onClick={() => onPickCorridor(c.id)}
              className="inline-flex min-h-11 items-center rounded-full border border-n-200 bg-white px-4 text-sm font-semibold transition-colors hover:border-red-500 hover:text-red-700"
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <EnquireButton mode="enquire" project="Not sure yet">
            Ask an advisor
          </EnquireButton>
          <button onClick={onClear} className="min-h-11 px-2 font-semibold text-ink link-u decoration-n-200 hover:text-red-700">
            Clear all filters
          </button>
        </div>
      </div>
      <h3 className="t-eyebrow mt-16 text-muted">Nearest matches</h3>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {near.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function CantFindCard() {
  return (
    <section className="container-site pb-8">
      <div className={cn("relative isolate overflow-hidden rounded-lg border border-pinkline bg-n-75 px-6 py-12 md:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12")}>
        <div className="bg-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
        <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" aria-hidden="true" />
        <div className="max-w-[560px]">
          <p className="t-eyebrow text-muted">Not on the list?</p>
          <h2 className="mt-4 text-[28px] font-extrabold leading-tight tracking-[-0.02em] md:text-[32px]">Can&apos;t find what you need?</h2>
          <p className="mt-4 text-muted">Tell us your budget, area and type. An advisor will shortlist verified options, including projects not listed here yet.</p>
          <p lang="hi" className="hindi mt-2">
            बताइए, हम ढूंढ देंगे।
          </p>
        </div>
        <div className="mt-8 shrink-0 lg:mt-0">
          <EnquireButton mode="enquire" size="lg" magnetic>
            Share your requirement
          </EnquireButton>
        </div>
      </div>
    </section>
  );
}
