"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import type { Mesh } from "three";

// The single signature visual for the site: one glowing, gently distorting
// orb. Deliberately not layered with extra decorative effects.
export function Orb() {
  const meshRef = useRef<Mesh>(null!);
  const glowRef = useRef<Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.08;
    meshRef.current.position.y = Math.sin(t * 0.4) * 0.12;
    glowRef.current.scale.setScalar(1 + Math.sin(t * 0.6) * 0.04);
  });

  return (
    <group>
      <Sphere ref={meshRef} args={[1, 128, 128]}>
        <MeshDistortMaterial
          color="#eef3e6"
          roughness={0.15}
          metalness={0.05}
          transmission={0.85}
          thickness={1.4}
          ior={1.2}
          distort={0.12}
          speed={0.6}
          clearcoat={1}
        />
      </Sphere>
      <Sphere ref={glowRef} args={[1.35, 32, 32]}>
        <meshBasicMaterial color="#c8dcb0" transparent opacity={0.08} depthWrite={false} />
      </Sphere>
      <pointLight color="#d8ecc4" intensity={3} distance={6} decay={2} />
    </group>
  );
}
