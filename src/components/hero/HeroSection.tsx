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
 * knot-unraveling scene. The two-column composition is wrapped in a
 * max-width container that's itself centered on the viewport (generous,
 * even margins on both outer edges), with a modest explicit gap between
 * the columns — text pushed toward that gap via ml-auto rather than
 * floating in the middle of its own half, so the whole thing reads as one
 * compact, centered composition instead of two pieces stranded far apart.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section ref={sectionRef} className="relative h-[260vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <HeroCanvas sectionRef={sectionRef} />
        </div>

        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <div className="mx-auto grid w-full max-w-3xl grid-cols-1 items-center gap-10 md:grid-cols-2">
            {/* Mount-triggered entrance only — never re-runs from scroll or
                data updates, keeping it decoupled from the 3D scroll timeline.
                Pushed toward the shared gap (md:ml-auto) rather than centered
                within its own column, so it sits close to — but doesn't
                overlap — the thread bundle on the other side. */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none mx-auto flex max-w-md flex-col items-center text-center md:mx-0 md:ml-auto md:mr-0"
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
