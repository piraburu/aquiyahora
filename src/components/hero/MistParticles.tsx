"use client";

import { Sparkles } from "@react-three/drei";

// Soft drifting motes standing in for volumetric mist around the orb.
export function MistParticles() {
  return (
    <>
      <Sparkles count={220} scale={[9, 5, 6]} size={2.2} speed={0.15} opacity={0.35} color="#e7efdb" noise={1} />
      <Sparkles count={70} scale={[5, 3, 4]} size={4} speed={0.08} opacity={0.18} color="#ffffff" noise={0.6} />
    </>
  );
}
