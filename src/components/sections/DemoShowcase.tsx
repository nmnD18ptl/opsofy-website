import Link from "next/link";
import type { WorkflowStep } from "@/content/types";
import { DemoBadge } from "@/components/ui/Section";
import { ArrowRightIcon, NamedIcon } from "@/components/ui/icons";

/**
 * Static step-by-step view of a sample automation.
 * TODO (step 4): replace with the lazy-loaded interactive demo player (Play / Replay);
 * this static version becomes its reduced-motion fallback.
 */
export function DemoShowcase({ steps }: { steps: WorkflowStep[] }) {
  return (
    <div className="mt-12 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-lg font-semibold text-ink">WhatsApp order → invoice → stock → owner alert</p>
        <DemoBadge label="Demo" />
      </div>
      <ol className="mt-8 grid gap-6 lg:grid-cols-4 lg:gap-4">
        {steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-4 lg:flex-col">
            <div className="flex items-center gap-3 lg:w-full">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <NamedIcon name={step.icon} width={22} height={22} />
              </span>
              {index < steps.length - 1 && (
                <span aria-hidden="true" className="hidden flex-1 items-center text-brand-300 lg:flex">
                  <span className="h-0.5 flex-1 rounded-full bg-brand-100" />
                  <ArrowRightIcon width={18} height={18} />
                </span>
              )}
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                Step {index + 1} · {step.app}
              </p>
              <h3 className="mt-1 font-semibold text-ink">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href="/demos" className="mt-10 inline-flex items-center gap-2 rounded font-semibold text-brand-700 hover:underline">
        See more demos <ArrowRightIcon width={18} height={18} />
      </Link>
    </div>
  );
}
