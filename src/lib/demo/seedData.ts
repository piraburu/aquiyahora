import type { EventRow, PublicationRow } from "@/lib/supabase/types";

export const DEMO_AUTHOR_ID = "demo-admin";

function daysFromNow(days: number, hour = 10): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

export const SEED_PUBLICATIONS: PublicationRow[] = [
  {
    id: "seed-pub-1",
    title: "Cinco minutos de respiración consciente para empezar el día",
    body: "Antes de mirar el teléfono, antes del café, antes de cualquier lista de tareas: siéntate un momento y sigue tu respiración. No hace falta cambiar nada, solo notar el aire entrando y saliendo. Cinco minutos bastan para bajar el ritmo con el que empiezas el día y elegir, aunque sea un poco más, cómo quieres habitarlo.\n\nSi la mente se va —y se irá—, no es un fallo. Es lo que hacen las mentes. Simplemente vuelve a la respiración, con la misma amabilidad con la que guiarías a un niño de vuelta al camino.",
    video_url: null,
    author_id: DEMO_AUTHOR_ID,
    created_at: daysFromNow(-6),
  },
  {
    id: "seed-pub-2",
    title: "Por qué la meditación no es dejar la mente en blanco",
    body: "Es una de las dudas que más escucho: \"no consigo dejar la mente en blanco, seguro que lo hago mal\". La buena noticia es que ese no es el objetivo. Meditar no es detener los pensamientos, es cambiar la relación que tenemos con ellos: observarlos llegar, dejarlos pasar, sin subirnos a cada uno.\n\nCon la práctica, ese espacio entre el pensamiento y la reacción se hace un poco más amplio. Ahí es donde vive la calma que buscamos, no en un silencio mental que casi nadie consigue mantener.",
    video_url: null,
    author_id: DEMO_AUTHOR_ID,
    created_at: daysFromNow(-13),
  },
  {
    id: "seed-pub-3",
    title: "Body scan: el mapa hacia la calma",
    body: "El escaneo corporal es una de las prácticas más sencillas y más subestimadas del mindfulness. Consiste en recorrer el cuerpo con la atención, de los pies a la cabeza, notando sensaciones sin intentar cambiarlas: tensión, calor, hormigueo, o simplemente ausencia de sensación.\n\nMuchas personas se sorprenden de la cantidad de tensión que llevan acumulada sin darse cuenta. Practicarlo antes de dormir ayuda a soltar el día; practicarlo por la mañana ayuda a empezarlo desde un lugar más consciente.",
    video_url: "https://www.youtube.com/watch?v=inpok4MKVLM",
    author_id: DEMO_AUTHOR_ID,
    created_at: daysFromNow(-20),
  },
  {
    id: "seed-pub-4",
    title: "Mindfulness en la vida diaria: más allá del cojín de meditación",
    body: "La práctica formal —sentarse, respirar, meditar— es solo una parte. El verdadero cambio se nota cuando llevamos esa atención a fregar los platos, caminar hasta el trabajo o escuchar a alguien sin estar ya pensando en la respuesta.\n\nNo hace falta tiempo extra en el día para practicar mindfulness informal. Solo hace falta elegir un momento cotidiano y prestarle toda tu atención, aunque sea durante treinta segundos.",
    video_url: null,
    author_id: DEMO_AUTHOR_ID,
    created_at: daysFromNow(-27),
  },
];

export const SEED_EVENTS: EventRow[] = [
  {
    id: "seed-event-1",
    title: "Taller de respiración consciente",
    description: "Un taller práctico de dos horas centrado en técnicas de respiración para regular el estrés y la ansiedad. Apto para todos los niveles, sin experiencia previa.",
    start_time: daysFromNow(5, 18),
    end_time: daysFromNow(5, 20),
    created_by: DEMO_AUTHOR_ID,
    created_at: daysFromNow(-10),
  },
  {
    id: "seed-event-2",
    title: "Círculo de meditación mensual",
    description: "Encuentro grupal de meditación guiada seguido de un espacio de conversación abierta. Se celebra el primer jueves de cada mes.",
    start_time: daysFromNow(9, 19),
    end_time: daysFromNow(9, 20.5),
    created_by: DEMO_AUTHOR_ID,
    created_at: daysFromNow(-15),
  },
  {
    id: "seed-event-3",
    title: "Retiro de fin de semana: silencio y naturaleza",
    description: "Dos días de práctica intensiva en un entorno natural cerca de Jerez: meditación, paseos conscientes y silencio compartido. Plazas limitadas.",
    start_time: daysFromNow(23, 10),
    end_time: daysFromNow(24, 17),
    created_by: DEMO_AUTHOR_ID,
    created_at: daysFromNow(-18),
  },
  {
    id: "seed-event-4",
    title: "Sesión introductoria a MBSR",
    description: "Una primera toma de contacto con el programa de reducción de estrés basado en mindfulness (MBSR), pensada para quienes se plantean empezar el curso completo.",
    start_time: daysFromNow(14, 18),
    end_time: daysFromNow(14, 19.5),
    created_by: DEMO_AUTHOR_ID,
    created_at: daysFromNow(-4),
  },
];
