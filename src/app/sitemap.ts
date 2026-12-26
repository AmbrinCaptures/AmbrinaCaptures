import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { hasLiveCaseStudy, publishedProjects } from "@/content/projects";
import { servicePages } from "@/content/service-pages";

// Fixed date: update when content changes (dynamic dates aren't allowed at prerender).
const updated = new Date("2026-12-26");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/capabilities", "/about", "/contact", "/privacy"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: updated,
    priority: p === "" ? 1 : p === "/privacy" ? 0.2 : 0.8,
  }));
  const studies = publishedProjects.filter(hasLiveCaseStudy).map((p) => ({
    url: `${site.url}/work/${p.slug}`,
    lastModified: updated,
    priority: 0.7,
  }));
  const services = servicePages.map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    lastModified: updated,
    priority: 0.9,
  }));
  return [...pages, ...services, ...studies];
}
