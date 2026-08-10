"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { createClient } from "@/lib/supabase/client";

export function SubscribeControl() {
  const { status, session, signInWithGoogle } = useAuth();
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubscribe() {
    if (!session) {
      await signInWithGoogle();
      return;
    }
    setState("loading");
    setMessage(null);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("subscribers")
        .upsert({ user_id: session.user.id }, { onConflict: "user_id" });
      if (error) throw error;
      setState("done");
    } catch {
      setState("error");
      setMessage("No se pudo completar la suscripción. Inténtalo de nuevo en unos minutos.");
    }
  }

  if (state === "done") {
    return (
      <p className="text-sm font-medium text-sage-800">
        Gracias por suscribirte — te avisaremos de las novedades.
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handleSubscribe}
        disabled={status === "loading" || state === "loading"}
        className="rounded-full bg-accent-600 px-6 py-3 text-sm font-medium text-mist-50 transition-transform hover:scale-[1.03] hover:bg-accent-700 disabled:opacity-60"
      >
        {state === "loading" ? "Suscribiendo…" : "Suscribirme a novedades"}
      </button>
      {message && <p className="text-sm text-red-600">{message}</p>}
    </div>
  );
}
