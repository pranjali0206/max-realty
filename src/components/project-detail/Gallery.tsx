"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Images, Play, X } from "lucide-react";import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { EASE, spring } from "@/lib/motion";
import { ProjectImage } from "@/components/project/ProjectImage";
import { VideoCard } from "@/components/home/VideoCard";

const placeholderViews = ["Entrance", "Master layout", "Internal roads", "Amenities", "Aerial view"];

type View = { src?: string; alt: string; seed: string };

function buildViews(p: Project): View[] {
  if (p.images.length) return p.images.map((src, i) => ({ src, alt: `${p.name}, photo ${i + 1} of ${p.images.length}`, seed: `${p.slug}-${i}` }));
  return placeholderViews.map((v, i) => ({ alt: `${p.name}, ${v.toLowerCase()}`, seed: `${p.slug}-${i}` }));
}

export function Gallery({ project }: { project: Project }) {
  const views = buildViews(project);
  const [tab, setTab] = useState<"photos" | "video">("photos");
  const [i, setI] = useState(0);
  const [box, setBox] = useState(false);
  const clips = [...(project.videos ?? []), ...(project.youtube ? [{ src: project.youtube, poster: "" }] : [])];
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  const go = useCallback((d: number) => setI((x) => (x + d + views.length) % views.length), [views.length]);

  useEffect(() => {
    if (!box) return;
    const opener = openerRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBox(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [box, go]);

  return (
    <div>
      {clips.length > 0 && (
        <div role="tablist" aria-label="Media" className="mb-4 inline-flex rounded-full border border-n-200 bg-white p-1">
          {(["photos", "video"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn("relative inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors", tab === t ? "text-white" : "text-ink hover:text-red-700")}
            >
              {tab === t && <motion.span layoutId="media-tab" transition={spring} className="absolute inset-0 rounded-full bg-red-600" />}
              <span className="relative inline-flex items-center gap-2">
                {t === "photos" ? <Images className="h-4 w-4" strokeWidth={1.8} /> : <Play className="h-4 w-4" strokeWidth={1.8} />}
                {t === "photos" ? `Photos (${views.length})` : `Videos (${clips.length})`}
              </span>
            </button>
          ))}
        </div>
      )}

      {tab === "photos" ? (
        <>
          <button
            ref={openerRef}
            onClick={() => setBox(true)}
            className="group relative block w-full overflow-hidden rounded-lg text-left"
            aria-label={`Open gallery: ${views[i].alt}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
                <ProjectImage src={views[i].src} alt={views[i].alt} type={project.type} seed={views[i].seed} className="aspect-[16/10]" sizes="(min-width: 1024px) 760px, 100vw" priority={i === 0} />
              </motion.div>
            </AnimatePresence>
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-semibold text-ink shadow-soft backdrop-blur">
              <Expand className="h-4 w-4 text-red-500" strokeWidth={1.8} />
              <span className="t-num">
                {i + 1} / {views.length}
              </span>
            </span>
          </button>
          <ul className="no-scrollbar mt-4 flex gap-3 overflow-x-auto" aria-label="Thumbnails">
            {views.map((v, k) => (
              <li key={v.seed} className="shrink-0">
                <button
                  onClick={() => setI(k)}
                  aria-label={`Show ${v.alt}`}
                  aria-current={k === i}
                  className={cn(
                    "group block w-28 overflow-hidden rounded-md ring-2 ring-offset-2 transition-[box-shadow,opacity] duration-200 md:w-32",
                    k === i ? "ring-red-500" : "opacity-70 ring-transparent hover:opacity-100",
                  )}
                >
                  <ProjectImage src={v.src} alt="" type={project.type} seed={v.seed} className="aspect-[4/3]" sizes="128px" label={false} />
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3" aria-label={`${project.name} videos`}>
          {clips.map((c, k) => (
            <li key={c.src}>
              <VideoCard title={project.name} caption={`Reel ${k + 1}`} src={c.src} poster={c.poster || undefined} />
            </li>
          ))}
        </ul>
      )}

      <AnimatePresence>
        {box && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} gallery`}
            className="fixed inset-0 z-[110] flex flex-col bg-ink/95 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center justify-between px-4 py-4 text-white md:px-8">
              <p className="text-sm font-semibold">
                <span className="t-num">
                  {i + 1} / {views.length}
                </span>
                <span className="ml-3 text-white/70">{views[i].alt}</span>
              </p>
              <button ref={closeRef} onClick={() => setBox(false)} aria-label="Close gallery" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-8 md:px-24">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="w-full max-w-[1100px]"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => (info.offset.x < -60 ? go(1) : info.offset.x > 60 ? go(-1) : null)}
                >
                  <ProjectImage src={views[i].src} alt={views[i].alt} type={project.type} seed={views[i].seed} className="aspect-[16/10] rounded-lg" sizes="100vw" />
                </motion.div>
              </AnimatePresence>
              <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:grid">
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:grid">
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
