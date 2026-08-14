"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Highlight } from "@/components/ui/Highlight";

const HeroCanvas = dynamic(() => import("./HeroCanvas").then((m) => m.HeroCanvas), {
  ssr: false,
});

/**
 * The chaos-to-clarity thread visual, ported over from claridad-aesthetic
 * and re-paletted to this branch's terracotta/sage tokens — replaces the
 * old plain-text hero (and its Marquee ticker) with the same scroll-driven
 * knot-unraveling scene. Copy lives in its own centered column on the left
 * half of the frame (generous margins on both sides, not flush to the
 * edge), and the thread bundle is biased further into the right half
 * (see HeroCanvas) so the two don't crowd or overlap — each reads as
 * centered within its own side rather than either being centered on the
 * whole viewport.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section ref={sectionRef} className="relative h-[260vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <HeroCanvas sectionRef={sectionRef} />
        </div>

        <div className="relative z-10 grid h-full grid-cols-1 items-center px-6 md:grid-cols-2 md:px-12 lg:px-16">
          {/* Mount-triggered entrance only — never re-runs from scroll or
              data updates, keeping it decoupled from the 3D scroll timeline.
              Confined to the first grid column (roughly the left half) and
              centered within it via mx-auto, so it keeps clear margins
              instead of hugging the edge or the midline. */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none mx-auto flex max-w-md flex-col items-center text-center"
          >
            <p className="mb-6 text-sm font-semibold tracking-[0.35em] text-accent-600 uppercase">
              Mindfulness &amp; meditación
            </p>
            <h1 className="text-display-md font-display font-bold tracking-tight text-sage-900 md:text-display-lg">
              Tu calma en <Highlight>buenas manos</Highlight>
            </h1>
            <p className="mt-8 max-w-md text-lg text-sage-700">
              Sesiones guiadas, acompañamiento cercano y un espacio para respirar,
              en Jerez de la Frontera y online.
            </p>
            <div className="pointer-events-auto mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#citas"
                className="rounded-full bg-accent-600 px-8 py-4 text-sm font-semibold text-mist-50 transition-transform hover:scale-[1.03] hover:bg-accent-700"
              >
                Reservar una sesión
              </a>
              <a
                href="#sesiones"
                className="rounded-full border border-sage-300 px-8 py-4 text-sm font-semibold text-sage-800 transition-transform hover:scale-[1.03] hover:bg-sage-50"
              >
                Ver sesiones guiadas
              </a>
            </div>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="h-10 w-6 rounded-full border border-accent-300/60"
          >
            <div className="mx-auto mt-2 h-2 w-1 rounded-full bg-accent-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
