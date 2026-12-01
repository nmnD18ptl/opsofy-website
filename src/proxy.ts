import { NextResponse, type NextRequest } from "next/server";
import { demos } from "@/content/demos";
import { industries } from "@/content/industries";

/**
 * Unknown industry/demo slugs must return a real HTTP 404.
 * With Cache Components the prerendered shell is streamed with a 200 before the page's notFound()
 * runs, so we check the slug here, before rendering starts (Next.js docs: loading.md → Status codes).
 * Rewriting to an unmatched path renders the app's not-found page with status 404.
 */
const known: Record<string, Set<string>> = {
  industries: new Set(industries.map((industry) => industry.slug)),
  demos: new Set(demos.map((demo) => demo.slug)),
};

/** Metadata files that live next to the section pages (e.g. /industries/opengraph-image). */
const RESERVED = /^(opengraph-image|twitter-image|icon|apple-icon)/;

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (section && slug && known[section] && !known[section].has(slug) && !RESERVED.test(slug)) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/industries/:slug", "/demos/:slug"],
};
