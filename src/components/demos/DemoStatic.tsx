import type { Demo } from "@/content/types";
import { DemoDiagram } from "@/components/demos/DemoDiagram";
import { DemoFrame } from "@/components/demos/DemoFrame";

/**
 * Static version of a demo: full diagram + every step listed.
 * Server-rendered (good for SEO), shown before the player loads and
 * permanently for visitors who prefer reduced motion.
 */
export function DemoStatic({ demo }: { demo: Demo }) {
  return (
    <DemoFrame
      demo={demo}
      diagram={<DemoDiagram demo={demo} />}
      panel={
        <>
          <p className="text-sm text-muted">{demo.summary}</p>
          <ol className="mt-4 space-y-3">
            {demo.steps.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <span className="text-sm">
                  <span className="font-semibold text-ink">{step.title}.</span>{" "}
                  <span className="text-muted">{step.caption}</span>
                </span>
              </li>
            ))}
          </ol>
        </>
      }
    />
  );
}
