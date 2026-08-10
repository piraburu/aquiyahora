"use client";

import { motion } from "framer-motion";
import { NumberCounter } from "@/components/ui/NumberCounter";

/**
 * The one deliberate dark "pause" section among mostly-light ones — an
 * isolated exception to the site's light theme (not a full dark-mode
 * variant), so it uses its own literal charcoal/cream classes rather than
 * the sage-* scale, which is calibrated for light backgrounds everywhere
 * else on this branch.
 */
export function Instructors() {
  return (
    <section id="instructores" className="bg-charcoal-900 py-28">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div>
          <p className="text-sm font-semibold tracking-[0.3em] text-accent-300 uppercase">Instructora</p>
          <h2 className="mt-4 text-display-sm font-display font-bold tracking-tight text-white">
            Acompañamiento cercano y experimentado
          </h2>
          <div className="mt-10 flex items-baseline gap-3">
            <NumberCounter
              value={10}
              suffix="+"
              className="font-display text-6xl font-bold text-accent-300 md:text-7xl"
            />
            <span className="text-white/60">años acompañando prácticas de mindfulness</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-white/10 bg-charcoal-800 p-8"
        >
          <div className="h-14 w-14 rounded-full bg-accent-500" aria-hidden />
          <div className="mt-4">
            <h3 className="font-display text-xl font-bold text-white">Cristina Villena Moraga</h3>
            <p className="text-sm text-white/60">Fundadora · Instructora de mindfulness y meditación</p>
          </div>
          <p className="mt-4 text-white/75">
            Acompaño prácticas de mindfulness y meditación en Jerez de la Frontera y
            online, con una escucha cercana y sin dogmas.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
