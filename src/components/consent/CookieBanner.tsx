"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { getConsent, setConsent } from "@/lib/consent";

// Fixed to the BOTTOM edge, opposite the header's `sticky top-0` — the two
// never occupy the same screen position, so they can't fight on scroll the
// way two competing top-pinned elements would.
export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getConsent() === null);
  }, []);

  function handleChoice(value: "granted" | "denied") {
    setConsent(value);
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-2xl flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-sage-700">
            Usamos cookies esenciales para el funcionamiento del sitio y, si lo
            aceptas, cookies de analítica para entender cómo se usa.{" "}
            <Link href="/politica-privacidad" className="underline underline-offset-4 hover:text-sage-900">
              Más información
            </Link>
          </p>
          <div className="flex shrink-0 gap-3">
            <button
              onClick={() => handleChoice("denied")}
              className="rounded-full border border-sage-300 px-5 py-2 text-sm text-sage-700 hover:bg-sage-50"
            >
              Solo esenciales
            </button>
            <button
              onClick={() => handleChoice("granted")}
              className="rounded-full bg-sage-700 px-5 py-2 text-sm font-medium text-mist-50 hover:bg-sage-800"
            >
              Aceptar
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
