"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const HeroCanvas = dynamic(() => import("./HeroCanvas").then((m) => m.HeroCanvas), {
  ssr: false,
});

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section ref={sectionRef} className="relative h-[180vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <HeroCanvas sectionRef={sectionRef} />
        </div>

        {/* Mount-triggered entrance only — never re-runs from scroll or data
            updates, keeping it decoupled from the 3D scroll timeline. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        >
          <p className="mb-6 text-sm tracking-[0.35em] text-sage-700 uppercase">
            Mindfulness &amp; meditación
          </p>
          <h1 className="max-w-4xl text-display-md font-display text-sage-900 md:text-display-lg">
            Encuentra tu calma interior
          </h1>
          <p className="mt-8 max-w-xl text-lg text-sage-700 md:text-xl">
            Sesiones guiadas, acompañamiento cercano y un espacio para respirar,
            en Jerez de la Frontera y online.
          </p>
          <div className="pointer-events-auto mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#citas"
              className="rounded-full bg-sage-700 px-8 py-4 text-sm font-medium tracking-wide text-mist-50 shadow-lg shadow-sage-900/10 transition-transform hover:scale-[1.03] hover:bg-sage-800"
            >
              Reservar una sesión
            </a>
            <a
              href="#sesiones"
              className="rounded-full border border-sage-300 bg-white/40 px-8 py-4 text-sm font-medium tracking-wide text-sage-800 backdrop-blur transition-transform hover:scale-[1.03] hover:bg-white/70"
            >
              Ver sesiones guiadas
            </a>
          </div>
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="h-10 w-6 rounded-full border border-sage-400/60"
          >
            <div className="mx-auto mt-2 h-2 w-1 rounded-full bg-sage-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
