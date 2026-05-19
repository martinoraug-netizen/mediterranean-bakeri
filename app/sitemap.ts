import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { navigation } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return navigation.map((n) => ({
    url: `${site.url}${n.href === "/" ? "" : n.href}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: n.href === "/" ? 1 : 0.7,
  }));
}
