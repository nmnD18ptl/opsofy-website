"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ComponentType } from "react";
import type { Demo as DemoData } from "@/content/types";
import { DemoStatic } from "@/components/demos/DemoStatic";

type PlayerProps = { demo: DemoData; autoPlay?: boolean };

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/** true on the server, so the static version is what gets prerendered. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  );
}

/**
 * A demo anywhere on the site:
 * - server / until it's near the viewport: static diagram + step list (SEO-friendly, no extra JS)
 * - near the viewport: the interactive player is fetched as a separate chunk (dynamic import,
 *   incl. framer-motion) and swapped in once loaded, so there's no blank/loading flash
 * - prefers-reduced-motion: stays static, player code is never downloaded
 */
export function Demo({ demo, autoPlay = false }: PlayerProps) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [Player, setPlayer] = useState<ComponentType<PlayerProps> | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;
    let cancelled = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import("@/components/demos/DemoPlayer").then((mod) => {
          if (!cancelled) setPlayer(() => mod.DemoPlayer);
        });
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [reducedMotion]);

  return <div ref={ref}>{Player && !reducedMotion ? <Player demo={demo} autoPlay={autoPlay} /> : <DemoStatic demo={demo} />}</div>;
}
