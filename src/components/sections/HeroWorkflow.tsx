import { Fragment } from "react";
import type { WorkflowStep } from "@/content/types";
import { DemoBadge } from "@/components/ui/Section";
import { CheckIcon, NamedIcon } from "@/components/ui/icons";

const STEP_DELAY_S = 1.2;

/** Animated (CSS-only) sample workflow for the hero. Static when reduced motion is on. */
export function HeroWorkflow({ steps }: { steps: WorkflowStep[] }) {
  return (
    <figure className="relative mx-auto w-full max-w-md rounded-2xl border border-line bg-white/80 p-5 shadow-xl shadow-brand-900/5 backdrop-blur sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink">Automation running</p>
        <DemoBadge />
      </div>

      <ol className="flex flex-col">
        {steps.map((step, index) => (
          <Fragment key={step.title}>
            {index > 0 && (
              <li aria-hidden="true" className="ml-[1.6rem] h-5 w-0.5 overflow-hidden rounded-full bg-accent-200">
                <span className="wf-flow block h-[calc(100%+12px)] w-full" />
              </li>
            )}
            <li className="relative flex items-center gap-3 rounded-xl border border-line bg-white p-3 shadow-sm">
              {/* Highlight ring: only its opacity animates (compositor-friendly) */}
              <span
                aria-hidden="true"
                className="wf-ring pointer-events-none absolute -inset-px rounded-xl border-2 border-accent-500 shadow-[0_0_0_4px_rgb(6_196_176/0.15)]"
                style={{ animationDelay: `${index * STEP_DELAY_S}s` }}
              />
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                <NamedIcon name={step.icon} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-muted">{step.app}</span>
                <span className="block truncate text-sm font-semibold text-ink">{step.title}</span>
                <span className="block truncate text-xs text-muted">{step.detail}</span>
              </span>
              <span
                className="wf-check flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white"
                style={{ animationDelay: `${index * STEP_DELAY_S}s` }}
                aria-hidden="true"
              >
                <CheckIcon width={14} height={14} strokeWidth={3} />
              </span>
            </li>
          </Fragment>
        ))}
      </ol>
      <figcaption className="sr-only">
        Sample workflow: {steps.map((step) => `${step.app}: ${step.title}`).join(", then ")}.
      </figcaption>
    </figure>
  );
}
