import type { ProcessStep } from "@/content/types";
import { NamedIcon } from "@/components/ui/icons";

export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step, index) => (
        <li key={step.title} className="relative rounded-2xl border border-line bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
              <NamedIcon name={step.icon} width={22} height={22} />
            </span>
            <span className="font-display text-3xl font-bold text-brand-100" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h3 className="mt-5 font-display text-lg font-semibold text-ink">
            <span className="sr-only">Step {index + 1}: </span>
            {step.title}
          </h3>
          <p className="mt-2 text-sm text-muted">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
