import type { ScoreGuideCopy } from '../guideBands';

export const fr: ScoreGuideCopy = {
  heading: 'Que faire de ce score',
  intro: 'Le chiffre vous dit si c’est probable. Voici quoi en faire.',
  bands: {
    go: {
      range: '8–10',
      title: 'Sortez maintenant',
      body: 'Sortez dans l’heure. Éloignez-vous des lumières de la ville, laissez à vos yeux 15 minutes pour s’habituer et regardez vers le nord. Téléphone en mode nuit, pose d’environ 3 secondes.',
    },
    'head-out': {
      range: '6–8',
      title: 'En route',
      body: 'Bonnes chances. Rejoignez un coin sombre avant le début du meilleur créneau et habillez-vous pour une longue attente.',
    },
    ready: {
      range: '4–6',
      title: 'Restez prêt',
      body: 'Possible. Gardez vos bottes près de la porte et revérifiez dans une heure. L’activité arrive par vagues.',
    },
    glance: {
      range: '2–4',
      title: 'Jetez un œil',
      body: 'Peu probable. Un coup d’œil par la fenêtre pendant le meilleur créneau, oui. Une longue route, non.',
    },
    rest: {
      range: '0–2',
      title: 'Reposez-vous',
      body: 'Pas cette nuit. Regardez les sept prochaines nuits pour en trouver une meilleure.',
    },
  },
  reasonsHeading: 'Quand quelque chose freine la nuit',
  reasons: {
    sky: {
      title: 'Nuages',
      body: 'Cherchez une trouée. Consultez une carte des nuages et roulez vers la zone la plus dégagée. 50 km peuvent tout changer.',
    },
    darkness: {
      title: 'Pas assez sombre',
      body: 'Trop proche de la saison claire, ou la fenêtre sombre est courte. Rien à faire cette nuit. Visez une période plus sombre de la saison.',
    },
    geomagnetic: {
      title: 'Soleil calme',
      body: 'Patientez. L’activité peut repartir en quelques heures, et les meilleures chances tombent souvent vers minuit, heure locale.',
    },
    moon: {
      title: 'Lune brillante',
      body: 'Une aurore puissante reste visible. Tournez le dos à la lune et laissez sa lumière éclairer le paysage sur vos photos.',
    },
  },
  tonightChip: 'Cette nuit',
};
