"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

export type Profile = {
  id: string;
  email: string | null;
  display_name: string | null;
  role: "user" | "admin";
};

type AuthState = {
  status: "loading" | "ready";
  session: Session | null;
  profile: Profile | null;
  isAdmin: boolean;
  error: string | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
};

// `status` lives in React context state rather than a fire-once window event:
// any component that mounts after the initial resolution still reads the
// current value on mount instead of missing a broadcast that already fired.
const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<"loading" | "ready">("loading");
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let supabase: ReturnType<typeof createClient>;

    try {
      supabase = createClient();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo conectar con el servidor.");
      setStatus("ready");
      return;
    }

    async function loadProfile(nextSession: Session | null) {
      if (!nextSession) {
        if (!cancelled) setProfile(null);
        return;
      }
      const { data, error: profileError } = await supabase
        .from("profiles")
        .select("id, email, display_name, role")
        .eq("id", nextSession.user.id)
        .maybeSingle();

      if (cancelled) return;

      if (profileError) {
        setError("No se pudo cargar tu perfil. Inténtalo de nuevo más tarde.");
        setProfile(null);
        return;
      }
      setProfile(data as Profile | null);
    }

    supabase.auth
      .getSession()
      .then(async ({ data, error: sessionError }) => {
        if (cancelled) return;
        if (sessionError) {
          setError("No se pudo comprobar tu sesión. Inténtalo de nuevo más tarde.");
        }
        setSession(data.session ?? null);
        await loadProfile(data.session ?? null);
        if (!cancelled) setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) {
          setError("No se pudo conectar con el servidor de autenticación.");
          setStatus("ready");
        }
      });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      if (cancelled) return;
      setSession(nextSession);
      await loadProfile(nextSession);
      setStatus("ready");
    });

    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo<AuthState>(() => {
    async function signInWithGoogle() {
      try {
        const supabase = createClient();
        const { error: signInError } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: { redirectTo: `${window.location.origin}/auth/callback` },
        });
        if (signInError) {
          setError("No se pudo iniciar sesión con Google. Inténtalo de nuevo.");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "No se pudo conectar con el servidor.");
      }
    }

    async function signOut() {
      try {
        const supabase = createClient();
        await supabase.auth.signOut();
      } catch (err) {
        setError(err instanceof Error ? err.message : "No se pudo cerrar sesión.");
      }
    }

    return {
      status,
      session,
      profile,
      isAdmin: profile?.role === "admin",
      error,
      signInWithGoogle,
      signOut,
    };
  }, [status, session, profile, error]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  }
  return ctx;
}
