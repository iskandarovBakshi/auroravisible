export const META_FR = {
  title: 'Comment les scores sont calculés',
  description:
    'La formule complète derrière chaque score de visibilité des aurores sur ce site : obscurité, activité géomagnétique, couverture nuageuse et clair de lune — avec les sources de données et des limites honnêtes.',
};

export function MethodologyFr() {
  return (
    <>
      <section aria-labelledby="method-heading">
        <h1 id="method-heading">Comment les scores sont calculés</h1>
        <p>
          Chaque score de ce site sort d’une formule transparente — pas d’apprentissage
          automatique, pas de pondérations cachées, rien que vous ne puissiez recalculer
          vous-même. Quatre conditions doivent coopérer pour que vous voyiez des aurores ; le
          score multiplie donc quatre facteurs, chacun ramené entre 0 et 1 :
        </p>
        <h2>Ciel sombre</h2>
        <p>
          Valeur pleine quand le Soleil est à 10° ou plus sous l’horizon, zéro quand il est à
          moins de 4° au-dessous. Pendant les mois de soleil de minuit, ce facteur reste nul
          toute la nuit — c’est pourquoi des mois d’été entiers affichent 0 %, quoi que fasse
          le Soleil.
        </p>
        <h2>Activité solaire</h2>
        <p>
          L’indice Kp prévu par la NOAA, comparé au seuil de chaque destination — le Kp auquel
          l’ovale auroral atteint typiquement cette latitude (Yellowknife demande environ 0,5,
          Reykjavík environ 2). La rampe est douce : un peu sous le seuil peut encore signifier
          des lumières basses sur l’horizon nord.
        </p>
        <h2>Ciel dégagé</h2>
        <p>
          Prévisions horaires de nuages : les nuages bas bloquent tout, les nuages moyens à
          70 % et les cirrus fins à 30 %. Ce facteur ruine plus de nuits d’aurores que tout le
          reste.
        </p>
        <h2>Clair de lune</h2>
        <p>
          Une pleine lune au-dessus de l’horizon réduit le score d’un quart au maximum. Elle
          n’annule jamais une nuit — les spectacles puissants traversent le clair de lune sans
          sourciller.
        </p>
        <h2>Le score de la nuit</h2>
        <p>
          Chaque bloc de 3 heures de la nuit reçoit son propre score ; le chiffre affiché pour
          la nuit est celui du meilleur bloc, car une seule bonne fenêtre suffit. Le facteur le
          plus faible devient l’explication en clair — « les nuages sont le problème » vaut
          mieux qu’un chiffre mystérieux.
        </p>
      </section>
      <section aria-labelledby="monthly-heading">
        <h2 id="monthly-heading">Statistiques mensuelles</h2>
        <p>
          Les pages « meilleure période » multiplient deux probabilités indépendantes, propres à
          chaque destination : la part des jours de chaque mois calendaire avec une activité
          géomagnétique au-dessus du seuil local (d’après les archives Kp du GFZ Potsdam,
          1996–2025 — environ 2,7 cycles solaires, si bien qu’aucune phase de cycle ne fausse
          un mois), et la part des nuits offrant au moins une heure sombre sous 40 % de
          couverture nuageuse (réanalyse horaire, 2015–2024). Les mois sans obscurité
          astronomique valent zéro par définition.
        </p>
      </section>
      <section aria-labelledby="limits-heading">
        <h2 id="limits-heading">Des limites honnêtes</h2>
        <p>
          Les prévisions Kp ne sont détaillées qu’à trois jours environ ; les nuits quatre à
          sept s’appuient sur l’aperçu grossier à 27 jours de la NOAA et sont étiquetées en
          conséquence. Les sous-orages — les éclats qui peignent réellement le ciel — ne sont
          prévisibles par personne des heures à l’avance. Prenez un score élevé comme « sortez
          et regardez », pas comme une garantie — et un score bas comme « dormez
          tranquille », pas comme une interdiction.
        </p>
        <h2>Sources de données</h2>
        <p>
          Prévision Kp et aperçu à 27 jours : <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">NOAA Space Weather
          Prediction Center</a>. Kp historique : <a href="https://kp.gfz.de/" target="_blank" rel="noopener">GFZ, Centre allemand de
          recherche en géosciences</a>. Nuages et météo, en direct et en archives :{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>. Les positions du Soleil et de la Lune
          sont calculées astronomiquement.
        </p>
      </section>
    </>
  );
}
