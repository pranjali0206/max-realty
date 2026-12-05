import { budgetOptions, hasType, projects, type Project, type ProjectStatus, type ProjectType } from "@/data/projects";
import { corridors, type CorridorId } from "@/data/site";

export type SortKey = "featured" | "price-asc" | "price-desc" | "newest";
export type BudgetId = (typeof budgetOptions)[number]["id"];

export type Filters = {
  type: ProjectType | "all";
  corridor: CorridorId | "all";
  status: ProjectStatus | "all";
  budget: BudgetId | "all";
  sort: SortKey;
  q: string;
};

export const defaultFilters: Filters = { type: "all", corridor: "all", status: "all", budget: "all", sort: "featured", q: "" };

export const sortLabels: Record<SortKey, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  newest: "Newest",
};

export const corridorLabel = (id: string) => corridors.find((c) => c.id === id)?.name ?? id;

const isIn = <T extends string>(v: string | null, list: readonly T[]): v is T => !!v && (list as readonly string[]).includes(v);

export function parseFilters(search: string): Filters {
  const sp = new URLSearchParams(search);
  const f = { ...defaultFilters };
  const t = sp.get("type");
  if (isIn(t, ["plots", "villas", "apartments", "commercial"] as const)) f.type = t;
  const c = sp.get("corridor") ?? sp.get("area");
  if (isIn(c, corridors.map((x) => x.id))) f.corridor = c as CorridorId;
  const s = sp.get("status");
  if (isIn(s, ["new-launch", "under-development", "ready-to-move"] as const)) f.status = s;
  const b = sp.get("budget");
  if (isIn(b, budgetOptions.map((x) => x.id))) f.budget = b as BudgetId;
  const so = sp.get("sort");
  if (isIn(so, ["featured", "price-asc", "price-desc", "newest"] as const)) f.sort = so;
  const q = sp.get("q") ?? sp.get("project");
  if (q) f.q = q;
  return f;
}

export function toSearch(f: Filters): string {
  const sp = new URLSearchParams();
  (Object.keys(f) as (keyof Filters)[]).forEach((k) => {
    if (f[k] !== defaultFilters[k]) sp.set(k, String(f[k]));
  });
  const s = sp.toString();
  return s ? `?${s}` : "";
}

export function activeCount(f: Filters) {
  return (["type", "corridor", "status", "budget", "q"] as const).filter((k) => f[k] !== defaultFilters[k]).length;
}

/**
 * Budget only filters projects whose total starting price is confirmed.
 * Projects with an unconfirmed price, or priced per sq ft, stay visible
 * ("price on request"), so a budget pick never hides them wrongly.
 */
function matchesBudget(p: Project, budget: Filters["budget"]) {
  if (budget === "all") return true;
  if (p.price.unit !== "total" || p.price.value == null) return true;
  const b = budgetOptions.find((x) => x.id === budget)!;
  return p.price.value >= b.min && p.price.value < b.max;
}

export function applyFilters(list: Project[], f: Filters): Project[] {
  const q = f.q.trim().toLowerCase();
  const out = list.filter(
    (p) =>
      (f.type === "all" || hasType(p, f.type)) &&
      (f.corridor === "all" || p.corridor === f.corridor) &&
      (f.status === "all" || p.status === f.status) &&
      matchesBudget(p, f.budget) &&
      (!q || `${p.name} ${p.developer} ${p.area}`.toLowerCase().includes(q)),
  );
  const order = new Map(list.map((p, i) => [p.slug, i]));
  const byOrder = (a: Project, b: Project) => order.get(a.slug)! - order.get(b.slug)!;
  // Unknown prices always sort last; ties keep the curated order.
  const price = (p: Project) => p.price.value;
  switch (f.sort) {
    case "featured":
      return out.sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || byOrder(a, b));
    case "newest":
      return out.sort((a, b) => b.listedOn.localeCompare(a.listedOn));
    case "price-asc":
    case "price-desc": {
      const dir = f.sort === "price-asc" ? 1 : -1;
      return out.sort((a, b) => {
        const pa = price(a);
        const pb = price(b);
        if (pa == null && pb == null) return byOrder(a, b);
        if (pa == null) return 1;
        if (pb == null) return -1;
        return (pa - pb) * dir;
      });
    }
  }
}

/** Nearest suggestions for the empty state: relax filters one at a time. */
export function suggestions(f: Filters, n = 3): Project[] {
  const relaxed: Filters[] = [
    { ...f, corridor: "all", q: "" },
    { ...f, status: "all", budget: "all", q: "" },
    { ...defaultFilters, type: f.type },
    { ...defaultFilters, corridor: f.corridor },
    defaultFilters,
  ];
  for (const r of relaxed) {
    const res = applyFilters(projects, { ...r, sort: "featured" });
    if (res.length) return res.slice(0, n);
  }
  return projects.slice(0, n);
}
