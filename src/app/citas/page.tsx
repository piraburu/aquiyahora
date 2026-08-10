"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { createClient } from "@/lib/supabase/client";
import { groupByDay } from "@/lib/date";
import type { AppointmentSlotRow } from "@/lib/supabase/types";
import { SlotCard } from "@/components/booking/SlotCard";
import { SlotCreateForm } from "@/components/booking/SlotCreateForm";
import { Reveal } from "@/components/ui/Reveal";

export default function CitasPage() {
  const { status, session, isAdmin, signInWithGoogle } = useAuth();
  const [slots, setSlots] = useState<AppointmentSlotRow[] | null>(null);
  const [profileLabels, setProfileLabels] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const load = useCallback(async () => {
    try {
      const supabase = createClient();
      const { data, error: fetchError } = await supabase
        .from("appointment_slots")
        .select("*")
        .order("start_time", { ascending: true });

      if (fetchError) {
        setError("No se pudieron cargar las citas disponibles. Inténtalo de nuevo más tarde.");
        return;
      }
      setSlots(data ?? []);

      const bookedIds = Array.from(
        new Set((data ?? []).map((s) => s.booked_by).filter((id): id is string => Boolean(id)))
      );
      if (bookedIds.length > 0) {
        const { data: profiles } = await supabase
          .from("profiles")
          .select("id, display_name, email")
          .in("id", bookedIds);
        const labels: Record<string, string> = {};
        profiles?.forEach((p) => {
          labels[p.id] = p.display_name ?? p.email ?? p.id;
        });
        setProfileLabels(labels);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo conectar con el servidor.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleReserve(slotId: string, notes: string) {
    if (!session) {
      await signInWithGoogle();
      return;
    }
    setNotice(null);
    const supabase = createClient();
    const { data, error: rpcError } = await supabase.rpc("claim_slot", {
      slot_id: slotId,
      p_notes: notes || null,
    });

    if (rpcError) {
      throw new Error("No se pudo completar la reserva. Inténtalo de nuevo.");
    }
    if (!data) {
      await load();
      throw new Error("Ya no está disponible, elige otra franja.");
    }
    setNotice("Reserva confirmada. ¡Nos vemos pronto!");
    await load();
  }

  async function handleCancel(slotId: string) {
    setNotice(null);
    const supabase = createClient();
    const { error: rpcError } = await supabase.rpc("release_slot", { slot_id: slotId });
    if (rpcError) {
      setError("No se pudo cancelar la reserva.");
      return;
    }
    await load();
  }

  const days = slots ? groupByDay(slots, (s) => s.start_time) : [];

  return (
    <div className="mx-auto max-w-4xl px-6 py-24">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-sage-600 uppercase">Citas</p>
        <h1 className="mt-4 text-display-sm font-display text-sage-900 md:text-display-md">
          Reserva tu sesión individual
        </h1>
        <p className="mt-6 max-w-xl text-sage-700">
          Elige una franja disponible. Solo tú y la administradora podréis ver los
          detalles de tu reserva.
        </p>
      </Reveal>

      {status === "ready" && isAdmin && (
        <div className="mt-10">
          {showCreate ? (
            <SlotCreateForm
              onCreated={() => {
                setShowCreate(false);
                load();
              }}
            />
          ) : (
            <button
              onClick={() => setShowCreate(true)}
              className="rounded-full border border-sage-300 px-6 py-3 text-sm font-medium text-sage-700 hover:bg-sage-50"
            >
              + Abrir nueva franja
            </button>
          )}
        </div>
      )}

      {notice && <p className="mt-8 text-sm text-sage-800">{notice}</p>}
      {error && <p className="mt-8 text-sm text-red-600">{error}</p>}

      <div className="mt-14 space-y-12">
        {slots === null && !error ? (
          <p className="text-sage-500">Cargando franjas…</p>
        ) : days.length === 0 ? (
          <p className="text-sage-500">No hay franjas disponibles por ahora.</p>
        ) : (
          days.map((day, i) => (
            <Reveal key={day.key} delay={i * 0.05}>
              <h2 className="font-display text-xl text-sage-900">{day.label}</h2>
              <div className="mt-4 space-y-3">
                {day.items.map((slot) => (
                  <SlotCard
                    key={slot.id}
                    slot={slot}
                    isOwnBooking={Boolean(session) && slot.booked_by === session?.user.id}
                    isAdmin={isAdmin}
                    bookedByLabel={slot.booked_by ? profileLabels[slot.booked_by] : undefined}
                    onReserve={handleReserve}
                    onCancel={handleCancel}
                  />
                ))}
              </div>
            </Reveal>
          ))
        )}
      </div>
    </div>
  );
}
