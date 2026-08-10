import Link from "next/link";
import { LogoIcon } from "@/components/ui/LogoIcon";

export function Footer() {
  return (
    <footer className="border-t border-sage-200/60 bg-mist-100">
      <div className="mx-auto max-w-6xl px-6 py-12 text-sm text-sage-600">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2 font-display text-lg text-sage-900">
            <LogoIcon className="h-6 w-6 bg-sage-900" />
            Aquí y Ahora
          </p>
          <p>Mindfulness y meditación · Jerez de la Frontera y online</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-sage-500">
            © {new Date().getFullYear()} Aquí y Ahora — Cristina Villena Moraga. Todos los derechos reservados.
          </p>
          <Link href="/politica-privacidad" className="text-xs text-sage-500 underline underline-offset-4 hover:text-sage-800">
            Política de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
