import type { TitledText } from "@/content/types";
import { CheckIcon } from "@/components/ui/icons";

/** Grid of title + description items with a check mark (e.g. "What we automate"). */
export function TitledList({ items, columns = 2 }: { items: TitledText[]; columns?: 2 | 3 }) {
  return (
    <ul className={`mt-10 grid gap-5 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((item) => (
        <li key={item.title} className="flex gap-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-700">
            <CheckIcon width={16} height={16} strokeWidth={3} />
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
            <p className="mt-1 text-muted">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Simple checklist (strings). */
export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-ink">
          <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent-700" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
