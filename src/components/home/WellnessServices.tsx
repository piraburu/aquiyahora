import { Reveal } from "@/components/ui/Reveal";

const SERVICES = [
  { title: "Sesiones individuales", description: "Espacio 1:1 adaptado a tus necesidades." },
  { title: "Talleres grupales", description: "Encuentros presenciales y online en grupo reducido." },
  { title: "Retiros de fin de semana", description: "Inmersión completa en la práctica, fuera de la rutina." },
  { title: "Acompañamiento continuo", description: "Seguimiento personalizado a lo largo del tiempo." },
];

export function WellnessServices() {
  return (
    <section id="servicios" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="text-sm font-semibold tracking-[0.3em] text-accent-600 uppercase">Servicios de bienestar</p>
        <h2 className="mt-4 max-w-2xl text-display-sm font-display font-bold tracking-tight text-sage-900">
          Un camino adaptado a tu ritmo
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-sage-200/60 sm:grid-cols-2">
        {SERVICES.map((service, i) => (
          <Reveal key={service.title} delay={i * 0.06} className="bg-mist-50 p-8">
            <h3 className="font-display text-xl font-bold text-sage-900">{service.title}</h3>
            <p className="mt-3 text-sage-700">{service.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
