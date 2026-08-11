"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { createClient } from "@/lib/supabase/client";
import type { EventRow } from "@/lib/supabase/types";
import { createEvent, isDemoMode, updateEvent } from "@/lib/demo/store";

function toLocalInputValue(iso: string): string {
  const d = new Date(iso);
  const offset = d.getTimezoneOffset();
  return new Date(d.getTime() - offset * 60000).toISOString().slice(0, 16);
}

export function EventForm({
  event,
  onSaved,
  onCancel,
}: {
  event?: EventRow;
  onSaved: (row: EventRow) => void;
  onCancel?: () => void;
}) {
  const { session } = useAuth();
  const [title, setTitle] = useState(event?.title ?? "");
  const [description, setDescription] = useState(event?.description ?? "");
  const [start, setStart] = useState(event ? toLocalInputValue(event.start_time) : "");
  const [end, setEnd] = useState(event ? toLocalInputValue(event.end_time) : "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!session && !isDemoMode()) return;
    setPending(true);
    setError(null);
    const payload = {
      title,
      description: description || null,
      start_time: new Date(start).toISOString(),
      end_time: new Date(end).toISOString(),
    };

    if (isDemoMode()) {
      try {
        const row = event ? updateEvent(event.id, payload) : createEvent(payload);
        onSaved(row);
        if (!event) {
          setTitle("");
          setDescription("");
          setStart("");
          setEnd("");
        }
      } finally {
        setPending(false);
      }
      return;
    }

    const supabase = createClient();

    try {
      if (event) {
        const { data, error: updateError } = await supabase
          .from("events")
          .update(payload)
          .eq("id", event.id)
          .select()
          .single();
        if (updateError) throw updateError;
        onSaved(data);
      } else {
        const { data, error: insertError } = await supabase
          .from("events")
          .insert({ ...payload, created_by: session!.user.id })
          .select()
          .single();
        if (insertError) throw insertError;
        onSaved(data);
        setTitle("");
        setDescription("");
        setStart("");
        setEnd("");
      }
    } catch {
      setError("No se pudo guardar el evento. Revisa las fechas e inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass flex flex-col gap-4 rounded-3xl p-6">
      <input
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título del evento"
        className="rounded-xl border border-sage-200 bg-white/60 px-4 py-3 text-sage-900 outline-none focus:border-sage-500"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Descripción (opcional)"
        rows={3}
        className="rounded-xl border border-sage-200 bg-white/60 px-4 py-3 text-sage-900 outline-none focus:border-sage-500"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm text-sage-600">
          Inicio
          <input
            required
            type="datetime-local"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="rounded-xl border border-sage-200 bg-white/60 px-4 py-3 text-sage-900 outline-none focus:border-sage-500"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-sage-600">
          Fin
          <input
            required
            type="datetime-local"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            className="rounded-xl border border-sage-200 bg-white/60 px-4 py-3 text-sage-900 outline-none focus:border-sage-500"
          />
        </label>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-sage-700 px-6 py-3 text-sm font-medium text-mist-50 transition-transform hover:scale-[1.02] hover:bg-sage-800 disabled:opacity-60"
        >
          {pending ? "Guardando…" : event ? "Guardar cambios" : "Añadir evento"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-sage-300 px-6 py-3 text-sm text-sage-700"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
