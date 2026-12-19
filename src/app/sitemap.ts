import type { MetadataRoute } from "next";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = personal.siteUrl;
  return [
    { url: absoluteUrl(base, "/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl(base, "/projects"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl(base, "/about"), changeFrequency: "yearly", priority: 0.5 },
    { url: absoluteUrl(base, "/contact"), changeFrequency: "yearly", priority: 0.5 },
    ...projects.map((p) => ({
      url: absoluteUrl(base, `/projects/${p.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
