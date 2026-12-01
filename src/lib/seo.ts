import type { Metadata } from "next";
import { isTodo, site } from "@/config/site";

/** Absolute site URL. Falls back to localhost while `site.domain` is TODO. */
export const siteUrl = isTodo(site.domain)
  ? "http://localhost:3000"
  : site.domain.replace(/\/$/, "");

export const defaultDescription =
  "We automate the repetitive work in your business and build the software you're missing, so your team spends time on customers, not copy-paste.";

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${siteUrl}/`).toString();
}

type PageSeo = {
  /** Page title without the brand suffix (the layout template adds it). Omit for the home page. */
  title?: string;
  description: string;
  /** Route path, e.g. "/services". Used for the canonical URL and og:url. */
  path: string;
  noIndex?: boolean;
};

/**
 * Per-page metadata: title, description, canonical, Open Graph and Twitter tags.
 * Next.js shallow-merges metadata, so openGraph/twitter are built in full here.
 * OG images come from opengraph-image files (added in step 7).
 */
export function pageMetadata({ title, description, path, noIndex }: PageSeo): Metadata {
  const fullTitle = title ? `${title} | ${site.brandName}` : site.brandName;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.brandName,
      locale: "en",
      url: path,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
