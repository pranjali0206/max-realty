import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { allServices } from "@/content/services";

const u = (path: string) => new URL(path, site.url).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: u("/"), changeFrequency: "weekly", priority: 1 },
    { url: u("/projects"), changeFrequency: "weekly", priority: 0.9 },
    { url: u("/services"), changeFrequency: "monthly", priority: 0.8 },
    ...allServices.map((s) => ({ url: u(`/services/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: u("/about"), changeFrequency: "yearly", priority: 0.6 },
    { url: u("/guide"), changeFrequency: "weekly", priority: 0.7 },
    { url: u("/contact"), changeFrequency: "yearly", priority: 0.6 },
    { url: u("/developers"), changeFrequency: "yearly", priority: 0.4 },
    { url: u("/partners"), changeFrequency: "yearly", priority: 0.4 },
    { url: u("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: u("/terms"), changeFrequency: "yearly", priority: 0.2 },
  ];
  return [
    ...pages,
    ...projects.map((p) => ({ url: u(`/projects/${p.slug}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...articles.map((a) => ({ url: u(`/guide/${a.slug}`), lastModified: a.publishedOn, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
