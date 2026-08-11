"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { createClient } from "@/lib/supabase/client";
import { formatTime, groupByDay } from "@/lib/date";
import type { EventRow } from "@/lib/supabase/types";
import { EventForm } from "@/components/calendar/EventForm";
import { CalendarWidget } from "@/components/calendar/CalendarWidget";
import { Reveal } from "@/components/ui/Reveal";
import { DemoModeNotice } from "@/components/ui/DemoModeNotice";
import { deleteEvent, getEvents, isDemoMode } from "@/lib/demo/store";

export default function CalendarioPage() {
  const { status, isAdmin } = useAuth();
  const [events, setEvents] = useState<EventRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventRow | null>(null);
  const demo = isDemoMode();

  const load = useCallback(async () => {
    if (isDemoMode()) {
      setEvents(getEvents());
      return;
    }
    try {
      const supabase = createClient();
      const { data, error: fetchError } = await supabase
        .from("events")
        .select("*")
        .order("start_time", { ascending: true });

      if (fetchError) {
        setError("No se pudo cargar el calendario. Inténtalo de nuevo más tarde.");
        return;
      }
      setEvents(data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo conectar con el servidor.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar este evento?")) return;
    if (isDemoMode()) {
      deleteEvent(id);
      setEvents((prev) => prev?.filter((e) => e.id !== id) ?? null);
      return;
    }
    const supabase = createClient();
    const { error: deleteError } = await supabase.from("events").delete().eq("id", id);
    if (deleteError) {
      setError("No se pudo eliminar el evento.");
      return;
    }
    setEvents((prev) => prev?.filter((e) => e.id !== id) ?? null);
  }

  const days = events ? groupByDay(events, (e) => e.start_time) : [];

  return (
    <div className="mx-auto max-w-4xl px-6 py-24">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-sage-600 uppercase">Calendario</p>
        <h1 className="mt-4 text-display-sm font-display text-sage-900 md:text-display-md">
          Próximos encuentros
        </h1>
        {demo && <DemoModeNotice />}
      </Reveal>

      {events && events.length > 0 && (
        <Reveal delay={0.05} className="mt-10">
          <CalendarWidget events={events} />
        </Reveal>
      )}

      {status === "ready" && (isAdmin || demo) && (
        <div className="mt-10">
          {showForm ? (
            <EventForm
              onSaved={(row) => {
                setEvents((prev) =>
                  [...(prev ?? []), row].sort(
                    (a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime()
                  )
                );
                setShowForm(false);
              }}
              onCancel={() => setShowForm(false)}
            />
          ) : (
            <button
              onClick={() => setShowForm(true)}
              className="rounded-full border border-sage-300 px-6 py-3 text-sm font-medium text-sage-700 hover:bg-sage-50"
            >
              + Nuevo evento
            </button>
          )}
        </div>
      )}

      {error && <p className="mt-8 text-sm text-red-600">{error}</p>}

      <div className="mt-14 space-y-12">
        {events === null && !error ? (
          <p className="text-sage-600">Cargando calendario…</p>
        ) : days.length === 0 ? (
          <p className="text-sage-600">No hay eventos programados por ahora.</p>
        ) : (
          days.map((day, i) => (
            <Reveal key={day.key} delay={i * 0.05}>
              <h2 className="font-display text-xl text-sage-900">{day.label}</h2>
              <div className="mt-4 space-y-3">
                {day.items.map((event) =>
                  editingEvent?.id === event.id ? (
                    <EventForm
                      key={event.id}
                      event={event}
                      onSaved={(row) => {
                        setEvents((prev) => prev?.map((e) => (e.id === row.id ? row : e)) ?? null);
                        setEditingEvent(null);
                      }}
                      onCancel={() => setEditingEvent(null)}
                    />
                  ) : (
                    <div key={event.id} className="glass flex items-start justify-between gap-4 rounded-2xl p-6">
                      <div>
                        <p className="text-xs tracking-widest text-sage-600 uppercase">
                          {formatTime(event.start_time)} – {formatTime(event.end_time)}
                        </p>
                        <h3 className="mt-1 font-display text-lg text-sage-900">{event.title}</h3>
                        {event.description && (
                          <p className="mt-2 text-sage-700">{event.description}</p>
                        )}
                      </div>
                      {status === "ready" && (isAdmin || demo) && (
                        <div className="flex shrink-0 gap-2">
                          <button
                            onClick={() => setEditingEvent(event)}
                            className="rounded-full border border-sage-300 px-4 py-2 text-xs text-sage-700 hover:bg-sage-50"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleDelete(event.id)}
                            className="rounded-full border border-red-200 px-4 py-2 text-xs text-red-600 hover:bg-red-50"
                          >
                            Eliminar
                          </button>
                        </div>
                      )}
                    </div>
                  )
                )}
              </div>
            </Reveal>
          ))
        )}
      </div>
    </div>
  );
}
