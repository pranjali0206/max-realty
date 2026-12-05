"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useState } from "react";

/** Search box for the 404 page: routes to /projects?q=… */
export function NotFoundSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(q.trim() ? `/projects?q=${encodeURIComponent(q.trim())}` : "/projects");
      }}
      className="mx-auto flex w-full max-w-[560px] items-center gap-2 rounded-full border border-n-200 bg-white p-2 shadow-card focus-within:border-red-500 focus-within:ring-4 focus-within:ring-red-500/15"
    >
      <label htmlFor="nf-q" className="sr-only">
        Search projects or areas
      </label>
      <Search className="ml-4 h-5 w-5 shrink-0 text-muted" strokeWidth={1.8} />
      <input
        id="nf-q"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search a project or area, e.g. Kanadia"
        className="min-h-12 flex-1 bg-transparent px-2 text-[16px] outline-none placeholder:text-n-400"
      />
      <button type="submit" className="btn-shine relative min-h-12 overflow-hidden rounded-full bg-red-600 px-6 font-semibold text-white transition-colors hover:bg-red-700">
        Search
      </button>
    </form>
  );
}
