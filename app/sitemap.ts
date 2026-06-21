import type { MetadataRoute } from "next";
import { getGuideSlugs } from "@/lib/guides";

const BASE = "https://starc.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/start-here", "/guides", "/tools"].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
  }));

  const guideRoutes = getGuideSlugs().map((slug) => ({
    url: `${BASE}/guides/${slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...guideRoutes];
}
