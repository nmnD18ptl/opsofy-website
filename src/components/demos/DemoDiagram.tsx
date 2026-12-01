import type { ReactNode } from "react";
import type { Demo } from "@/content/types";
import { CheckIcon, NamedIcon } from "@/components/ui/icons";
import { CELL_H, CELL_W, describeDemo, nodeById, nodeCenter, type ElementState } from "@/lib/demo";

const edgeStroke: Record<ElementState, string> = {
  idle: "stroke-brand-200",
  active: "stroke-accent-500",
  done: "stroke-brand-400",
};

const markerFill: Record<ElementState, string> = {
  idle: "fill-brand-200",
  active: "fill-accent-500",
  done: "fill-brand-400",
};

function tileClasses(state: ElementState, automation: boolean) {
  const base =
    "relative flex h-12 w-12 items-center justify-center rounded-2xl border-2 shadow-sm transition-all duration-300 motion-reduce:transition-none sm:h-14 sm:w-14";
  if (state === "active") {
    return `${base} scale-110 border-accent-500 ring-4 ring-accent-200 ${automation ? "bg-brand-700 text-white" : "bg-accent-50 text-accent-800"}`;
  }
  if (state === "done") {
    return `${base} border-brand-400 ${automation ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-700"}`;
  }
  return `${base} ${automation ? "border-brand-600 bg-brand-600 text-white" : "border-line bg-white text-muted"}`;
}

type Props = {
  demo: Demo;
  nodeStates?: Record<string, ElementState>;
  edgeStates?: Record<string, ElementState>;
  /** Extra SVG content drawn above edges and below nodes (e.g. moving data packets). */
  overlay?: ReactNode;
};

/** Pure diagram: nodes on a grid, edges as lines with a direction arrow. No animation library. */
export function DemoDiagram({ demo, nodeStates = {}, edgeStates = {}, overlay }: Props) {
  const width = demo.cols * CELL_W;
  const height = demo.rows * CELL_H;
  const markerId = (state: ElementState) => `${demo.slug}-arrow-${state}`;

  return (
    <div role="img" aria-label={describeDemo(demo)} className="relative w-full" style={{ aspectRatio: `${width} / ${height}` }}>
      <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          {(["idle", "active", "done"] as const).map((state) => (
            <marker key={state} id={markerId(state)} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M1 1 9 5 1 9Z" className={markerFill[state]} />
            </marker>
          ))}
        </defs>
        {demo.edges.map((edge) => {
          const a = nodeCenter(nodeById(demo, edge.from));
          const b = nodeCenter(nodeById(demo, edge.to));
          const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
          const state = edgeStates[edge.id] ?? "idle";
          return (
            <path
              key={edge.id}
              d={`M${a.x} ${a.y} L${mid.x} ${mid.y} L${b.x} ${b.y}`}
              fill="none"
              strokeWidth={2.5}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              strokeDasharray={state === "idle" ? "4 5" : undefined}
              markerMid={`url(#${markerId(state)})`}
              className={`${edgeStroke[state]} transition-colors duration-300`}
            />
          );
        })}
        {overlay}
      </svg>

      {demo.nodes.map((node) => {
        const state = nodeStates[node.id] ?? "idle";
        const automation = node.kind === "automation";
        return (
          <div
            key={node.id}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{ left: `${((node.col + 0.5) / demo.cols) * 100}%`, top: `${((node.row + 0.5) / demo.rows) * 100}%` }}
          >
            <span className={tileClasses(state, automation)}>
              <NamedIcon name={node.icon} width={24} height={24} />
              {state === "done" && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent-600 text-white ring-2 ring-white">
                  <CheckIcon width={12} height={12} strokeWidth={3} />
                </span>
              )}
            </span>
            <span
              className={`mt-1.5 rounded-md bg-white/90 px-1.5 text-center text-[11px] leading-tight font-semibold whitespace-nowrap sm:text-sm ${
                state === "idle" ? "text-muted" : "text-ink"
              }`}
            >
              {node.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
