import { HeroSection } from "@/components/hero/HeroSection";
import { GuidedSessions } from "@/components/home/GuidedSessions";
import { Instructors } from "@/components/home/Instructors";
import { WellnessServices } from "@/components/home/WellnessServices";
import { BookingTeaser } from "@/components/home/BookingTeaser";
import { SubscribeControl } from "@/components/home/SubscribeControl";
import { Reviews } from "@/components/home/Reviews";
import { BreathingGuide } from "@/components/home/BreathingGuide";
import { Reveal } from "@/components/ui/Reveal";
import { Highlight } from "@/components/ui/Highlight";

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="mx-auto max-w-3xl px-6 py-28 text-center">
        <Reveal>
          <h2 className="text-display-sm font-display font-bold tracking-tight text-sage-900">
            Un espacio para <Highlight>volver a ti</Highlight>
          </h2>
          <p className="mt-6 text-lg text-sage-700">
            Aquí y Ahora acompaña tu práctica de mindfulness y meditación con sesiones
            guiadas, encuentros en grupo y citas individuales, en Jerez de la Frontera y online.
          </p>
          <div className="mt-10">
            <SubscribeControl />
          </div>
        </Reveal>
      </section>

      <GuidedSessions />
      <Instructors />
      <BreathingGuide />
      <Reviews />
      <WellnessServices />
      <BookingTeaser />
    </>
  );
}
