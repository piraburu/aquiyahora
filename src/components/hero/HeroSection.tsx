"use client";

import { motion } from "framer-motion";
import { Highlight } from "@/components/ui/Highlight";
import { Marquee } from "@/components/ui/Marquee";

/**
 * A deliberately restrained hero for this branch — no 3D scene, no
 * scroll-pinned canvas. The signature move here is the alternating
 * light/dark section rhythm and the scroll-tinted feature panels further
 * down the page, not hero pyrotechnics (the reference site itself opens
 * with a plain logo strip, not an elaborate WebGL moment).
 */
export function HeroSection() {
  return (
    <section className="px-6 pt-40 pb-24 text-center md:pt-52">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-sm font-semibold tracking-[0.35em] text-accent-600 uppercase"
      >
        Mindfulness &amp; meditación
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-6 max-w-3xl text-display-md font-display font-bold tracking-tight text-sage-900 md:text-display-lg"
      >
        Tu calma en <Highlight>buenas manos</Highlight>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-8 max-w-xl text-lg text-sage-700"
      >
        Sesiones guiadas, acompañamiento cercano y un espacio para respirar,
        en Jerez de la Frontera y online.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"
      >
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
      </motion.div>

      <div className="mt-24">
        <Marquee text="Jerez de la Frontera · Online · 1:1 · Grupos" />
      </div>
    </section>
  );
}
