import { Reveal } from "@/components/ui/Reveal";

export default function SobreMiPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-24">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-sage-600 uppercase">Sobre mí</p>
        <h1 className="mt-4 text-display-sm font-display text-sage-900 md:text-display-md">
          Cristina Villena Moraga
        </h1>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-12 space-y-6 text-lg leading-relaxed text-sage-700">
          <p>
            Llevo más de doce años acompañando a personas en su práctica de mindfulness
            y meditación. Todo empezó como una búsqueda personal de calma en medio del
            ritmo acelerado de la vida diaria, y se convirtió en mi vocación.
          </p>
          <p>
            Creo en una práctica cercana, sin dogmas ni fórmulas rígidas: cada persona
            llega con su propio ritmo y sus propias necesidades. Mi trabajo es ofrecer
            un espacio seguro donde puedas escucharte de verdad.
          </p>
          <p>
            Formada en mindfulness (MBSR), meditación tradicional y técnicas de
            respiración consciente, combino distintas tradiciones para adaptarme a cada
            proceso individual o grupal.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
