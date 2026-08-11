"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthProvider";
import { createClient } from "@/lib/supabase/client";
import { formatDateTime } from "@/lib/date";
import type { PublicationRow } from "@/lib/supabase/types";
import { PublicationForm } from "@/components/publications/PublicationForm";
import { Reveal } from "@/components/ui/Reveal";
import { DemoModeNotice } from "@/components/ui/DemoModeNotice";
import { getPublications, isDemoMode } from "@/lib/demo/store";

export default function PublicacionesPage() {
  const { status, isAdmin } = useAuth();
  const [publications, setPublications] = useState<PublicationRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const demo = isDemoMode();

  const load = useCallback(async () => {
    if (isDemoMode()) {
      setPublications(getPublications());
      return;
    }
    try {
      const supabase = createClient();
      const { data, error: fetchError } = await supabase
        .from("publications")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) {
        setError("No se pudieron cargar las publicaciones. Inténtalo de nuevo más tarde.");
        return;
      }
      setPublications(data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo conectar con el servidor.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-sage-600 uppercase">Publicaciones</p>
        <h1 className="mt-4 text-display-sm font-display text-sage-900 md:text-display-md">
          Reflexiones y prácticas
        </h1>
        {demo && <DemoModeNotice />}
      </Reveal>

      {status === "ready" && (isAdmin || demo) && (
        <div className="mt-10">
          {showForm ? (
            <PublicationForm
              onSaved={(row) => {
                setPublications((prev) => (prev ? [row, ...prev] : [row]));
                setShowForm(false);
              }}
              onCancel={() => setShowForm(false)}
            />
          ) : (
            <button
              onClick={() => setShowForm(true)}
              className="rounded-full border border-sage-300 px-6 py-3 text-sm font-medium text-sage-700 hover:bg-sage-50"
            >
              + Nueva publicación
            </button>
          )}
        </div>
      )}

      {error && <p className="mt-8 text-sm text-red-600">{error}</p>}

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {publications === null && !error ? (
          <p className="text-sage-500">Cargando publicaciones…</p>
        ) : publications?.length === 0 ? (
          <p className="text-sage-500">Todavía no hay publicaciones.</p>
        ) : (
          publications?.map((pub, i) => (
            <Reveal key={pub.id} delay={i * 0.05}>
              <Link
                href={`/publicaciones/${pub.id}`}
                className="glass block h-full rounded-3xl p-8 transition-transform hover:scale-[1.01]"
              >
                <p className="text-xs tracking-widest text-sage-500 uppercase">
                  {formatDateTime(pub.created_at)}
                </p>
                <h2 className="mt-3 font-display text-2xl text-sage-900">{pub.title}</h2>
                <p className="mt-4 line-clamp-3 text-sage-700">{pub.body}</p>
              </Link>
            </Reveal>
          ))
        )}
      </div>
    </div>
  );
}
