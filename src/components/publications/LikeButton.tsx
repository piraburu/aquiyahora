"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth/AuthProvider";
import { createClient } from "@/lib/supabase/client";
import { getLikeCount, isDemoMode, isLiked, toggleLike as toggleDemoLike } from "@/lib/demo/store";

export function LikeButton({ publicationId }: { publicationId: string }) {
  const { session, signInWithGoogle } = useAuth();
  const [count, setCount] = useState<number | null>(null);
  const [liked, setLiked] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    if (isDemoMode()) {
      setCount(getLikeCount(publicationId));
      setLiked(isLiked(publicationId));
      return;
    }

    async function load() {
      try {
        const supabase = createClient();
        const { count: total, error: countError } = await supabase
          .from("publication_likes")
          .select("*", { count: "exact", head: true })
          .eq("publication_id", publicationId);

        if (cancelled) return;
        if (countError) {
          setError("No se pudo cargar el número de me gusta.");
          return;
        }
        setCount(total ?? 0);

        if (session) {
          const { data } = await supabase
            .from("publication_likes")
            .select("publication_id")
            .eq("publication_id", publicationId)
            .eq("user_id", session.user.id)
            .maybeSingle();
          if (!cancelled) setLiked(Boolean(data));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "No se pudo conectar con el servidor.");
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [publicationId, session]);

  async function toggleLike() {
    if (isDemoMode()) {
      const result = toggleDemoLike(publicationId);
      setLiked(result.liked);
      setCount(result.count);
      return;
    }
    if (!session) {
      await signInWithGoogle();
      return;
    }
    setPending(true);
    setError(null);
    const supabase = createClient();
    try {
      if (liked) {
        const { error: delError } = await supabase
          .from("publication_likes")
          .delete()
          .eq("publication_id", publicationId)
          .eq("user_id", session.user.id);
        if (delError) throw delError;
        setLiked(false);
        setCount((c) => (c ?? 1) - 1);
      } else {
        const { error: insError } = await supabase
          .from("publication_likes")
          .insert({ publication_id: publicationId, user_id: session.user.id });
        if (insError) throw insError;
        setLiked(true);
        setCount((c) => (c ?? 0) + 1);
      }
    } catch {
      setError("No se pudo registrar tu me gusta. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={toggleLike}
        disabled={pending}
        aria-pressed={liked}
        className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
          liked
            ? "border-sage-700 bg-sage-700 text-mist-50"
            : "border-sage-300 text-sage-700 hover:bg-sage-50"
        }`}
      >
        <span aria-hidden>{liked ? "♥" : "♡"}</span>
        <span>{count === null ? "…" : count}</span>
      </motion.button>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
