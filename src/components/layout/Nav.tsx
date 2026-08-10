"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/lib/auth/AuthProvider";
import { LogoIcon } from "@/components/ui/LogoIcon";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/publicaciones", label: "Publicaciones" },
  { href: "/calendario", label: "Calendario" },
  { href: "/citas", label: "Citas" },
  { href: "/contacto", label: "Contacto" },
];

// The single fixed/sticky element on the page. If a notice banner is ever
// added, it must be coordinated with this header's offset rather than
// independently pinned — two competing sticky elements fight on scroll.
export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { status, session, profile, isAdmin, signInWithGoogle, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-sage-200/60 bg-mist-50/70 backdrop-blur-lg">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 font-display text-xl text-sage-900">
          <LogoIcon className="h-8 w-8 bg-sage-900" />
          Aquí y Ahora
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-sm tracking-wide transition-colors hover:text-sage-900 ${
                pathname === link.href ? "text-sage-900" : "text-sage-600"
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 h-px w-full bg-accent-500"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {status === "loading" ? (
            <div className="h-9 w-28 animate-pulse rounded-full bg-sage-100" />
          ) : session ? (
            <>
              {isAdmin && (
                <span className="rounded-full bg-sage-800 px-3 py-1 text-xs font-medium text-mist-50">
                  Admin
                </span>
              )}
              <span className="text-sm text-sage-700">
                {profile?.display_name ?? session.user.email}
              </span>
              <button
                onClick={() => signOut()}
                className="rounded-full border border-sage-300 px-4 py-2 text-sm text-sage-700 transition-colors hover:bg-sage-50"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <button
              onClick={() => signInWithGoogle()}
              className="rounded-full bg-accent-600 px-5 py-2 text-sm font-medium text-mist-50 transition-colors hover:bg-accent-700"
            >
              Iniciar sesión
            </button>
          )}
        </div>

        <button
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            <span className={`h-px w-6 bg-sage-800 transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-sage-800 transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-sage-800 transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-sage-200/60 md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-sage-700 hover:bg-sage-50"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-sage-100 pt-3">
                {status !== "loading" &&
                  (session ? (
                    <button
                      onClick={() => signOut()}
                      className="w-full rounded-full border border-sage-300 px-4 py-3 text-sm text-sage-700"
                    >
                      Cerrar sesión
                    </button>
                  ) : (
                    <button
                      onClick={() => signInWithGoogle()}
                      className="w-full rounded-full bg-accent-600 px-4 py-3 text-sm font-medium text-mist-50"
                    >
                      Iniciar sesión
                    </button>
                  ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
