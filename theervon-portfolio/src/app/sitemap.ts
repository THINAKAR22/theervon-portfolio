import type { MetadataRoute } from "next";
import { SITE, visibleProjects, SERVICES } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/services", "/projects", "/about", "/process", "/contact", "/privacy", ...SERVICES.map((s) => `/services/${s.slug}`)].map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 }));
  const projects = visibleProjects().map((p) => ({ url: `${SITE.url}/projects/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 }));
  return [...pages, ...projects];
}
