import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { SHOW_PLACEHOLDERS } from "@/lib/placeholder";

export default function robots(): MetadataRoute.Robots {
  // Preview builds (with placeholders) are never indexed.
  if (SHOW_PLACEHOLDERS) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/thank-you", "/og"] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
