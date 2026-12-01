import { demos } from "@/content/demos";
import { industries } from "@/content/industries";

/** Every public page. sitemap.xml is built from this, and tests/check scripts read sitemap.xml. */
export const staticRoutes = [
  "/",
  "/services",
  "/services/automation",
  "/services/digital-solutions",
  "/industries",
  "/demos",
  "/how-we-work",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/data-deletion",
] as const;

export function allRoutes(): string[] {
  return [
    ...staticRoutes,
    ...industries.map((industry) => `/industries/${industry.slug}`),
    ...demos.map((demo) => `/demos/${demo.slug}`),
  ];
}
