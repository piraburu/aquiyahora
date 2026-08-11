"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { createClient } from "@/lib/supabase/client";
import type { PublicationRow } from "@/lib/supabase/types";
import { createPublication, isDemoMode, updatePublication } from "@/lib/demo/store";

export function PublicationForm({
  publication,
  onSaved,
  onCancel,
}: {
  publication?: PublicationRow;
  onSaved: (row: PublicationRow) => void;
  onCancel?: () => void;
}) {
  const { session } = useAuth();
  const [title, setTitle] = useState(publication?.title ?? "");
  const [body, setBody] = useState(publication?.body ?? "");
  const [videoUrl, setVideoUrl] = useState(publication?.video_url ?? "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!session && !isDemoMode()) return;
    setPending(true);
    setError(null);

    if (isDemoMode()) {
      try {
        const row = publication
          ? updatePublication(publication.id, { title, body, video_url: videoUrl || null })
          : createPublication({ title, body, video_url: videoUrl || null });
        onSaved(row);
        if (!publication) {
          setTitle("");
          setBody("");
          setVideoUrl("");
        }
      } finally {
        setPending(false);
      }
      return;
    }

    const supabase = createClient();

    try {
      if (publication) {
        const { data, error: updateError } = await supabase
          .from("publications")
          .update({ title, body, video_url: videoUrl || null })
          .eq("id", publication.id)
          .select()
          .single();
        if (updateError) throw updateError;
        onSaved(data);
      } else {
        const { data, error: insertError } = await supabase
          .from("publications")
          .insert({ title, body, video_url: videoUrl || null, author_id: session!.user.id })
          .select()
          .single();
        if (insertError) throw insertError;
        onSaved(data);
        setTitle("");
        setBody("");
        setVideoUrl("");
      }
    } catch {
      setError("No se pudo guardar la publicación. Inténtalo de nuevo.");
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
        placeholder="Título"
        className="rounded-xl border border-sage-200 bg-white/60 px-4 py-3 text-sage-900 outline-none focus:border-sage-500"
      />
      <textarea
        required
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Contenido"
        rows={5}
        className="rounded-xl border border-sage-200 bg-white/60 px-4 py-3 text-sage-900 outline-none focus:border-sage-500"
      />
      <input
        value={videoUrl}
        onChange={(e) => setVideoUrl(e.target.value)}
        placeholder="URL de vídeo (YouTube o Vimeo, opcional)"
        className="rounded-xl border border-sage-200 bg-white/60 px-4 py-3 text-sage-900 outline-none focus:border-sage-500"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-sage-700 px-6 py-3 text-sm font-medium text-mist-50 transition-transform hover:scale-[1.02] hover:bg-sage-800 disabled:opacity-60"
        >
          {pending ? "Guardando…" : publication ? "Guardar cambios" : "Publicar"}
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
