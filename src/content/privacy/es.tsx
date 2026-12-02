import { TOURS_VISIBLE } from '@/lib/config';

export const META_ES = {
  title: 'Política de privacidad',
  description: 'Qué datos recoge Aurora Visible (muy pocos) y cómo se utilizan.',
};

export function PrivacyEs() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">Política de privacidad</h1>
      <p>
        <em>En vigor desde el 16 de octubre de 2026.</em> Este sitio está construido para
        necesitar la menor cantidad posible de tus datos: no hay cuentas, no hay formularios de
        registro y el propio sitio no instala cookies.
      </p>

      <h2>Qué recogemos</h2>
      <p>
        <strong>Estadísticas de uso anónimas.</strong> Usamos Plausible Analytics, un servicio
        sin cookies y centrado en la privacidad. Registra páginas vistas y fuentes de tráfico de
        forma agregada, sin cookies, sin identificadores persistentes y sin seguirte por otros
        sitios. No nos permite identificarte.
      </p>
      <p>
        <strong>Registros del servidor.</strong> El sitio se sirve a través de Cloudflare, que
        procesa direcciones IP y metadatos de las peticiones para entregar las páginas y
        protegerse frente a abusos, como hace cualquier proveedor de alojamiento.
      </p>

      <h2>Contenido de terceros</h2>
      <p>
        Algunas páginas de destinos incrustan webcams en directo mediante el reproductor de
        privacidad mejorada de YouTube (youtube-nocookie.com). Si reproduces un vídeo incrustado,
        YouTube puede tratar datos conforme a la{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          política de privacidad de Google
        </a>
        .
      </p>
      {TOURS_VISIBLE && (
        <p>
          Los enlaces a operadores de tours (como Viator o GetYourGuide) llevan una etiqueta de
          afiliado para que esas plataformas sepan que la visita procede de este sitio. Una vez que
          sales, se aplican sus propias políticas de privacidad. Consulta también los{' '}
          <a href="/es/terms">términos de uso</a> para saber cómo funcionan los enlaces de
          afiliado.
        </p>
      )}

      <h2>Qué no hacemos</h2>
      <p>
        No vendemos ni compartimos datos personales, no usamos rastreadores publicitarios, no
        instalamos cookies, no elaboramos perfiles de los visitantes ni recogemos ninguna
        información más allá de lo descrito arriba.
      </p>

      <h2>Contacto</h2>
      <p>
        Preguntas sobre esta política: <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>.
      </p>
      <p>
        Si esta política cambia, la nueva versión se publicará aquí con la fecha de entrada en
        vigor actualizada.
      </p>
    </section>
  );
}
