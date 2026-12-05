import { hasType, projects, type ProjectType } from "@/data/projects";

/**
 * The four hero categories. Counts are DERIVED from src/data/projects.ts (using the same type matching
 * as the projects page), so they stay true as projects are added or removed.
 *
 * Server-only: import it from server components and pass plain values to client components.
 */

export type CategoryIcon = "plots" | "homes" | "apartments" | "commercial";

export type Category = {
  type: CategoryIcon;
  label: string;
  icon: CategoryIcon;
  count: number;
  href: string;
};

const defs: { type: CategoryIcon; label: string; filter: ProjectType }[] = [
  { type: "plots", label: "Plots", filter: "plots" },
  // The projects filter calls these "villas"; the hero calls them "Homes".
  { type: "homes", label: "Homes", filter: "villas" },
  { type: "apartments", label: "Apartments", filter: "apartments" },
  { type: "commercial", label: "Commercial", filter: "commercial" },
];

export const categories: Category[] = defs.map(({ type, label, filter }) => ({
  type,
  label,
  icon: type,
  count: projects.filter((p) => hasType(p, filter)).length,
  /** jumps to this type's row in the home page "Projects" section (ProjectsByType) */
  href: `#type-${filter}`,
}));

export const countLabel = (n: number) => `${n} ${n === 1 ? "project" : "projects"}`;
