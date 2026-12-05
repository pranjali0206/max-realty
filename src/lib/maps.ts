import type { Project } from "@/data/projects";

/** What Google Maps should look up for a project: its pin when we have one, otherwise its address or name + area. */
export function mapsQuery(project: Pick<Project, "geo" | "address" | "name" | "area">) {
  return project.geo ? `${project.geo.lat},${project.geo.lng}` : encodeURIComponent(project.address ?? `${project.name}, ${project.area}, Indore`);
}

/** Opens the project in Google Maps (the app on phones, the website elsewhere). */
export function googleMapsUrl(project: Pick<Project, "geo" | "address" | "name" | "area">) {
  return `https://www.google.com/maps/search/?api=1&query=${mapsQuery(project)}`;
}
