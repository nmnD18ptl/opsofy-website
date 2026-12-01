import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ChevronRightIcon } from "@/components/ui/icons";
import { absoluteUrl } from "@/lib/seo";

export type Crumb = { label: string; href: string };

/** Visible breadcrumb trail + BreadcrumbList structured data. "Home" is added automatically. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.href),
    })),
  };

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={crumb.href} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className="font-medium text-ink">
                  {crumb.label}
                </span>
              ) : (
                <>
                  <Link href={crumb.href} className="rounded hover:text-brand-700 hover:underline">
                    {crumb.label}
                  </Link>
                  <ChevronRightIcon width={14} height={14} />
                </>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={jsonLd} />
    </nav>
  );
}
