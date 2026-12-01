import Link from "next/link";
import { serviceLines } from "@/content/services";
import { ArrowRightIcon, CheckIcon, NamedIcon } from "@/components/ui/icons";

export function ServiceLines() {
  return (
    <ul className="mt-12 grid gap-6 lg:grid-cols-2">
      {serviceLines.map((line) => (
        <li key={line.slug} className="flex flex-col rounded-2xl border border-line bg-white p-8 shadow-sm">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
            <NamedIcon name={line.icon} width={24} height={24} />
          </span>
          <h3 className="mt-6 font-display text-2xl font-bold text-ink">{line.name}</h3>
          <p className="mt-3 text-muted">{line.summary}</p>
          <ul className="mt-6 flex-1 space-y-3">
            {line.items.map((item) => (
              <li key={item} className="flex gap-3 text-ink">
                <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/services/${line.slug}`}
            className="mt-8 inline-flex items-center gap-2 self-start rounded font-semibold text-brand-700 hover:underline"
          >
            Learn more<span className="sr-only"> about {line.name.toLowerCase()}</span>
            <ArrowRightIcon width={18} height={18} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
