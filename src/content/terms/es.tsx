import { TOURS_VISIBLE } from '@/lib/config';

export const META_ES = {
  title: 'Términos de uso',
  description: 'Los términos que se aplican cuando usas Aurora Visible.',
};

export function TermsEs() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">Términos de uso</h1>
      <p>
        <em>En vigor desde el 12 de octubre de 2026.</em> Al usar auroravisible.com aceptas estos
        términos. Son breves, porque el sitio es sencillo: muestra estimaciones de visibilidad de
        auroras para destinos de viaje.
      </p>

      <h2>Las previsiones son estimaciones, no promesas</h2>
      <p>
        Cada puntuación, veredicto y gráfico de este sitio es una estimación probabilística
        calculada a partir de datos públicos de meteorología espacial y del tiempo. La aurora es
        impredecible por naturaleza: una puntuación alta no garantiza que la veas, y una
        puntuación baja no garantiza que no la veas. Cómo se calculan las puntuaciones está
        documentado abiertamente en la <a href="/es/methodology">página de metodología</a>.
      </p>
      <p>
        No trates las previsiones como asesoramiento profesional. Las decisiones que tomes
        basándote en ellas — reservar viajes, tours o desplazamientos por tu cuenta y riesgo —
        son solo tuyas, y no aceptamos ninguna responsabilidad por los costes, pérdidas o
        decepciones que se deriven de ellas. El sitio y su contenido se ofrecen «tal cual», sin
        garantías de ningún tipo, y pueden ser inexactos, llegar con retraso o no estar
        disponibles en cualquier momento.
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>Enlaces de afiliado</h2>
          <p>
            Algunos enlaces a operadores de tours pueden generar una comisión para este sitio sin
            coste adicional para ti. Los tours se eligen por sus reseñas y su utilidad, y las
            comisiones nunca influyen en una puntuación ni en un veredicto. Las reservas se realizan
            íntegramente en la plataforma del operador, bajo sus propios términos.
          </p>
        </>
      )}

      <h2>Fuentes de datos</h2>
      <p>
        Los datos de meteorología espacial proceden de NOAA SWPC y GFZ Potsdam; los datos
        meteorológicos, de Open-Meteo. Este sitio no está afiliado a ninguno de ellos ni cuenta
        con su respaldo, y sus datos siguen sujetos a sus propios términos.
      </p>

      <h2>Contenido</h2>
      <p>
        El texto, el diseño y la presentación de las puntuaciones del sitio pertenecen a su
        operador. Puedes enlazar a cualquier página y citar extractos razonables con atribución;
        por favor, no vuelvas a publicar páginas enteras ni hagas scraping del sitio a un ritmo
        que lo perjudique.
      </p>

      <h2>Cambios y contacto</h2>
      <p>
        Estos términos pueden actualizarse; la versión vigente está siempre en esta dirección.
        Preguntas: <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>.
        Consulta también la <a href="/es/privacy">política de privacidad</a>.
      </p>
    </section>
  );
}
