import type { ScoreGuideCopy } from '../guideBands';

export const es: ScoreGuideCopy = {
  heading: 'Qué hacer con el índice',
  intro: 'El número te dice cuán probable es. Esto es lo que puedes hacer.',
  bands: {
    go: {
      range: '8–10',
      title: 'Sal ya',
      body: 'Sal en la próxima hora. Aléjate de las luces del pueblo, deja 15 minutos a tus ojos para adaptarse y mira al norte. Móvil en modo noche, con unos 3 segundos de exposición.',
    },
    'head-out': {
      range: '6–8',
      title: 'Ponte en marcha',
      body: 'Buenas opciones. Llega a un lugar oscuro antes de que empiece el mejor momento y abrígate para una larga espera.',
    },
    ready: {
      range: '4–6',
      title: 'Atento',
      body: 'Es posible. Deja las botas junto a la puerta y vuelve a mirar en una hora. La actividad llega a ráfagas.',
    },
    glance: {
      range: '2–4',
      title: 'Echa un vistazo',
      body: 'Poco probable. En el mejor momento, vale la pena mirar por la ventana, pero no un viaje largo en coche.',
    },
    rest: {
      range: '0–2',
      title: 'Descansa',
      body: 'Esta noche no. Revisa las próximas siete noches y busca una mejor.',
    },
  },
  reasonsHeading: 'Cuando algo frena la noche',
  reasons: {
    sky: {
      title: 'Nubes',
      body: 'Busca un claro. Mira un mapa de nubes y conduce hacia la zona más despejada. 50 km pueden cambiar la noche.',
    },
    darkness: {
      title: 'Falta oscuridad',
      body: 'Demasiado cerca de la temporada de luz, o la ventana oscura es corta. Esta noche no hay nada que hacer. Apunta a una parte más oscura de la temporada.',
    },
    geomagnetic: {
      title: 'Sol tranquilo',
      body: 'Espera. La actividad puede despertar en pocas horas, y las mejores opciones suelen llegar hacia la medianoche local.',
    },
    moon: {
      title: 'Luna brillante',
      body: 'Una aurora fuerte se ve igualmente. Dale la espalda a la luna y deja que su luz ilumine el paisaje en tus fotos.',
    },
  },
  tonightChip: 'Esta noche',
};
