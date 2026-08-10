"use client";

import { useEffect } from "react";
import type { Group } from "three";
import { gsap } from "@/lib/gsap";

/**
 * Ties the *outer* group's rotation/position to scroll progress through a
 * GSAP ScrollTrigger scrub. This mutates the three.js object directly in an
 * effect + GSAP tween — it never touches React state, so scrolling can
 * never trigger a React re-render of the scene (and, symmetrically, no
 * data-driven re-render of this component can ever interrupt the scroll
 * timeline, since the timeline lives entirely outside React's render path).
 */
export function ScrollRig({
  sectionRef,
  outerGroupRef,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
  outerGroupRef: React.RefObject<Group | null>;
}) {
  useEffect(() => {
    const section = sectionRef.current;
    const group = outerGroupRef.current;
    if (!section || !group) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        })
        .to(group.rotation, { y: Math.PI * 0.55, x: 0.22, ease: "none" }, 0)
        .to(group.position, { z: -1.1, y: -0.35, ease: "none" }, 0);
    }, section);

    return () => ctx.revert();
  }, [sectionRef, outerGroupRef]);

  return null;
}
