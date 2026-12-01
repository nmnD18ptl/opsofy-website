import Link from "next/link";
import type { Industry } from "@/content/types";
import { ArrowRightIcon, ChatIcon, NamedIcon } from "@/components/ui/icons";

export function IndustriesGrid({ industries }: { industries: Industry[] }) {
  return (
    <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {industries.map((industry) => (
        <li key={industry.slug}>
          <Link
            href={`/industries/${industry.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <NamedIcon name={industry.icon} width={22} height={22} />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-ink">{industry.name}</h3>
            <p className="mt-1 text-sm text-muted">{industry.audience}</p>
            <p className="mt-3 flex-1 text-muted">{industry.summary}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-700 group-hover:underline">
              View industry <ArrowRightIcon width={18} height={18} />
            </span>
          </Link>
        </li>
      ))}
      <li>
        <Link
          href="/contact"
          className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-brand-300 bg-brand-50/50 p-6 transition hover:border-brand-500 motion-reduce:transition-none"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-700">
            <ChatIcon width={22} height={22} />
          </span>
          <h3 className="mt-5 font-display text-lg font-semibold text-ink">Don&apos;t see your industry?</h3>
          <p className="mt-2 text-muted">If your team does repetitive work in software, we can probably help. Tell us how you work.</p>
          <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-700">
            Get in touch <ArrowRightIcon width={18} height={18} />
          </span>
        </Link>
      </li>
    </ul>
  );
}
