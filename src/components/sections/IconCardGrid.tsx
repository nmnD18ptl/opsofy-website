import type { IconCard } from "@/content/types";
import { NamedIcon } from "@/components/ui/icons";

/** Grid of icon + title + description cards (problems, why us, ...). */
export function IconCardGrid({ items, columns = 4 }: { items: IconCard[]; columns?: 2 | 4 }) {
  const grid = columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2";
  return (
    <ul className={`mt-12 grid gap-6 ${grid}`}>
      {items.map((item) => (
        <li key={item.title} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <NamedIcon name={item.icon} width={22} height={22} />
          </span>
          <h3 className="mt-5 font-display text-lg font-semibold text-ink">{item.title}</h3>
          <p className="mt-2 text-muted">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
