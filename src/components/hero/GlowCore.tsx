"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import type { Mesh } from "three";

/**
 * A single soft, self-illuminated glow behind the thread bundle — the one
 * "breathing" accent in the scene, on a slow ~5s cycle matching an unhurried
 * resting breath rather than a mechanical pulse. Gently contracts as the
 * threads settle from chaos into clarity, echoing the calm.
 */
export function GlowCore({ progressRef }: { progressRef: { current: number } }) {
  const ref = useRef<Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const breathe = 1 + Math.sin(t * ((Math.PI * 2) / 5)) * 0.06;
    const settle = 1 - progressRef.current * 0.15;
    ref.current.scale.setScalar(breathe * settle);
  });

  return (
    <Sphere ref={ref} args={[0.85, 32, 32]}>
      <meshBasicMaterial color="#e8a97c" transparent opacity={0.08} depthWrite={false} />
    </Sphere>
  );
}
