"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, type BufferAttribute, type BufferGeometry } from "three";
import type { ThreadData } from "./threadGeometry";
import { POINTS_PER_THREAD } from "./threadGeometry";

export function Thread({
  data,
  index,
  progressRef,
}: {
  data: ThreadData;
  index: number;
  progressRef: { current: number };
}) {
  const geomRef = useRef<BufferGeometry>(null!);
  const positions = useMemo(() => new Float32Array(POINTS_PER_THREAD * 3), []);
  const { pointer } = useThree();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const progress = progressRef.current;

    for (let i = 0; i < POINTS_PER_THREAD; i++) {
      const c = data.chaos[i];
      const f = data.clarity[i];
      const ripplePhase = i * 0.35 + index * 0.6;
      const rippleX = Math.sin(t * 0.5 + ripplePhase) * 0.035 * (1 + pointer.x * 0.6);
      const rippleY = Math.cos(t * 0.45 + ripplePhase) * 0.035 * (1 + pointer.y * 0.6);

      positions[i * 3] = MathUtils.lerp(c.x, f.x, progress) + rippleX;
      positions[i * 3 + 1] = MathUtils.lerp(c.y, f.y, progress) + rippleY;
      positions[i * 3 + 2] = MathUtils.lerp(c.z, f.z, progress);
    }

    const attr = geomRef.current.attributes.position as BufferAttribute;
    attr.needsUpdate = true;
  });

  return (
    <line>
      <bufferGeometry ref={geomRef}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color={data.color} transparent opacity={0.6} />
    </line>
  );
}
