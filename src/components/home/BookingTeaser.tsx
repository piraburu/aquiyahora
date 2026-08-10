"use client";

import Link from "next/link";
import { motion } from "framer-motion";

/**
 * The second (and last) deliberate dark beat — a bold closing CTA,
 * bookending the Instructors section for the alternating light/dark
 * rhythm this branch is built around.
 */
export function BookingTeaser() {
  return (
    <section id="citas" className="bg-charcoal-900 px-6 py-28 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-sm font-semibold tracking-[0.3em] text-accent-300 uppercase">Citas 1:1</p>
        <h2 className="mx-auto mt-4 max-w-xl text-display-md font-display font-bold tracking-tight text-white">
          Reserva tu sesión individual
        </h2>
        <p className="mx-auto mt-6 max-w-md text-white/70">
          Elige una franja disponible y reserva tu espacio en unos segundos.
        </p>
        <Link
          href="/citas"
          className="mt-8 inline-block rounded-full bg-accent-500 px-8 py-4 text-sm font-semibold text-charcoal-900 transition-transform hover:scale-[1.03] hover:bg-accent-300"
        >
          Ver franjas disponibles
        </Link>
      </motion.div>
    </section>
  );
}
