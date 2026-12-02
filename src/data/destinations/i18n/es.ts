import type { DestinationL10n } from './index';

/** Spanish destination prose. Viewspot names and travel times stay as-is. */
export const es: Record<string, DestinationL10n> = {
  tromso: {
    tagline: 'La capital de las auroras del Ártico',
    intro:
      'Tromsø se encuentra justo bajo el óvalo auroral, 350 km al norte del círculo polar ártico. Incluso en noches geomagnéticamente tranquilas, las luces aparecen a menudo en el cenit: la verdadera pregunta aquí casi siempre son las nubes, no el Sol.',
    viewspotDescriptions: {
      Telegrafbukta: 'Parque de playa orientado al sur en Tromsøya, con poca contaminación lumínica, a 10 minutos del centro.',
      'Fjellheisen (Cable Car) upper station': 'Mirador a 421 m por encima de las luces de la ciudad, con panorámica de los fiordos.',
      'Kvaløya (Whale Island)': 'Paisajes de fiordo con cielo oscuro, lejos del resplandor urbano; el favorito de los fotógrafos locales.',
      Sommarøy: 'Playas de arena blanca y horizonte abierto al mar: uno de los rincones oscuros más fáciles de alcanzar.',
    },
    faq: [
      { q: '¿Necesito una tormenta solar fuerte para ver auroras en Tromsø?', a: 'No. Tromsø está bajo el óvalo auroral, así que incluso las noches de Kp 1–2 producen con regularidad espectáculos cenitales. Las nubes limitan mucho más a menudo que la actividad solar.' },
      { q: '¿Cuándo es la temporada de auroras en Tromsø?', a: 'Aproximadamente del 10 de septiembre al 10 de abril. De mediados de mayo a finales de julio, el sol de medianoche deja el cielo demasiado claro para cualquier aurora.' },
      { q: '¿Vale la pena una cacería guiada en vez de mirar desde la ciudad?', a: 'En noches nubladas, sí: los guías conducen hacia los claros, a menudo tierra adentro hacia la frontera finlandesa, donde el cielo es estadísticamente más despejado.' },
    ],
  },
  yellowknife: {
    tagline: 'Las cuotas de aurora más altas de Norteamérica',
    intro:
      'La latitud geomagnética de Yellowknife es la más alta de todas las ciudades de auroras bien comunicadas: el óvalo queda encima casi cada noche. Súmale el interior subártico llano y seco de los Territorios del Noroeste de Canadá y el resultado son tasas de avistamiento legendarias.',
    viewspotDescriptions: {
      'Aurora Village': 'Campamento de tipis construido a medida al noreste de la ciudad, con observación en espacios caldeados.',
      'Prelude Lake Territorial Park': 'Parque oscuro a orillas del lago en el Ingraham Trail, un favorito para ir por tu cuenta.',
      'Pilots Monument': 'Promontorio rocoso sobre Old Town para observar desde la ciudad en noches fuertes.',
    },
    faq: [
      { q: '¿Con qué frecuencia se ve la aurora en Yellowknife?', a: 'Los operadores locales citan avistamientos en más del 90 % de las noches despejadas de invierno en estancias de tres noches: el óvalo está prácticamente en el cenit, así que hasta Kp 0–1 produce espectáculos.' },
      { q: '¿Por qué Yellowknife supera a lugares más al norte?', a: 'El óvalo auroral es un anillo alrededor del polo geomagnético, no del geográfico: Yellowknife queda casi justo debajo, mientras que buena parte del Alto Ártico está en realidad demasiado al norte.' },
      { q: '¿Otoño o invierno?', a: 'Dos temporadas: de finales de agosto a septiembre (más templado, lagos sin helar) y de mediados de noviembre a principios de abril (frío, el cielo más seco). Octubre es más nublado mientras se congelan los lagos.' },
    ],
  },
  abisko: {
    tagline: 'Estadísticamente, el cielo más despejado de la zona auroral',
    intro:
      'Abisko se asienta a sotavento de las montañas escandinavas, en un microclima famoso por su «agujero azul» de cielo despejado. Sumado a su posición bajo el óvalo auroral, le da una de las tasas de éxito más altas del planeta.',
    viewspotDescriptions: {
      'Aurora Sky Station, Mount Nuolja': 'Mirador a 900 m servido por telesilla, por encima de casi todas las nubes y luces restantes.',
      'Torneträsk lakeshore': 'Horizonte inmenso y abierto sobre el sexto lago más grande de Suecia, junto al pueblo.',
      'Abisko canyon': 'Espectacular cañón fluvial a dos minutos de la entrada del parque nacional.',
    },
    faq: [
      { q: '¿Por qué Abisko se considera el mejor lugar de Europa para ver auroras?', a: 'Su sombra de lluvia tras las montañas mantiene el cielo despejado cuando toda la costa noruega está cubierta, y queda bajo el óvalo auroral, así que hasta las noches tranquilas (Kp 1–2) cumplen.' },
      { q: '¿Cómo se llega?', a: 'En tren o en coche, 1,5 h al oeste de Kiruna; el tren nocturno desde Estocolmo también para en Abisko Turiststation.' },
      { q: '¿Necesito la entrada de la Sky Station para ver algo?', a: 'No: la orilla del lago y el cañón son excelentes y gratuitos. La Sky Station te compra altura sobre las nubes bajas y una cafetería caldeada.' },
    ],
  },
  fairbanks: {
    tagline: 'El campamento base de las auroras en Norteamérica',
    intro:
      'Fairbanks se encuentra bajo el óvalo auroral, en el interior seco de Alaska: lejos de las nubes costeras, con noches de invierno largas, frías y despejadas. La Universidad de Alaska estudia aquí la aurora desde hace más de un siglo.',
    viewspotDescriptions: {
      'Cleary Summit': 'Apartaderos en lo alto de la cresta de la Steese Highway, por encima de la niebla helada: el mirador clásico.',
      'Murphy Dome': 'Cúpula de 880 m con horizonte de 360° al oeste de la ciudad.',
      'Chena Lakes Recreation Area': 'Vistas oscuras junto a los lagos, 25 km al sureste; buena opción cuando las colinas están brumosas.',
    },
    faq: [
      { q: '¿Por qué Fairbanks y no Anchorage?', a: 'Fairbanks está 6° de latitud más cerca del óvalo y en el interior seco: más auroras y muchas menos nubes que en la costa sur de Alaska.' },
      { q: '¿Cuánto frío hace en temporada de auroras?', a: 'Las noches de enero promedian unos −25 °C y pueden llegar a −40. Los tours con cabañas caldeadas existen por algo; abrígate en consecuencia.' },
      { q: '¿Cuándo es la mejor época?', a: 'De finales de agosto a mediados de abril. Marzo es el favorito local: noches más largas y templadas, cielo estadísticamente más despejado y el repunte de actividad del equinoccio.' },
    ],
  },
  lofoten: {
    tagline: 'Auroras sobre pueblos pesqueros y cumbres de granito',
    intro:
      'El archipiélago de Lofoten (con centro en Svolvær) ofrece los escenarios de aurora más fotogénicos de Europa: cabañas rorbu rojas, fiordos y picos escarpados. La corriente del Golfo suaviza los inviernos, pero también trae nubes atlánticas, así que el momento importa.',
    viewspotDescriptions: {
      'Hauklandstranda beach': 'Playa ártica de arena blanca sin contaminación lumínica alguna, lugar de peregrinación para fotógrafos.',
      'Henningsvær': 'Icónico pueblo pesquero sobre sus propios islotes; pasa el estadio a pie y tendrás cielo oscuro.',
      'Gimsøya': 'Isla llana y abierta con horizonte de 360°, predilecta para panorámicas de auroras.',
    },
    faq: [
      { q: '¿Lofoten es más nuboso que Tromsø?', a: 'Ambos son costeros y propensos a nubes, pero la geografía de Lofoten te permite cambiar de microclima en poco tiempo: reposicionarse 30 minutos en coche suele encontrar un claro.' },
      { q: '¿Por qué ir a Lofoten precisamente para auroras?', a: 'Por los escenarios. Ningún otro lugar combina playas, picos alpinos y pueblos pesqueros bajo el óvalo: si el objetivo es la fotografía, Lofoten es la elección.' },
    ],
  },
  reykjavik: {
    tagline: 'Auroras sobre la tierra del fuego y el hielo',
    intro:
      'Reikiavik queda justo al sur del óvalo auroral, así que los espectáculos necesitan algo más de actividad geomagnética que en la Noruega ártica — pero Islandia te recompensa con paisajes volcánicos y escapadas fáciles en coche lejos de la luz urbana.',
    viewspotDescriptions: {
      'Grótta lighthouse': 'El clásico dentro de la ciudad, en la punta de la península de Seltjarnarnes, oscuro hacia el mar.',
      'Þingvellir National Park': 'Valle del rift declarado Patrimonio de la Humanidad, con contaminación lumínica casi nula y escenarios espectaculares.',
      'Kleifarvatn lake': 'Orillas de arena negra en la península de Reykjanes, a menudo más despejadas que la ciudad.',
    },
    faq: [
      { q: '¿Se pueden ver auroras boreales desde el propio Reikiavik?', a: 'Sí, en noches activas (Kp 3+): acércate a Grótta o a un parque oscuro. Con actividad moderada, conviene conducir 30–45 minutos para salir del resplandor urbano.' },
      { q: '¿Qué meses funcionan mejor en Islandia?', a: 'De finales de agosto a mediados de abril. Septiembre y marzo combinan estadísticamente cielos oscuros, clima más templado y el pico de actividad del equinoccio.' },
      { q: '¿Por qué aquí los pronósticos cambian tan rápido?', a: 'Islandia está en plena trayectoria de las borrascas del Atlántico Norte: los sistemas nubosos pasan deprisa, y justo por eso una cacería flexible en coche suele ganar a la espera en un punto fijo.' },
    ],
  },
  rovaniemi: {
    tagline: 'La ciudad de Papá Noel bajo las luces',
    intro:
      'Rovaniemi está justo sobre el círculo polar ártico, un poco al sur de la banda habitual del óvalo auroral: los espectáculos necesitan actividad moderada (Kp 2–3), pero el clima continental de Laponia trae noches de invierno más despejadas y serenas que la costa noruega.',
    viewspotDescriptions: {
      'Arktikum beach': 'Rincón a la orilla del río detrás del museo Arktikum, mirando al norte sobre el Ounasjoki.',
      'Ounasvaara hill': 'Colina boscosa sobre la ciudad, con vistas abiertas al norte desde las pistas de esquí.',
      'Vikaköngäs rapids': 'Zona agreste y oscura junto al río, al borde de la E75; favorita de los guías.',
    },
    faq: [
      { q: '¿Rovaniemi está demasiado al sur para la aurora?', a: 'No: en temporada promedia auroras visibles más o menos una de cada dos noches despejadas, aunque necesitas algo más de actividad (Kp 2–3) que en Tromsø o Abisko.' },
      { q: '¿Cuándo debería ir?', a: 'De septiembre a marzo. El pleno invierno ofrece noches largas y escenarios nevados; septiembre, auroras reflejadas en lagos aún sin helar.' },
      { q: '¿Puedo combinarlo con Santa Claus Village?', a: 'Sí: el pueblo está 8 km al norte de la ciudad y sus alrededores quedan lo bastante oscuros para ver auroras en noches activas.' },
    ],
  },
  saariselka: {
    tagline: 'Estación de montaña junto a Ivalo, en plena Laponia finlandesa',
    intro:
      'Saariselkä es una pequeña estación al borde del Parque Nacional Urho Kekkonen, a 25 minutos del aeropuerto de Ivalo. Está casi tan al norte como Abisko, en el interior y a oscuras, así que la aurora aparece la mayoría de las noches despejadas. Las cabañas con techo de cristal permiten verla desde la cama.',
    viewspotDescriptions: {
      'Kaunispää fell': 'Cumbre sin árboles a 438 m con horizonte de 360°, accesible por carretera.',
      'Lake Inari shore (Ivalo)': 'Lago helado con horizonte norte abierto, lejos de las luces del pueblo.',
      'Urho Kekkonen National Park trails': 'Con raquetas o esquís, unos cientos de metros bosque adentro bastan para la oscuridad total.',
    },
    faq: [
      { q: '¿Saariselkä o Ivalo: dónde alojarse?', a: 'Ivalo es el pueblo del aeropuerto; Saariselkä, 25 minutos al sur, tiene los hoteles, iglús de cristal y montañas. Para auroras, alójate en Saariselkä o en una cabaña fuera de ambos.' },
      { q: '¿Es Saariselkä mejor que Rovaniemi para la aurora?', a: 'Sí, por dos motivos: está unos 200 km más al norte, así que necesita un Kp más bajo, y es mucho más oscura que una ciudad de 65.000 habitantes.' },
      { q: '¿Cuándo es la temporada?', a: 'De finales de agosto a mediados de abril. Pleno invierno tiene las noches más largas, pero el final del invierno (febrero-marzo) suele ser más despejado.' },
    ],
  },
  levi: {
    tagline: 'La mayor estación de esquí de Finlandia, con auroras sobre las pistas',
    intro:
      'Levi es una estación de esquí a 15 minutos del aeropuerto de Kittilä, a la latitud de Kiruna. Combina una estación completa (esquí, huskies, restaurantes) con montañas oscuras y turberas abiertas a pocos minutos en coche, así que de finales de agosto a abril la mayoría de las noches despejadas traen aurora.',
    viewspotDescriptions: {
      'Levi fell summit': 'La cumbre de 531 m se eleva sobre las luces de la estación, con vistas en todas direcciones.',
      'Immeljärvi lake': 'Pequeño lago helado justo al sur de la estación, oscuro y abierto al norte.',
      'Aakenus fell road': 'Carretera tranquila entre bosque y turbera, con apartaderos lejos de cualquier luz.',
    },
    faq: [
      { q: '¿Se ve la aurora desde el pueblo de Levi?', a: 'En noches fuertes sí, pero la iluminación de las pistas apaga las auroras débiles. A 5-10 minutos del centro el contraste mejora mucho.' },
      { q: '¿Levi o Rovaniemi?', a: 'Levi está unos 150 km más al norte y es mucho más oscura, así que sus probabilidades son mejores. Rovaniemi gana en atracciones de Papá Noel y acceso en tren.' },
      { q: '¿Qué Kp necesito en Levi?', a: 'Con Kp 2 la aurora aparece en el cenit o alta en el cielo norte; desde Kp 3 puede llenar todo el cielo.' },
    ],
  },
  whitehorse: {
    tagline: 'Auroras en la naturaleza salvaje del Yukón, a un vuelo de Vancouver',
    intro:
      'Whitehorse es la capital del Yukón canadiense, una pequeña ciudad rodeada de montañas, lagos y una naturaleza casi vacía. Está justo al sur del óvalo auroral, así que una actividad moderada pone las luces altas en el cielo norte. El clima seco del interior mantiene los cielos de invierno bastante despejados.',
    viewspotDescriptions: {
      'Fish Lake Road': 'Sube desde la ciudad hasta un lago helado rodeado de montañas, el favorito de los locales.',
      'Long Lake': 'Lago oscuro y accesible a las afueras, con vista al norte.',
      'Takhini Hot Springs': 'Mira desde las piscinas termales en noches despejadas, lejos de las luces de la ciudad.',
    },
    faq: [
      { q: '¿Whitehorse o Yellowknife?', a: 'Yellowknife está justo bajo el óvalo y es más llana y despejada, así que sus probabilidades son mayores. Whitehorse tiene mejor paisaje (montañas, aguas termales) y necesita un Kp algo más alto, en torno a 2-3.' },
      { q: '¿Cuánto frío hace?', a: 'Las noches de enero suelen estar entre -20 °C y -30 °C. De finales de agosto a septiembre y en marzo hace menos frío y sigue estando lo bastante oscuro.' },
      { q: '¿Necesito coche?', a: 'Ayuda mucho. Los mejores puntos están a 10-30 minutos de la ciudad; si no, reserva un tour guiado con cabañas calefactadas.' },
    ],
  },
};
