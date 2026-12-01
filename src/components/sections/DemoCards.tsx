import Link from "next/link";
import type { Demo } from "@/content/types";
import { DemoDiagram } from "@/components/demos/DemoDiagram";
import { DemoBadge } from "@/components/ui/Section";
import { ArrowRightIcon } from "@/components/ui/icons";

/** Gallery cards: small static diagram + title + summary, linking to /demos/[slug]. */
export function DemoCards({ demos }: { demos: Demo[] }) {
  return (
    <ul className="mt-12 grid gap-6 md:grid-cols-2">
      {demos.map((demo) => (
        <li key={demo.slug}>
          <Link
            href={`/demos/${demo.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:border-brand-300 hover:shadow-md motion-reduce:transition-none"
          >
            <div aria-hidden="true" className="border-b border-line bg-surface px-6 py-8 sm:px-10">
              <DemoDiagram demo={demo} />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <DemoBadge label="Demo" />
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">{demo.title}</h3>
              <p className="mt-2 flex-1 text-muted">{demo.summary}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-700 group-hover:underline">
                Watch it run <ArrowRightIcon width={18} height={18} />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
