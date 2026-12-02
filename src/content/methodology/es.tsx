export const META_ES = {
  title: 'Cómo se calculan los índices',
  description:
    'La fórmula completa detrás de cada índice de visibilidad de auroras de este sitio: oscuridad, actividad geomagnética, nubosidad y luz lunar — con fuentes de datos y límites honestos.',
};

export function MethodologyEs() {
  return (
    <>
      <section aria-labelledby="method-heading">
        <h1 id="method-heading">Cómo se calculan los índices</h1>
        <p>
          Cada índice de este sitio sale de una única fórmula transparente: sin aprendizaje
          automático, sin pesos ocultos, nada que no pudieras recalcular tú mismo. Para ver la
          aurora tienen que cooperar cuatro condiciones, así que el índice multiplica cuatro
          factores, cada uno escalado de 0 a 1:
        </p>
        <h2>Cielo oscuro</h2>
        <p>
          Valor pleno cuando el Sol está 10° o más por debajo del horizonte; cero cuando queda a
          menos de 4° bajo él. En los meses de sol de medianoche este factor es cero toda la
          noche — por eso meses enteros de verano puntúan 0 %, haga lo que haga el Sol.
        </p>
        <h2>Actividad solar</h2>
        <p>
          El índice Kp previsto por la NOAA, comparado con el umbral de cada destino: el Kp con
          el que el óvalo auroral alcanza típicamente esa latitud (Yellowknife necesita alrededor
          de 0,5; Reikiavik, alrededor de 2). La rampa es suave: quedarse un poco por debajo del
          umbral aún puede significar luces bajas sobre el horizonte norte.
        </p>
        <h2>Cielo despejado</h2>
        <p>
          Pronósticos de nubes hora a hora: las nubes bajas bloquean del todo, las medias al
          70 % y los cirros finos al 30 %. Este factor arruina más noches de auroras que ningún
          otro.
        </p>
        <h2>Luz lunar</h2>
        <p>
          Una luna llena sobre el horizonte atenúa el índice hasta en un cuarto. Nunca deja una
          noche a cero: los espectáculos fuertes brillan a través de la luz lunar sin inmutarse.
        </p>
        <h2>El índice de la noche</h2>
        <p>
          Cada bloque de 3 horas de la noche recibe su propio índice; la cifra principal de la
          noche es la de su mejor bloque, porque con una buena ventana basta. El factor más débil
          se convierte en la explicación en lenguaje llano: «las nubes son el problema» gana a
          cualquier número misterioso.
        </p>
      </section>
      <section aria-labelledby="monthly-heading">
        <h2 id="monthly-heading">Cuotas mensuales</h2>
        <p>
          Las páginas de mejor época multiplican dos probabilidades independientes y específicas
          de cada destino: la parte de días de cada mes del calendario con actividad geomagnética
          por encima del umbral local (del registro Kp del GFZ de Potsdam, 1996–2025 — unos 2,7
          ciclos solares, de modo que ninguna fase del ciclo sesga un mes) y la parte de noches
          que ofrecen al menos una hora oscura con menos del 40 % de nubes (reanálisis horario,
          2015–2024). Los meses sin oscuridad astronómica son cero por definición.
        </p>
      </section>
      <section aria-labelledby="limits-heading">
        <h2 id="limits-heading">Límites honestos</h2>
        <p>
          Los pronósticos Kp solo son detallados hasta unos tres días; las noches cuatro a siete
          se apoyan en el tosco panorama de 27 días de la NOAA y se etiquetan como tales. Las
          subtormentas — los estallidos que de verdad pintan el cielo — no las predice nadie con
          horas de antelación. Toma un índice alto como «sal y mira», no como garantía; y uno
          bajo como «duerme tranquilo», no como prohibición.
        </p>
        <h2>Fuentes de datos</h2>
        <p>
          Pronóstico Kp y panorama de 27 días:{' '}
          <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">
            NOAA Space Weather Prediction Center
          </a>
          . Kp histórico:{' '}
          <a href="https://kp.gfz.de/" target="_blank" rel="noopener">
            GFZ, Centro Alemán de Investigación en Geociencias
          </a>
          . Nubes y meteorología, actuales e históricas:{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener">
            Open-Meteo
          </a>
          . Las posiciones del Sol y la Luna se calculan astronómicamente.
        </p>
      </section>
    </>
  );
}
