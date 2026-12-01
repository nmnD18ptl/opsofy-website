"use client";

import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import { useEffect, useState } from "react";
import type { Demo } from "@/content/types";
import { DemoDiagram } from "@/components/demos/DemoDiagram";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon, ReplayIcon } from "@/components/ui/icons";
import { demoStateAt, nodeById, nodeCenter } from "@/lib/demo";

const STEP_MS = 3400;
const FIRST_STEP_DELAY_MS = 250;

/**
 * Interactive step-by-step demo player (scripted, deterministic, no backend).
 * Loaded lazily by <Demo>; never rendered for reduced-motion visitors.
 */
export function DemoPlayer({ demo, autoPlay = false }: { demo: Demo; autoPlay?: boolean }) {
  const last = demo.steps.length - 1;
  const [index, setIndex] = useState(-1);
  const [playing, setPlaying] = useState(autoPlay);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => {
        if (index >= last) setPlaying(false);
        else setIndex(index + 1);
      },
      index < 0 ? FIRST_STEP_DELAY_MS : STEP_MS,
    );
    return () => window.clearTimeout(timer);
  }, [playing, index, last]);

  const finished = index >= last && !playing;
  const step = index >= 0 ? demo.steps[index] : undefined;
  const { nodes, edges } = demoStateAt(demo, index);

  function togglePlay() {
    if (playing) return setPlaying(false);
    if (finished) setIndex(-1);
    setPlaying(true);
  }

  function goTo(next: number) {
    setPlaying(false);
    setIndex(Math.max(0, Math.min(last, next)));
  }

  const playLabel = playing ? "Pause" : finished ? "Replay" : index < 0 ? "Play" : "Resume";
  const PlayButtonIcon = playing ? PauseIcon : finished ? ReplayIcon : PlayIcon;

  const packets = (step?.edges ?? []).map((edgeId) => {
    const edge = demo.edges.find((candidate) => candidate.id === edgeId);
    if (!edge) return null;
    const a = nodeCenter(nodeById(demo, edge.from));
    const b = nodeCenter(nodeById(demo, edge.to));
    return (
      <m.circle
        key={`${index}-${edgeId}`}
        r={5}
        className="fill-accent-500"
        initial={{ cx: a.x, cy: a.y, opacity: 0 }}
        animate={{ cx: [a.x, b.x], cy: [a.y, b.y], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.1, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.4 }}
      />
    );
  });

  return (
    <LazyMotion features={domAnimation} strict>
      <DemoFrame
        demo={demo}
        diagram={<DemoDiagram demo={demo} nodeStates={nodes} edgeStates={edges} overlay={packets} />}
        panel={
          <>
            <div aria-live="polite" aria-atomic="true" className="flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={index}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  {step ? (
                    <>
                      <p className="text-xs font-semibold tracking-wide text-accent-700 uppercase">
                        Step {index + 1} of {demo.steps.length}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-ink">{step.title}</h3>
                      <p className="mt-2 text-muted">{step.caption}</p>
                      {step.payload && (
                        <div className="mt-4 rounded-xl border border-line bg-white p-4 shadow-sm">
                          <p className="text-xs font-semibold text-muted">{step.payload.label}</p>
                          <ul className="mt-2 space-y-1 font-mono text-[13px] whitespace-pre-wrap text-ink">
                            {step.payload.lines.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <p className="text-xs font-semibold tracking-wide text-accent-700 uppercase">{demo.steps.length} steps</p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-ink">{demo.title}</h3>
                      <p className="mt-2 text-muted">{demo.summary}</p>
                      <p className="mt-4 text-sm text-muted">Press Play to watch it run, or step through at your own pace.</p>
                    </>
                  )}
                </m.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-brand-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
              >
                <PlayButtonIcon width={18} height={18} />
                {playLabel}
              </button>
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                disabled={index <= 0}
                aria-label="Previous step"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-ink hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                disabled={index >= last}
                aria-label="Next step"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-ink hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRightIcon />
              </button>
            </div>

            <ol className="mt-4 flex gap-1.5" aria-label="Steps">
              {demo.steps.map((item, stepIndex) => (
                <li key={item.title} className="flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(stepIndex)}
                    aria-label={`Step ${stepIndex + 1}: ${item.title}`}
                    aria-current={stepIndex === index ? "step" : undefined}
                    className="group block w-full py-2"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-colors ${
                        stepIndex < index ? "bg-brand-400" : stepIndex === index ? "bg-accent-500" : "bg-line group-hover:bg-brand-200"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ol>
          </>
        }
      />
    </LazyMotion>
  );
}
