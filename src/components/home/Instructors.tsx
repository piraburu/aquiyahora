import { Reveal } from "@/components/ui/Reveal";

export function Instructors() {
  return (
    <section id="instructores" className="bg-sage-50/60 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-sm tracking-[0.3em] text-sage-600 uppercase">Instructora</p>
          <h2 className="mt-4 max-w-2xl text-display-sm font-display text-sage-900">
            Acompañamiento cercano y experimentado
          </h2>
        </Reveal>

        <div className="mt-16 max-w-xl">
          <Reveal delay={0.1}>
            <div className="glass flex h-full flex-col gap-4 rounded-3xl p-8">
              <div className="h-14 w-14 rounded-full bg-sage-300" aria-hidden />
              <div>
                <h3 className="font-display text-xl text-sage-900">Cristina Villena Moraga</h3>
                <p className="text-sm text-sage-600">Fundadora · Instructora de mindfulness y meditación</p>
              </div>
              <p className="text-sage-700">
                Más de una década acompañando prácticas de mindfulness y meditación en
                Jerez de la Frontera y online.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
