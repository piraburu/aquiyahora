"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import type { Group } from "three";
import { Orb } from "./Orb";
import { MistParticles } from "./MistParticles";
import { PointerRig } from "./PointerRig";
import { ScrollRig } from "./ScrollRig";

export function HeroCanvas({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const outerGroupRef = useRef<Group>(null);
  const innerGroupRef = useRef<Group>(null);

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#faf9f5"]} />
      <fog attach="fog" args={["#faf9f5", 6, 15]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 5]} intensity={2} color="#eaf4dc" />
      <pointLight position={[-4, -2, -3]} intensity={0.7} color="#9fc98a" />

      <Suspense fallback={null}>
        <Environment resolution={128} frames={1}>
          <Lightformer intensity={2.2} color="#ffffff" position={[0, 3, 2]} scale={[6, 3, 1]} />
          <Lightformer intensity={1} color="#cfe3b9" position={[-3, -2, 2]} scale={[4, 4, 1]} />
          <Lightformer
            intensity={1.5}
            color="#ffffff"
            position={[3, 1, -2]}
            scale={[3, 6, 1]}
            rotation={[0, Math.PI, 0]}
          />
        </Environment>
      </Suspense>

      <group ref={outerGroupRef}>
        <group ref={innerGroupRef}>
          <Orb />
        </group>
      </group>
      <MistParticles />

      <PointerRig innerGroupRef={innerGroupRef} />
      <ScrollRig sectionRef={sectionRef} outerGroupRef={outerGroupRef} />
    </Canvas>
  );
}
