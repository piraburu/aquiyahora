"use client";

import { isDemoMode } from "@/lib/demo/store";

/**
 * Shown wherever content is being served from the local demo store instead
 * of Supabase, so it's clear the data isn't shared or persisted anywhere
 * beyond this browser. Uses the `glass` utility (defined per-branch in
 * globals.css) rather than hardcoded colors, so it reads correctly on every
 * branch's palette without per-branch styling.
 */
export function DemoModeNotice() {
  if (!isDemoMode()) return null;
  return (
    <p className="glass mt-4 inline-block rounded-full px-4 py-2 text-xs text-sage-700">
      Modo demostración: estos datos se guardan solo en este navegador. Conecta Supabase para pasar a datos reales.
    </p>
  );
}
