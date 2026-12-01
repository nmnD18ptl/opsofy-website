import type { ReactNode } from "react";
import type { Demo } from "@/content/types";
import { DemoBadge } from "@/components/ui/Section";

/** Shared card layout for the static and interactive demo views (keeps sizes identical). */
export function DemoFrame({ demo, diagram, panel }: { demo: Demo; diagram: ReactNode; panel: ReactNode }) {
  return (
    <div className="rounded-3xl border border-line bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-8">
        <p className="font-display text-lg font-semibold text-ink">{demo.title}</p>
        <DemoBadge label="Demo · sample data" />
      </div>
      <div className="grid lg:grid-cols-5">
        <div className="flex items-center px-3 py-8 sm:px-12 sm:py-10 lg:col-span-3">{diagram}</div>
        <div className="flex min-h-[22rem] flex-col border-t border-line bg-surface/60 p-5 sm:p-8 lg:col-span-2 lg:rounded-br-3xl lg:border-t-0 lg:border-l">
          {panel}
        </div>
      </div>
    </div>
  );
}
