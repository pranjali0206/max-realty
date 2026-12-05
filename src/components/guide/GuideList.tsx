"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { articles, categoryLabels, type ArticleCategory } from "@/data/articles";
import { cn } from "@/lib/cn";
import { EASE, spring } from "@/lib/motion";
import { ArticleCard } from "./ArticleCard";

type Filter = "all" | ArticleCategory;
const chips: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  ...(Object.keys(categoryLabels) as ArticleCategory[]).map((id) => ({ id, label: categoryLabels[id] })),
];

/** Category chips + animated 3-column grid (featured article is shown separately above). */
export function GuideList({ excludeSlug }: { excludeSlug?: string }) {
  const [filter, setFilter] = useState<Filter>("all");
  const list = articles.filter((a) => a.slug !== excludeSlug && (filter === "all" || a.category === filter));

  return (
    <div>
      <LayoutGroup>
        <div role="group" aria-label="Filter articles by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {chips.map((c) => {
            const on = filter === c.id;
            const count = c.id === "all" ? articles.filter((a) => a.slug !== excludeSlug).length : articles.filter((a) => a.slug !== excludeSlug && a.category === c.id).length;
            return (
              <button
                key={c.id}
                aria-pressed={on}
                onClick={() => setFilter(c.id)}
                className={cn(
                  "relative isolate inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[15px] font-semibold transition-colors duration-200",
                  on ? "border-red-500 text-white" : "border-n-200 bg-white text-ink hover:border-n-400",
                )}
              >
                {on && <motion.span layoutId="guide-chip" className="absolute inset-0 -z-10 rounded-full bg-red-600" transition={spring} />}
                <span className="relative">{c.label}</span>
                <span className={cn("t-num relative text-[12px]", on ? "text-white/80" : "text-muted")}>{count}</span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <motion.ul layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((a) => (
            <motion.li
              key={a.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <ArticleCard article={a} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {list.length === 0 && (
        <div className="mt-8 rounded-lg border border-dashed border-n-200 bg-n-50 p-12 text-center">
          <p className="t-h3">More guides coming soon</p>
          <p className="mt-2 text-muted">Have a question you&apos;d like us to write about? Message us on WhatsApp.</p>
        </div>
      )}
    </div>
  );
}
