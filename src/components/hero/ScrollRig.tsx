"use client";

import { useEffect } from "react";
import type { Group } from "three";
import { gsap } from "@/lib/gsap";

/**
 * Ties the *outer* group's rotation/position, and the thread bundle's
 * chaos→clarity progress, to scroll through a single GSAP ScrollTrigger
 * scrub. This mutates the three.js object (and a plain `{ current }` proxy
 * object GSAP can tween like any other numeric property) directly in an
 * effect — it never touches React state, so scrolling can never trigger a
 * React re-render of the scene (and, symmetrically, no data-driven
 * re-render of this component can ever interrupt the scroll timeline,
 * since the timeline lives entirely outside React's render path).
 */
export function ScrollRig({
  sectionRef,
  outerGroupRef,
  progressRef,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
  outerGroupRef: React.RefObject<Group | null>;
  progressRef: { current: number };
}) {
  useEffect(() => {
    const section = sectionRef.current;
    const group = outerGroupRef.current;
    if (!section || !group) return;

    const ctx = gsap.context(() => {
      // Two paces on one scrub timeline: the knot resolves into clarity
      // quickly (first ~45% of the scroll), then the whole bundle keeps
      // drifting and rotating across the full scroll range instead of
      // sitting still the moment it's formed — the thread simulation
      // fully forming early was reading as "confined to a small section";
      // the continued drift ties it to the rest of the scroll journey.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        })
        .to(progressRef, { current: 1, ease: "power2.out", duration: 0.45 }, 0)
        .to(group.rotation, { y: Math.PI * 0.85, x: 0.28, duration: 1 }, 0)
        .to(group.position, { x: "+=0.55", y: "-=0.55", z: "-=1.4", duration: 1 }, 0);
    }, section);

    return () => ctx.revert();
  }, [sectionRef, outerGroupRef, progressRef]);

  return null;
}
