export function Footer() {
  return (
    <footer className="border-t border-sage-200/60 bg-mist-100">
      <div className="mx-auto max-w-6xl px-6 py-12 text-sm text-sage-600">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="font-display text-lg text-sage-900">Aquí y Ahora</p>
          <p>Mindfulness y meditación · Jerez de la Frontera y online</p>
        </div>
        <p className="mt-8 text-xs text-sage-500">
          © {new Date().getFullYear()} Aquí y Ahora — Cristina Villena Moraga. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
