"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";

function isYouTube(src: string) {
  return /^[\w-]{11}$/.test(src) || src.includes("youtu");
}
function ytId(src: string) {
  const m = src.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : src;
}

/**
 * 9:16 video card. Shows a poster until tapped; the video (mp4 or YouTube) is only loaded on tap.
 * With no `src` yet, tapping shows a "coming soon" note instead.
 */
export function VideoCard({
  title,
  caption,
  src,
  poster,
  tone = "light",
  className,
}: {
  title: string;
  caption?: string;
  src?: string;
  poster?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [soon, setSoon] = useState(false);

  const play = () => {
    if (!src) {
      setSoon(true);
      setTimeout(() => setSoon(false), 2200);
      return;
    }
    setPlaying(true);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={spring}
      className={cn("group relative aspect-[9/16] overflow-hidden rounded-[20px] bg-n-900 shadow-card", className)}
    >
      {playing && src ? (
        isYouTube(src) ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${ytId(src)}?autoplay=1&playsinline=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <video src={src} poster={poster} controls autoPlay playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" />
        )
      ) : (
        <button onClick={play} aria-label={`Play video: ${title}${caption ? `, ${caption}` : ""}`} className="absolute inset-0 text-left">
          {poster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-premium group-hover:scale-105" />
          ) : (
            <PosterArt seed={title} tone={tone} />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          <span className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
            <span className="absolute h-16 w-16 animate-pulse-ring rounded-full bg-white/60 opacity-0 group-hover:opacity-100" />
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white/95 text-red-500 shadow-card transition-transform duration-300 ease-out-premium group-hover:scale-110">
              <Play className="ml-1 h-6 w-6" fill="currentColor" strokeWidth={0} />
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 p-5">
            {caption && <span className="block text-[12px] font-bold uppercase tracking-[0.1em] text-white/75">{caption}</span>}
            <span className="mt-1 block text-[18px] font-bold leading-tight text-white">{title}</span>
          </span>
        </button>
      )}
      <AnimatePresence>
        {soon && (
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute inset-x-4 top-4 rounded-full bg-white px-4 py-2 text-center text-[13px] font-semibold text-ink shadow-card"
            role="status"
          >
            Video coming soon
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function PosterArt({ seed, tone }: { seed: string; tone: "light" | "dark" }) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const angle = 140 + (h % 80);
  return (
    <span
      className="absolute inset-0 transition-transform duration-700 ease-out-premium group-hover:scale-105"
      style={{
        background:
          tone === "dark"
            ? `radial-gradient(120% 80% at ${20 + (h % 60)}% 20%, rgba(236,24,36,0.55), transparent 60%), linear-gradient(${angle}deg, #2A2A33, #16161D)`
            : `radial-gradient(120% 80% at ${20 + (h % 60)}% 15%, #F38C91, transparent 60%), linear-gradient(${angle}deg, #A3151D, #5E0C11)`,
      }}
    >
      <span className="bg-grid absolute inset-0 opacity-[0.06] [filter:invert(1)]" />
    </span>
  );
}
