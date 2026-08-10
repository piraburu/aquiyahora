import { Reveal } from "@/components/ui/Reveal";

const SESSIONS = [
  {
    title: "Respiración consciente",
    duration: "20 min",
    description: "Una práctica breve para anclar la mente al presente a través de la respiración.",
  },
  {
    title: "Meditación guiada",
    duration: "35 min",
    description: "Un recorrido guiado por el cuerpo y la mente para soltar tensión acumulada.",
  },
  {
    title: "Mindfulness para dormir",
    duration: "25 min",
    description: "Una sesión suave pensada para cerrar el día y preparar un descanso profundo.",
  },
];

export function GuidedSessions() {
  return (
    <section id="sesiones" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-sage-600 uppercase">Sesiones guiadas</p>
        <h2 className="mt-4 max-w-2xl text-display-sm font-display text-sage-900">
          Prácticas para cada momento del día
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {SESSIONS.map((session, i) => (
          <Reveal key={session.title} delay={i * 0.1}>
            <div className="glass h-full rounded-3xl p-8">
              <p className="text-xs tracking-widest text-sage-500 uppercase">{session.duration}</p>
              <h3 className="mt-3 font-display text-2xl text-sage-900">{session.title}</h3>
              <p className="mt-4 text-sage-700">{session.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
