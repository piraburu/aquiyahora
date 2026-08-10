import { Reveal } from "@/components/ui/Reveal";

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-sage-600 uppercase">Contacto</p>
        <h1 className="mt-4 text-display-sm font-display text-sage-900 md:text-display-md">
          Hablemos
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-sage-700">
          ¿Tienes alguna pregunta sobre las sesiones, los talleres o las citas
          individuales? Escríbeme y te responderé lo antes posible.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="glass mt-12 inline-flex flex-col gap-6 rounded-3xl px-10 py-10 text-left">
          <div>
            <p className="text-xs tracking-widest text-sage-500 uppercase">Email</p>
            <a
              href="mailto:hola@aquiyahora.es"
              className="mt-1 block font-display text-2xl text-sage-900 hover:text-sage-700"
            >
              hola@aquiyahora.es
            </a>
          </div>
          <div>
            <p className="text-xs tracking-widest text-sage-500 uppercase">Ubicación</p>
            <p className="mt-1 text-sage-800">Jerez de la Frontera, España · sesiones presenciales y online</p>
          </div>
          <a
            href="mailto:hola@aquiyahora.es"
            className="mt-2 self-start rounded-full bg-sage-700 px-8 py-3 text-sm font-medium text-mist-50 transition-transform hover:scale-[1.03] hover:bg-sage-800"
          >
            Enviar un email
          </a>
        </div>
      </Reveal>
    </div>
  );
}
