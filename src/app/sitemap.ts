import type { MetadataRoute } from "next";
import { allRoutes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

const priority = (route: string) => (route === "/" ? 1 : route.split("/").length === 2 ? 0.8 : 0.6);

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes().map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: "monthly",
    priority: ["/privacy-policy", "/terms", "/data-deletion"].includes(route) ? 0.3 : priority(route),
  }));
}
