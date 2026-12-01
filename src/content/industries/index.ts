import type { Industry } from "@/content/types";
import { hardwareRetail } from "@/content/industries/hardware-retail";
import { healthcare } from "@/content/industries/healthcare";
import { hospitality } from "@/content/industries/hospitality";
import { manufacturing } from "@/content/industries/manufacturing";
import { services } from "@/content/industries/services";

/** Add or remove an industry here (one file per industry). Order = display order. */
export const industries: Industry[] = [manufacturing, hardwareRetail, services, hospitality, healthcare];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
