import { Reveal } from "@/components/ui/Reveal";

export default function PoliticaPrivacidadPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-sage-600 uppercase">Legal</p>
        <h1 className="mt-4 text-display-sm font-display text-sage-900 md:text-display-md">
          Política de privacidad
        </h1>
        <p className="mt-6 text-sage-600">Última actualización: agosto de 2026</p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-12 space-y-10 text-sage-700">
          <section>
            <h2 className="font-display text-xl text-sage-900">Responsable del tratamiento</h2>
            <p className="mt-3 leading-relaxed">
              Cristina Villena Moraga, con actividad en Jerez de la Frontera (España),
              es la responsable de los datos tratados a través de este sitio web
              (&quot;Aquí y Ahora&quot;). Puedes contactar en{" "}
              <a href="mailto:hola@aquiyahora.es" className="underline underline-offset-4 hover:text-sage-900">
                hola@aquiyahora.es
              </a>{" "}
              para cualquier consulta sobre esta política.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-sage-900">Qué datos recogemos</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              <li>
                <strong className="text-sage-900">Cuenta:</strong> al iniciar sesión con Google,
                recibimos tu nombre y email para crear tu perfil.
              </li>
              <li>
                <strong className="text-sage-900">Reservas de citas:</strong> la franja
                elegida y las notas opcionales que añadas.
              </li>
              <li>
                <strong className="text-sage-900">Interacciones:</strong> los &quot;me gusta&quot; en
                publicaciones y tu suscripción a novedades.
              </li>
              <li>
                <strong className="text-sage-900">Analítica (solo con tu consentimiento):</strong>{" "}
                datos de uso agregados a través de Google Analytics.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl text-sage-900">Cookies que usamos</h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-sage-200">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-sage-200 text-sage-600">
                    <th className="px-4 py-3 font-medium">Cookie</th>
                    <th className="px-4 py-3 font-medium">Finalidad</th>
                    <th className="px-4 py-3 font-medium">Tipo</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-sage-100">
                    <td className="px-4 py-3">Sesión de Supabase Auth</td>
                    <td className="px-4 py-3">Mantener tu sesión iniciada</td>
                    <td className="px-4 py-3">Esencial</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Google Analytics (_ga, _ga_*)</td>
                    <td className="px-4 py-3">Estadísticas de uso del sitio</td>
                    <td className="px-4 py-3">Analítica (requiere consentimiento)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-relaxed">
              Puedes cambiar tu decisión sobre las cookies de analítica en cualquier
              momento borrando los datos de este sitio en tu navegador, lo que volverá
              a mostrar el aviso de cookies.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-sage-900">Con quién compartimos datos</h2>
            <p className="mt-3 leading-relaxed">
              Usamos Supabase (base de datos y autenticación) y Google (inicio de
              sesión, Analytics y, si está configurado, la sección de reseñas) como
              encargados del tratamiento. Ninguno de tus datos se vende ni se comparte
              con fines publicitarios de terceros.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-sage-900">Tus derechos</h2>
            <p className="mt-3 leading-relaxed">
              Puedes acceder, rectificar o eliminar tus datos, así como oponerte a su
              tratamiento, escribiendo a{" "}
              <a href="mailto:hola@aquiyahora.es" className="underline underline-offset-4 hover:text-sage-900">
                hola@aquiyahora.es
              </a>
              . Para eliminar tu cuenta y reservas, también puedes pedirlo directamente
              por este medio.
            </p>
          </section>
        </div>
      </Reveal>
    </div>
  );
}
