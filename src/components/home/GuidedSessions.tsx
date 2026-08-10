"use client";

import { motion } from "framer-motion";

const SESSIONS = [
  {
    title: "Respiración consciente",
    duration: "20 min",
    description: "Una práctica breve para anclar la mente al presente a través de la respiración.",
    tint: "bg-accent-500/10",
  },
  {
    title: "Meditación guiada",
    duration: "35 min",
    description: "Un recorrido guiado por el cuerpo y la mente para soltar tensión acumulada.",
    tint: "bg-sage-500/10",
  },
  {
    title: "Mindfulness para dormir",
    duration: "25 min",
    description: "Una sesión suave pensada para cerrar el día y preparar un descanso profundo.",
    tint: "bg-accent-300/15",
  },
];

export function GuidedSessions() {
  return (
    <section id="sesiones" className="mx-auto max-w-6xl px-6 py-28">
      <p className="text-sm font-semibold tracking-[0.3em] text-accent-600 uppercase">Sesiones guiadas</p>
      <h2 className="mt-4 max-w-2xl text-display-sm font-display font-bold tracking-tight text-sage-900">
        Prácticas para cada momento del día
      </h2>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {SESSIONS.map((session, i) => (
          <motion.div
            key={session.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl border border-sage-200/60 p-8"
          >
            {/* The background tint fades in independently, on its own
                viewport trigger, once the card is mostly in view — the
                "page tints as you scroll past it" pattern. */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
              transition={{ duration: 0.8 }}
              className={`absolute inset-0 ${session.tint}`}
            />
            <div className="relative">
              <span className="rounded-full bg-accent-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-accent-700 uppercase">
                {session.duration}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-sage-900">{session.title}</h3>
              <p className="mt-4 text-sage-700">{session.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
