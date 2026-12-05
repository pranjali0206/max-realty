"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Building, ChevronDown, IndianRupee, MapPin, Search, Tag } from "lucide-react";
import { budgetOptions, projects, typeLabels } from "@/data/projects";
import { corridors } from "@/data/site";
import { EASE } from "@/lib/motion";

function Pick({
  id,
  label,
  icon: Icon,
  value,
  onChange,
  options,
  placeholder,
}: {
  id: string;
  label: string;
  icon: typeof Search;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}) {
  return (
    <div className="group relative flex min-h-16 flex-1 items-center gap-3 rounded-md px-4 transition-colors hover:bg-n-50 focus-within:bg-red-50/60">
      <Icon className="h-5 w-5 shrink-0 text-red-500" strokeWidth={1.8} aria-hidden="true" />
      <div className="relative min-w-0 flex-1">
        <label htmlFor={id} className="block text-[12px] font-bold uppercase tracking-[0.1em] text-muted">
          {label}
        </label>
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="block w-full cursor-pointer appearance-none truncate bg-transparent pr-6 text-[15px] font-semibold text-ink outline-none"
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute bottom-0.5 right-0 h-4 w-4 text-muted" aria-hidden="true" />
      </div>
    </div>
  );
}

/** White search card overlapping the hero's bottom edge. */
export function SearchBar() {
  const router = useRouter();
  const [project, setProject] = useState("");
  const [type, setType] = useState("");
  const [corridor, setCorridor] = useState("");
  const [budget, setBudget] = useState("");

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    if (project) return router.push(`/projects/${project}`);
    const q = new URLSearchParams();
    if (type) q.set("type", type);
    if (corridor) q.set("corridor", corridor);
    if (budget) q.set("budget", budget);
    router.push(`/projects${q.size ? `?${q}` : ""}`);
  };

  return (
    <div className="container-site relative z-10 -mt-24 lg:-mt-14">
      <motion.form
        role="search"
        aria-label="Find a project"
        onSubmit={go}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
        className="flex flex-col gap-1 rounded-lg border border-n-150 bg-white p-2 shadow-card-hover lg:flex-row lg:items-center lg:gap-0"
      >
        <Pick id="s-project" label="Project" icon={Building} value={project} onChange={setProject} placeholder="Any project" options={projects.map((p) => ({ value: p.slug, label: p.name }))} />
        <span className="mx-1 hidden h-10 w-px bg-n-150 lg:block" aria-hidden="true" />
        <Pick id="s-type" label="Type" icon={Tag} value={type} onChange={setType} placeholder="All types" options={Object.entries(typeLabels).map(([value, label]) => ({ value, label }))} />
        <span className="mx-1 hidden h-10 w-px bg-n-150 lg:block" aria-hidden="true" />
        <Pick id="s-area" label="Area" icon={MapPin} value={corridor} onChange={setCorridor} placeholder="All of Indore" options={corridors.map((c) => ({ value: c.id, label: c.name }))} />
        <span className="mx-1 hidden h-10 w-px bg-n-150 lg:block" aria-hidden="true" />
        <Pick id="s-budget" label="Budget" icon={IndianRupee} value={budget} onChange={setBudget} placeholder="Any budget" options={budgetOptions.map((b) => ({ value: b.id, label: b.label }))} />
        <button
          type="submit"
          className="btn-shine relative mt-1 inline-flex min-h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-red-600 px-8 font-semibold text-white shadow-red transition-colors hover:bg-red-700 active:scale-[0.98] active:bg-red-900 lg:ml-2 lg:mt-0"
        >
          <Search className="h-5 w-5" strokeWidth={2} /> Search
        </button>
      </motion.form>
    </div>
  );
}
