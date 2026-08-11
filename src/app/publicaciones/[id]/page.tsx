"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthProvider";
import { createClient } from "@/lib/supabase/client";
import { formatDateTime } from "@/lib/date";
import type { PublicationRow } from "@/lib/supabase/types";
import { VideoEmbed } from "@/components/publications/VideoEmbed";
import { LikeButton } from "@/components/publications/LikeButton";
import { PublicationForm } from "@/components/publications/PublicationForm";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { Reveal } from "@/components/ui/Reveal";
import { DemoModeNotice } from "@/components/ui/DemoModeNotice";
import { deletePublication, getPublication, isDemoMode } from "@/lib/demo/store";

export default function PublicacionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { status, isAdmin } = useAuth();
  const [publication, setPublication] = useState<PublicationRow | null | undefined>(undefined);
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    if (isDemoMode()) {
      setPublication(getPublication(id));
      return;
    }

    try {
      const supabase = createClient();
      supabase
        .from("publications")
        .select("*")
        .eq("id", id)
        .maybeSingle()
        .then(({ data, error: fetchError }) => {
          if (cancelled) return;
          if (fetchError) {
            setError("No se pudo cargar la publicación.");
            return;
          }
          setPublication(data);
        });
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo conectar con el servidor.");
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleDelete() {
    if (!publication || !confirm("¿Eliminar esta publicación?")) return;
    setDeleting(true);
    if (isDemoMode()) {
      deletePublication(publication.id);
      router.push("/publicaciones");
      return;
    }
    const supabase = createClient();
    const { error: deleteError } = await supabase
      .from("publications")
      .delete()
      .eq("id", publication.id);
    if (deleteError) {
      setError("No se pudo eliminar la publicación.");
      setDeleting(false);
      return;
    }
    router.push("/publicaciones");
  }

  if (error) {
    return <p className="mx-auto max-w-3xl px-6 py-24 text-red-600">{error}</p>;
  }
  if (publication === undefined) {
    return <p className="mx-auto max-w-3xl px-6 py-24 text-sage-600">Cargando…</p>;
  }
  if (publication === null) {
    return <p className="mx-auto max-w-3xl px-6 py-24 text-sage-600">Publicación no encontrada.</p>;
  }

  if (editing) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24">
        <PublicationForm
          publication={publication}
          onSaved={(row) => {
            setPublication(row);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <Reveal>
        <p className="text-xs tracking-widest text-sage-600 uppercase">
          {formatDateTime(publication.created_at)}
        </p>
        <h1 className="mt-4 text-display-sm font-display text-sage-900 md:text-display-md">
          {publication.title}
        </h1>
        {isDemoMode() && <DemoModeNotice />}
      </Reveal>

      {publication.video_url && (
        <Reveal delay={0.1} className="mt-10">
          <VideoEmbed url={publication.video_url} />
        </Reveal>
      )}

      <Reveal delay={0.15}>
        <p className="mt-10 whitespace-pre-wrap text-lg leading-relaxed text-sage-700">
          {publication.body}
        </p>
      </Reveal>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <LikeButton publicationId={publication.id} />
        <ShareButtons
          title={publication.title}
          url={typeof window !== "undefined" ? window.location.href : ""}
        />
        {status === "ready" && (isAdmin || isDemoMode()) && (
          <div className="flex gap-3">
            <button
              onClick={() => setEditing(true)}
              className="rounded-full border border-sage-300 px-5 py-2 text-sm text-sage-700 hover:bg-sage-50"
            >
              Editar
            </button>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-full border border-red-200 px-5 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              Eliminar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
