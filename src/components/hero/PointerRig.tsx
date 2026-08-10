"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

/**
 * Drives the *inner* group with a damped lerp toward the pointer position.
 * Scroll-driven rotation (ScrollRig) is applied to the outer group instead,
 * so the two reactive systems never write to the same transform and fight.
 */
export function PointerRig({ innerGroupRef }: { innerGroupRef: React.RefObject<Group | null> }) {
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    pointer.current.x = state.pointer.x;
    pointer.current.y = state.pointer.y;
    const g = innerGroupRef.current;
    if (!g) return;

    const damp = 1 - Math.pow(0.0008, delta);
    g.rotation.y += (pointer.current.x * 0.35 - g.rotation.y) * damp;
    g.rotation.x += (-pointer.current.y * 0.2 - g.rotation.x) * damp;
    g.position.x += (pointer.current.x * 0.45 - g.position.x) * damp;
    g.position.y += (-pointer.current.y * 0.25 - g.position.y) * damp;
  });

  return null;
}
