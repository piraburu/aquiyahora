import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export function BookingTeaser() {
  return (
    <section id="citas" className="mx-auto max-w-6xl px-6 pb-28">
      <Reveal>
        <div className="glass overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16">
          <p className="text-sm tracking-[0.3em] text-sage-600 uppercase">Citas 1:1</p>
          <h2 className="mx-auto mt-4 max-w-xl text-display-sm font-display text-sage-900">
            Reserva tu sesión individual
          </h2>
          <p className="mx-auto mt-6 max-w-md text-sage-700">
            Elige una franja disponible y reserva tu espacio en unos segundos.
          </p>
          <Link
            href="/citas"
            className="mt-8 inline-block rounded-full bg-sage-700 px-8 py-4 text-sm font-medium text-mist-50 transition-transform hover:scale-[1.03] hover:bg-sage-800"
          >
            Ver franjas disponibles
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
