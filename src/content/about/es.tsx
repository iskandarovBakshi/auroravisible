import { TOURS_VISIBLE } from '@/lib/config';

export const META_ES = {
  title: 'Acerca de',
  description: 'Quién está detrás de Aurora Visible y por qué existe este sitio.',
};

export function AboutEs() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">Acerca de este sitio</h1>
      <p>
        Las apps de auroras están hechas para aficionados al clima espacial: índices Kp,
        velocidades del viento solar, gráficas de magnetómetro. Quien viaja se hace una pregunta
        más simple — <em>¿de verdad la voy a ver?</em> — y la respuesta honesta depende tanto de
        las nubes, la oscuridad y la luna como del Sol. Este sitio existe para responder con
        claridad a esa única pregunta, para los lugares a los que la gente vuela de verdad.
      </p>
      <p>
        Lo construye y lo mantiene una sola persona. Los índices se calculan a partir de datos
        públicos de la NOAA, el GFZ y Open-Meteo, con una fórmula documentada al completo en la{' '}
        <a href="/es/methodology">página de metodología</a>.
        {TOURS_VISIBLE &&
          ' Algunos enlaces de tours pueden generar comisión; se eligen por sus reseñas y su utilidad, y jamás mueven un índice.'}
      </p>
      <p>
        ¿Viviste una noche en la que el índice y el cielo no se pusieron de acuerdo? Contarlo
        mejora de verdad la calibración: las constantes de la fórmula son públicas y se afinan
        contra noches reales.
      </p>
    </section>
  );
}
