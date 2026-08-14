"use client";

import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import type { Group } from "three";
import { ThreadCloud } from "./ThreadCloud";
import { GlowCore } from "./GlowCore";
import { ScrollRig } from "./ScrollRig";

export function HeroCanvas({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const outerGroupRef = useRef<Group>(null);
  // A plain object (not a Three ref) so GSAP can tween `.current` as a
  // normal numeric property, read every frame by each Thread.
  const progressRef = useRef({ current: 0 }).current;
  // The whole two-column composition is now wrapped in a centered max-w-3xl
  // container (see HeroSection), so the knot only needs a modest rightward
  // bias to land within its own column, just past the shared gap — not the
  // much larger offset a full-viewport-wide split would need. Mobile keeps
  // everything centered.
  const isSplitLayout = typeof window !== "undefined" && window.innerWidth >= 768;

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 36 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#faf9f5"]} />
      <fog attach="fog" args={["#faf9f5", 5, 12]} />

      <group ref={outerGroupRef} position={[isSplitLayout ? 0.95 : 0, -0.1, 0]}>
        <GlowCore progressRef={progressRef} />
        <ThreadCloud progressRef={progressRef} />
      </group>

      <ScrollRig sectionRef={sectionRef} outerGroupRef={outerGroupRef} progressRef={progressRef} />
    </Canvas>
  );
}
