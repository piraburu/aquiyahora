"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

type Phase = "inhala" | "manten" | "exhala" | "pausa";

const PHASES: { name: Phase; duration: number; scale: number }[] = [
  { name: "inhala", duration: 4, scale: 1.5 },
  { name: "manten", duration: 4, scale: 1.5 },
  { name: "exhala", duration: 4, scale: 1 },
  { name: "pausa", duration: 4, scale: 1 },
];

/**
 * A box-breathing (4-4-4-4) guide — a bespoke interactive moment, ported
 * over without the letter-mask heading treatment other branches use for
 * this widget, to stay consistent with this branch's plain fade-up
 * headings elsewhere.
 */
export function BreathingGuide() {
  const [running, setRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!running) return;
    const current = PHASES[phaseIndex];
    timeoutRef.current = setTimeout(() => {
      setPhaseIndex((i) => (i + 1) % PHASES.length);
    }, current.duration * 1000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [running, phaseIndex]);

  function start() {
    setPhaseIndex(0);
    setRunning(true);
  }

  function reset() {
    setRunning(false);
    setPhaseIndex(0);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }

  const phase = PHASES[phaseIndex];
  const label: Record<Phase, string> = {
    inhala: "Inhala",
    manten: "Mantén",
    exhala: "Exhala",
    pausa: "Pausa",
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-28 text-center">
      <Reveal>
        <p className="text-sm font-semibold tracking-[0.3em] text-accent-600 uppercase">
          Un momento para respirar
        </p>
        <h2 className="mt-4 text-display-sm font-display font-bold tracking-tight text-sage-900">
          Prueba la respiración cuadrada
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sage-700">
          Cuatro segundos para inhalar, cuatro para mantener, cuatro para exhalar
          y cuatro de pausa. Un ciclo, y ya estás un poco más aquí.
        </p>
      </Reveal>

      <div className="relative mx-auto mt-14 flex h-64 w-64 items-center justify-center">
        <motion.div
          animate={{ scale: running ? phase.scale : 1 }}
          transition={{ duration: running ? phase.duration : 0.4, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-accent-600/15"
        />
        <motion.div
          animate={{ scale: running ? phase.scale * 0.82 : 0.82 }}
          transition={{ duration: running ? phase.duration : 0.4, ease: "easeInOut" }}
          className="absolute inset-0 m-auto h-3/4 w-3/4 rounded-full bg-accent-600/25"
        />
        <div className="relative z-10 rounded-full border border-sage-200 bg-mist-50 px-6 py-6 shadow-sm">
          <span className="font-display text-2xl font-bold text-sage-900">
            {running ? label[phase.name] : "—"}
          </span>
        </div>
      </div>

      <div className="mt-10 flex justify-center gap-4">
        {!running ? (
          <button
            onClick={start}
            className="rounded-full bg-accent-600 px-8 py-4 text-sm font-semibold text-mist-50 transition-transform hover:scale-[1.03] hover:bg-accent-700"
          >
            Empezar
          </button>
        ) : (
          <button
            onClick={reset}
            className="rounded-full border border-sage-300 px-8 py-4 text-sm font-semibold text-sage-800 transition-transform hover:scale-[1.03] hover:bg-sage-50"
          >
            Detener
          </button>
        )}
      </div>
    </section>
  );
}
