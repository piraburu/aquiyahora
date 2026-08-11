"use client";

import { useMemo } from "react";
import { buildThreads } from "./threadGeometry";
import { Thread } from "./Thread";

/**
 * The signature visual: a bundle of threads that starts as a tangled knot
 * (mental noise) and morphs into an elegant flowing form (clarity) as
 * `progressRef.current` moves from 0 to 1, driven externally by scroll.
 * Pointer reactivity is read per-thread, per-frame — nothing here re-renders
 * on scroll or on mouse move.
 */
export function ThreadCloud({ progressRef }: { progressRef: { current: number } }) {
  const threads = useMemo(() => buildThreads(), []);

  return (
    <group>
      {threads.map((data, i) => (
        <Thread key={i} data={data} index={i} progressRef={progressRef} />
      ))}
    </group>
  );
}
