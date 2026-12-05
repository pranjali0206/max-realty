"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, MapPin, Ruler } from "lucide-react";
import type { Project } from "@/data/projects";
import { statusLabels } from "@/data/projects";
import { waLink } from "@/data/site";
import { priceLabel } from "@/lib/format";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ProjectImage } from "./ProjectImage";

export function StatusTag({ status, className }: { status: Project["status"]; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold",
        status === "new-launch" && "bg-red-600 text-white",
        status === "ready-to-move" && "bg-white text-ink",
        status === "under-development" && "bg-white text-ink",
        className,
      )}
    >
      {status !== "new-launch" && <span className={cn("h-1.5 w-1.5 rounded-full", status === "ready-to-move" ? "bg-success" : "bg-red-500")} />}
      {statusLabels[status]}
    </span>
  );
}

export function ReraBadge({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[12px] font-bold text-ink backdrop-blur", className)}>
      <BadgeCheck className="h-4 w-4 text-success" strokeWidth={2} />
      RERA
    </span>
  );
}

export function PriceLine({ project, className, small }: { project: Project; className?: string; small?: boolean }) {
  const { main, unit } = priceLabel(project.price);
  return (
    <p className={cn("flex items-baseline gap-1", className)}>
      <span className={cn("t-num tracking-[-0.01em] text-ink", small ? "text-[17px]" : "text-[20px]")}>{main}</span>
      <span className="text-[13px] font-semibold text-muted">{unit === "total" ? "onwards" : unit}</span>
    </p>
  );
}

/**
 * `compact` (home page): same width and 4:3 photo, but a shorter body, smaller type and sharp corners.
 */
export function ProjectCard({ project, className, priority, compact }: { project: Project; className?: string; priority?: boolean; compact?: boolean }) {
  const href = `/projects/${project.slug}`;
  const c = compact;
  return (
    <motion.article
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={spring}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden border border-n-150 bg-white shadow-card transition-shadow duration-300 ease-out-premium hover:shadow-card-hover",
        c ? "rounded-none" : "rounded-lg",
        className,
      )}
    >
      <div className="relative">
        <ProjectImage src={project.images[0]} alt={`${project.name}, ${project.area}`} type={project.type} seed={project.slug} className="aspect-[4/3]" priority={priority} />
        <StatusTag status={project.status} className={cn("absolute shadow-soft", c ? "left-3 top-3 rounded-none px-2.5 text-[11px]" : "left-4 top-4")} />
        <ReraBadge className={cn("absolute shadow-soft", c ? "right-3 top-3 rounded-none px-2 text-[11px]" : "right-4 top-4")} />
      </div>
      <div className={cn("flex flex-1 flex-col", c ? "px-4 pb-4 pt-3.5" : "p-6")}>
        <p className={cn("font-bold uppercase tracking-[0.1em] text-muted", c ? "text-[11px]" : "text-[12px]")}>{project.developer}</p>
        <h3 className={cn("mt-1 font-bold leading-tight tracking-[-0.01em]", c ? "text-[18px]" : "text-[22px]")}>
          {/* prefetch: project pages are prerendered, so fetch the whole page (not just the shared shell) as soon as the card is visible */}
          <Link href={href} prefetch className="after:absolute after:inset-0 after:content-['']">
            {project.name}
          </Link>
        </h3>
        <ul className={cn("text-muted", c ? "mt-2 space-y-1 text-[13px]" : "mt-3 space-y-1.5 text-[14px]")}>
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-red-500" strokeWidth={1.8} />
            {project.area}, Indore
          </li>
          <li className="flex items-center gap-2">
            <Ruler className="h-4 w-4 shrink-0 text-red-500" strokeWidth={1.8} />
            {project.sizeRange}
          </li>
        </ul>
        {/* compact: price and buttons share one row */}
        <div className={cn("mt-auto", c ? "flex items-center justify-between gap-3 pt-3" : "pt-6")}>
          <PriceLine project={project} small={c} className={c ? "min-w-0 flex-wrap gap-x-1 gap-y-0" : undefined} />
          <div className={cn("relative z-10 flex gap-2", c ? "shrink-0" : "mt-4")}>
            <Link
              href={href}
              prefetch
              className={cn(
                "group/v inline-flex flex-1 items-center justify-center gap-2 border-[1.5px] border-red-500 font-semibold text-red-600 transition-colors hover:bg-red-600 hover:text-white",
                c ? "min-h-10 flex-none rounded-none px-3.5 text-[14px]" : "min-h-12 rounded-full px-5 text-[15px]",
              )}
            >
              {c ? "Details" : "View details"}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out-premium group-hover:translate-x-1" />
            </Link>
            <a
              href={waLink(project.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp about ${project.name}`}
              className={cn("grid shrink-0 place-items-center bg-success/10 text-success transition-colors hover:bg-success hover:text-white", c ? "h-10 w-10 rounded-none" : "h-12 w-12 rounded-full")}
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-n-150 bg-white" aria-hidden="true">
      <div className="relative aspect-[4/3] overflow-hidden bg-n-100">
        <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
      </div>
      <div className="space-y-3 p-6">
        {["w-1/3", "w-2/3", "w-1/2", "w-2/5"].map((w, i) => (
          <div key={i} className={cn("relative h-4 overflow-hidden rounded-full bg-n-100", w)}>
            <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
          </div>
        ))}
        <div className="h-12 rounded-full bg-n-100" />
      </div>
    </div>
  );
}
