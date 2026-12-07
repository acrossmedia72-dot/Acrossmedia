import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { caseStudies } from "@/data/proof";
import { isFilled } from "@/lib/placeholder";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${site.url}${path}`;
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: url(path),
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1, "weekly"),
    entry("/services", 0.9),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.9)),
    entry("/how-we-work", 0.9, "monthly"),
    // Only real (fully filled) case studies are listed.
    ...caseStudies.filter(isFilled).map((c) => entry(`/work/${c.slug}`, 0.8)),
    ...industries.map((i) => entry(`/industries/${i.slug}`, 0.7)),
    entry("/about", 0.7),
    entry("/contact", 0.8, "yearly"),
    entry("/careers", 0.4),
    entry("/privacy", 0.2, "yearly"),
    entry("/terms", 0.2, "yearly"),
  ];
}
