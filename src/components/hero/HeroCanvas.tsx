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

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 36 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#faf9f5"]} />
      <fog attach="fog" args={["#faf9f5", 5, 12]} />

      {/* Centered behind the now-centered copy, rather than claridad's
          right-biased split layout. */}
      <group ref={outerGroupRef} position={[0, -0.1, 0]}>
        <GlowCore progressRef={progressRef} />
        <ThreadCloud progressRef={progressRef} />
      </group>

      <ScrollRig sectionRef={sectionRef} outerGroupRef={outerGroupRef} progressRef={progressRef} />
    </Canvas>
  );
}
