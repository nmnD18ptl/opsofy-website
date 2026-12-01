import type { Demo, DemoNode } from "@/content/types";

/** Diagram grid units (SVG viewBox coordinates). */
export const CELL_W = 100;
export const CELL_H = 100;

export type ElementState = "idle" | "active" | "done";

export function nodeCenter(node: Pick<DemoNode, "col" | "row">) {
  return { x: (node.col + 0.5) * CELL_W, y: (node.row + 0.5) * CELL_H };
}

export function nodeById(demo: Demo, id: string): DemoNode {
  const node = demo.nodes.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Demo "${demo.slug}": unknown node "${id}"`);
  return node;
}

/**
 * State of every node/edge at a given step.
 * index -1 = not started (all idle). Earlier steps = done, current step = active.
 */
export function demoStateAt(demo: Demo, index: number) {
  const nodes: Record<string, ElementState> = {};
  const edges: Record<string, ElementState> = {};
  demo.steps.forEach((step, stepIndex) => {
    if (stepIndex > index) return;
    const state: ElementState = stepIndex === index ? "active" : "done";
    step.nodes.forEach((id) => (nodes[id] = state));
    step.edges.forEach((id) => (edges[id] = state));
  });
  return { nodes, edges };
}

/** Plain-language description of the diagram for screen readers. */
export function describeDemo(demo: Demo): string {
  const flows = demo.edges.map((edge) => `${nodeById(demo, edge.from).label} to ${nodeById(demo, edge.to).label}`);
  return `Diagram of the ${demo.title} workflow: ${flows.join(", ")}.`;
}

/** Throws at build time if a demo file references unknown nodes/edges or overlaps nodes. */
export function validateDemo(demo: Demo): Demo {
  const fail = (message: string) => {
    throw new Error(`Demo "${demo.slug}": ${message}`);
  };
  const nodeIds = new Set(demo.nodes.map((node) => node.id));
  const edgeIds = new Set(demo.edges.map((edge) => edge.id));
  const cells = new Set<string>();
  for (const node of demo.nodes) {
    if (node.col < 0 || node.col >= demo.cols || node.row < 0 || node.row >= demo.rows) fail(`node "${node.id}" is outside the grid`);
    const cell = `${node.col},${node.row}`;
    if (cells.has(cell)) fail(`two nodes share cell ${cell}`);
    cells.add(cell);
  }
  for (const edge of demo.edges) {
    if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to)) fail(`edge "${edge.id}" points to an unknown node`);
  }
  demo.steps.forEach((step, index) => {
    step.nodes.forEach((id) => nodeIds.has(id) || fail(`step ${index + 1} uses unknown node "${id}"`));
    step.edges.forEach((id) => edgeIds.has(id) || fail(`step ${index + 1} uses unknown edge "${id}"`));
  });
  return demo;
}
