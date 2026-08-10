"use client";

import { useState } from "react";
import { formatTime } from "@/lib/date";
import type { AppointmentSlotRow } from "@/lib/supabase/types";

export function SlotCard({
  slot,
  isOwnBooking,
  isAdmin,
  bookedByLabel,
  onReserve,
  onCancel,
}: {
  slot: AppointmentSlotRow;
  isOwnBooking: boolean;
  isAdmin: boolean;
  bookedByLabel?: string;
  onReserve: (slotId: string, notes: string) => Promise<void>;
  onCancel: (slotId: string) => Promise<void>;
}) {
  const [expanded, setExpanded] = useState(false);
  const [notes, setNotes] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isOpen = slot.booked_by === null;

  async function handleReserve() {
    setPending(true);
    setError(null);
    try {
      await onReserve(slot.id, notes);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo reservar la franja.");
    } finally {
      setPending(false);
    }
  }

  async function handleCancel() {
    setPending(true);
    setError(null);
    try {
      await onCancel(slot.id);
    } catch {
      setError("No se pudo cancelar la reserva.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs tracking-widest text-sage-500 uppercase">
            {formatTime(slot.start_time)} – {formatTime(slot.end_time)}
          </p>
          {isAdmin && !isOpen && (
            <p className="mt-1 text-sm text-sage-700">Reservada por {bookedByLabel ?? "—"}</p>
          )}
          {isOwnBooking && <p className="mt-1 text-sm font-medium text-sage-800">Tu reserva</p>}
        </div>

        {isOpen && !expanded && (
          <button
            onClick={() => setExpanded(true)}
            className="rounded-full bg-sage-700 px-5 py-2 text-sm font-medium text-mist-50 hover:bg-sage-800"
          >
            Reservar
          </button>
        )}

        {(isOwnBooking || (isAdmin && !isOpen)) && (
          <button
            onClick={handleCancel}
            disabled={pending}
            className="rounded-full border border-red-200 px-5 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-60"
          >
            {isAdmin && !isOwnBooking ? "Liberar franja" : "Cancelar"}
          </button>
        )}

        {isAdmin && isOpen && (
          <span className="text-xs text-sage-500">Disponible</span>
        )}
      </div>

      {expanded && isOpen && (
        <div className="mt-4 flex flex-col gap-3 border-t border-sage-200/60 pt-4">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Notas para la sesión (opcional)"
            rows={2}
            className="rounded-xl border border-sage-200 bg-white/60 px-4 py-3 text-sage-900 outline-none focus:border-sage-500"
          />
          <div className="flex gap-3">
            <button
              onClick={handleReserve}
              disabled={pending}
              className="rounded-full bg-sage-700 px-6 py-3 text-sm font-medium text-mist-50 hover:bg-sage-800 disabled:opacity-60"
            >
              {pending ? "Reservando…" : "Confirmar reserva"}
            </button>
            <button
              onClick={() => setExpanded(false)}
              className="rounded-full border border-sage-300 px-6 py-3 text-sm text-sage-700"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
}
