import { isTodo, site } from "@/config/site";
import { defaultDescription, siteUrl } from "@/lib/seo";

export type JsonLdNode = { "@type": string; [key: string]: unknown };

/** Only include values that are real (never publish TODO placeholders). */
function known<T extends string>(key: string, value: T): Record<string, T> {
  return isTodo(value) ? {} : { [key]: value };
}

const sameAs = Object.values(site.social).filter((url) => !isTodo(url));

const contactFields = {
  ...known("email", site.email),
  ...known("telephone", site.phone),
  ...known("address", site.address),
  ...(sameAs.length ? { sameAs } : {}),
};

export const organizationId = `${siteUrl}/#organization`;

export function organizationJsonLd(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: site.brandName,
    legalName: site.legalEntity,
    url: siteUrl,
    description: defaultDescription,
    ...contactFields,
    // TODO: add "logo" once a final logo file exists in /public/images.
  };
}

export function professionalServiceJsonLd(): JsonLdNode {
  return {
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#service`,
    name: site.brandName,
    url: siteUrl,
    description: defaultDescription,
    parentOrganization: { "@id": organizationId },
    areaServed: [
      "India",
      "United States",
      "United Kingdom",
      "European Union",
      "Middle East",
      "Australia",
    ],
    knowsAbout: [
      "Process automation",
      "Workflow automation",
      "Software integrations",
      "AI automation",
      "Business websites",
      "Ordering and booking apps",
      "Billing, inventory and CRM software",
    ],
    ...contactFields,
  };
}

/** Wraps nodes in a single schema.org @graph document. */
export function jsonLdGraph(...nodes: JsonLdNode[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
