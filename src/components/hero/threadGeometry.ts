import { Vector3 } from "three";

const POINTS_PER_THREAD = 40;
const THREAD_COUNT = 16;

/** A tangled point on a trefoil-knot-like curve — the "mental noise" state. */
function chaosPoint(t: number, threadIndex: number): Vector3 {
  const phase = threadIndex * 0.4;
  const scale = 0.22 + (threadIndex % 3) * 0.02;
  const x = Math.sin(t + phase) + 1.6 * Math.sin(2 * t + phase * 0.5);
  const y = Math.cos(t + phase) - 1.6 * Math.cos(2 * t + phase * 0.5);
  const z = -1.2 * Math.sin(3 * t + phase);
  return new Vector3(x, y, z).multiplyScalar(scale);
}

/** A point on a smooth flowing vertical ribbon — the "clarity" state. */
function clarityPoint(u: number, threadIndex: number): Vector3 {
  const phase = threadIndex * 0.35;
  const radius = 0.22 + (threadIndex % 4) * 0.035;
  const y = (u - 0.5) * 2.6;
  const x = Math.sin(y * 1.3 + phase) * radius;
  const z = Math.cos(y * 1.3 + phase) * radius * 0.6;
  return new Vector3(x, y, z);
}

export type ThreadData = {
  chaos: Vector3[];
  clarity: Vector3[];
  color: string;
};

const PALETTE = ["#c96f3e", "#79935f", "#4d5e3c", "#e8a97c"];

/** Precomputed once (not per frame) — the two end-states each thread morphs between. */
export function buildThreads(): ThreadData[] {
  const threads: ThreadData[] = [];
  for (let i = 0; i < THREAD_COUNT; i++) {
    const chaos: Vector3[] = [];
    const clarity: Vector3[] = [];
    for (let p = 0; p < POINTS_PER_THREAD; p++) {
      const t = (p / (POINTS_PER_THREAD - 1)) * Math.PI * 2;
      const u = p / (POINTS_PER_THREAD - 1);
      chaos.push(chaosPoint(t, i));
      clarity.push(clarityPoint(u, i));
    }
    threads.push({ chaos, clarity, color: PALETTE[i % PALETTE.length] });
  }
  return threads;
}

export { POINTS_PER_THREAD };
