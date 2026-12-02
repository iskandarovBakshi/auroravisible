import type { ScoreGuideCopy } from '../guideBands';

export const de: ScoreGuideCopy = {
  heading: 'Was der Score für dich heißt',
  intro: 'Die Zahl sagt dir, wie wahrscheinlich es ist. Hier steht, was du daraus machst.',
  bands: {
    go: {
      range: '8–10',
      title: 'Jetzt los',
      body: 'Geh innerhalb der nächsten Stunde raus. Lass die Lichter der Stadt hinter dir, gib deinen Augen 15 Minuten zum Gewöhnen und schau nach Norden. Handy in den Nachtmodus, etwa 3 Sekunden Belichtung.',
    },
    'head-out': {
      range: '6–8',
      title: 'Raus mit dir',
      body: 'Gute Chancen. Sei an einem dunklen Ort, bevor das beste Zeitfenster beginnt, und zieh dich für langes Warten warm an.',
    },
    ready: {
      range: '4–6',
      title: 'Bereit bleiben',
      body: 'Möglich. Stell die Stiefel an die Tür und schau in einer Stunde wieder rein. Die Aktivität kommt in Schüben.',
    },
    glance: {
      range: '2–4',
      title: 'Kurz rausschauen',
      body: 'Eher unwahrscheinlich. Zur besten Zeit lohnt ein Blick aus dem Fenster, aber keine lange Fahrt.',
    },
    rest: {
      range: '0–2',
      title: 'Ausruhen',
      body: 'Heute Nacht nicht. Schau dir die nächsten sieben Nächte an, da ist vielleicht eine bessere dabei.',
    },
  },
  reasonsHeading: 'Wenn etwas die Nacht ausbremst',
  reasons: {
    sky: {
      title: 'Wolken',
      body: 'Such dir eine Lücke. Schau auf eine Wolkenkarte und fahr Richtung klarster Stelle. 50 km können die Nacht retten.',
    },
    darkness: {
      title: 'Nicht dunkel genug',
      body: 'Zu nah an der hellen Jahreszeit, oder das dunkle Fenster ist kurz. Heute Nacht lässt sich nichts machen. Plan lieber für eine dunklere Phase der Saison.',
    },
    geomagnetic: {
      title: 'Ruhige Sonne',
      body: 'Abwarten. Die Aktivität kann binnen Stunden anziehen, und die besten Chancen gibt es meist rund um Mitternacht Ortszeit.',
    },
    moon: {
      title: 'Heller Mond',
      body: 'Starkes Polarlicht ist trotzdem zu sehen. Dreh dem Mond den Rücken zu und lass sein Licht auf deinen Fotos die Landschaft ausleuchten.',
    },
  },
  tonightChip: 'Heute Nacht',
};
