"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { AppointmentSlotRow } from "@/lib/supabase/types";

function toLocalInputValue(date: Date): string {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 16);
}

export function SlotCreateForm({ onCreated }: { onCreated: (row: AppointmentSlotRow) => void }) {
  const [start, setStart] = useState("");
  const [durationMin, setDurationMin] = useState(60);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    try {
      const startDate = new Date(start);
      const endDate = new Date(startDate.getTime() + durationMin * 60000);
      const supabase = createClient();
      const { data, error: insertError } = await supabase
        .from("appointment_slots")
        .insert({ start_time: startDate.toISOString(), end_time: endDate.toISOString() })
        .select()
        .single();
      if (insertError) throw insertError;
      onCreated(data);
      setStart("");
    } catch {
      setError("No se pudo crear la franja. Revisa la fecha e inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass flex flex-wrap items-end gap-4 rounded-3xl p-6">
      <label className="flex flex-col gap-1 text-sm text-sage-600">
        Inicio
        <input
          required
          type="datetime-local"
          min={toLocalInputValue(new Date())}
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="rounded-xl border border-sage-200 bg-white/60 px-4 py-3 text-sage-900 outline-none focus:border-sage-500"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm text-sage-600">
        Duración (min)
        <input
          required
          type="number"
          min={15}
          step={5}
          value={durationMin}
          onChange={(e) => setDurationMin(Number(e.target.value))}
          className="w-28 rounded-xl border border-sage-200 bg-white/60 px-4 py-3 text-sage-900 outline-none focus:border-sage-500"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-sage-700 px-6 py-3 text-sm font-medium text-mist-50 transition-transform hover:scale-[1.02] hover:bg-sage-800 disabled:opacity-60"
      >
        {pending ? "Creando…" : "Abrir franja"}
      </button>
      {error && <p className="w-full text-sm text-red-600">{error}</p>}
    </form>
  );
}
