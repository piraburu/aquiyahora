# Aquí y Ahora

Sitio web para la práctica de mindfulness y meditación de Cristina Villena
Moraga, en Jerez de la Frontera y online. Next.js 16 (App Router) + Tailwind
CSS 4 + React Three Fiber + GSAP ScrollTrigger + Framer Motion, con Supabase
(Postgres + Auth + Storage) como backend, pensado para funcionar íntegramente
en capas gratuitas.

## Stack

- **Next.js** (TypeScript, App Router) — frontend + rutas de API.
- **Tailwind CSS 4** — paleta sage/blanco, tipografía oversized, utilidades glassmorphism.
- **React Three Fiber + drei** — la esfera 3D animada del hero.
- **GSAP + ScrollTrigger** — transición de ángulo de la esfera al hacer scroll.
- **Framer Motion** — micro-interacciones y animaciones de entrada.
- **Supabase** — base de datos Postgres, autenticación (Google OAuth) y RLS.
- **Vitest + Testing Library** — tests unitarios y de componentes.

## 1. Requisitos

- Node.js 20+ (instalado automáticamente en este entorno vía winget si no estaba presente).
- Una cuenta gratuita de [Supabase](https://supabase.com).
- Una cuenta de Google Cloud para el cliente OAuth (gratuita).

## 2. Crear el proyecto de Supabase

1. Entra en [supabase.com](https://supabase.com) → **New project** (plan Free).
2. Cuando el proyecto esté listo, ve a **Project Settings → API** y copia:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Ve a **SQL Editor**, pega el contenido de [`supabase/schema.sql`](supabase/schema.sql) y ejecútalo. Esto crea las tablas, las políticas de Row Level Security y las funciones `claim_slot` / `release_slot` que garantizan que una franja de cita solo pueda reservarla una persona a la vez.

## 3. Configurar Google OAuth

Se eligió Google OAuth frente a un flujo "magic link" porque, una vez publicada la pantalla de consentimiento, no requiere mantenimiento y da a las visitantes un inicio de sesión de un clic; el coste es una configuración externa puntual (esto):

1. En [Google Cloud Console](https://console.cloud.google.com/), crea un proyecto (o usa uno existente).
2. **APIs & Services → OAuth consent screen**: configúralo como *External*, rellena los datos básicos y **publícalo** (no lo dejes en modo "Testing" — ese modo limita el inicio de sesión a ~100 emails autorizados manualmente).
3. **APIs & Services → Credentials → Create Credentials → OAuth client ID** (tipo *Web application*).
   - **Authorized redirect URIs**: añade `https://TU-PROYECTO.supabase.co/auth/v1/callback` (lo encuentras en Supabase, **Authentication → Providers → Google**).
4. Copia el *Client ID* y *Client Secret*.
5. En Supabase, **Authentication → Providers → Google**: actívalo y pega el Client ID / Secret.
6. En **Authentication → URL Configuration**, añade `http://localhost:3000/auth/callback` y la URL de producción (`https://tu-dominio/auth/callback`) a las *Redirect URLs*.

## 4. Variables de entorno

```bash
cp .env.local.example .env.local
```

Rellena `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` con los valores del paso 2.

## 4b. Google Analytics (opcional)

Crea una propiedad GA4 en [analytics.google.com](https://analytics.google.com) y copia el
*Measurement ID* (`G-XXXXXXXXXX`) en `NEXT_PUBLIC_GA_MEASUREMENT_ID`. Sin esa variable, el
sitio simplemente no carga ningún script de analítica — no hace falta desactivar nada.

## 4c. Reseñas de Google (opcional)

La sección "Reseñas" de la home muestra reseñas reales del perfil de Google Business de
Cristina. A diferencia del resto del stack, **esto requiere una cuenta de Google Cloud con
facturación activada** (una tarjeta asociada) para habilitar la Places API — el uso de un
sitio de bajo tráfico se mantiene dentro del crédito gratuito mensual, pero el requisito de
tener una forma de pago asociada es real, así que se documenta aquí explícitamente en vez de
darlo por hecho como "gratis sin más".

1. En [Google Cloud Console](https://console.cloud.google.com/), habilita **Places API** y
   crea una API key (restríngela a esa API).
2. Busca el *Place ID* del negocio en el [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id) de Google.
3. Rellena `GOOGLE_PLACES_API_KEY` y `GOOGLE_PLACE_ID` en `.env.local`.

Si se deja sin configurar, la sección de reseñas simplemente no se muestra — no es una
funcionalidad esencial del sitio.

## 5. Convertir una cuenta en administradora

No hay auto-registro de administradoras. Después de que la persona inicie sesión una vez con Google:

1. Supabase → **Table Editor → profiles**.
2. Busca su fila (por email) y cambia `role` de `user` a `admin`.

A partir de ese momento verá los controles de administración (publicar, editar y eliminar publicaciones y eventos, abrir franjas de citas y liberar la reserva de cualquiera) directamente en la interfaz — nunca hace falta tocar código.

## 6. Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## 7. Tests

```bash
npm test
```

Cubre: los helpers puros (fecha/agrupación, conversión de vídeo a embed, URLs de compartir en redes, formato de estrellas de reseñas) y que los controles de administración aparecen/desaparecen correctamente según el rol (incluida la primera carga de página, ya autenticada).

El test de la condición de carrera en la reserva de citas necesita un proyecto Supabase real (crea usuarios de prueba de verdad), así que se ejecuta aparte:

```bash
SUPABASE_TEST_URL=... SUPABASE_TEST_ANON_KEY=... SUPABASE_TEST_SERVICE_ROLE_KEY=... npm run test:race
```

Usa un proyecto Supabase desechable/de pruebas — este test crea y borra usuarios y filas reales.

## 8. Despliegue

Pensado para desplegarse gratis en [Vercel](https://vercel.com): conecta el repositorio, añade las mismas variables de entorno (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, y opcionalmente `NEXT_PUBLIC_GA_MEASUREMENT_ID` / `GOOGLE_PLACES_API_KEY` / `GOOGLE_PLACE_ID`) y añade la URL de producción a las *Redirect URLs* de Supabase (paso 3.6).

## Estructura

```
src/app/                 páginas (App Router) — copy en español
src/app/api/reviews/     ruta que consulta la Places API de Google (reseñas)
src/components/hero/     la escena 3D del hero (orbe + niebla + scroll)
src/components/layout/   cabecera y pie de página
src/components/analytics/ carga condicional de Google Analytics 4
src/components/*         componentes por funcionalidad (publicaciones, calendario, citas)
src/lib/auth/            AuthProvider (estado de sesión/rol disponible en toda la app)
src/lib/supabase/        clientes de Supabase (browser/server) y tipos de la base de datos
src/lib/date.ts          formateo de fechas y agrupación por día
src/lib/embed.ts         conversión de URL de YouTube/Vimeo a embed
src/lib/share.ts         URLs de compartir (WhatsApp/X/Facebook)
src/lib/rating.ts        formato de estrellas para reseñas
supabase/schema.sql      tablas, RLS y funciones de reserva atómica
tests/                   Vitest — helpers, visibilidad de UI admin, condición de carrera
```

## Decisiones fuera de alcance (deliberado)

- **Sin comentarios en publicaciones** — solo "me gusta", para evitar carga de moderación en un sitio de bajo tráfico y una sola operadora.
- **Sin envío automático de emails** — la lista de suscriptores es solo una lista; se gestiona manualmente o se añade como pieza de infraestructura independiente más adelante.
- **Sin franjas recurrentes** — cada franja de cita se crea una a una (inicio + duración), no hay motor de disponibilidad semanal.
