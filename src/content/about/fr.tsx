import { TOURS_VISIBLE } from '@/lib/config';

export const META_FR = {
  title: 'À propos',
  description: 'Qui se cache derrière Aurora Visible, et pourquoi ce site existe.',
};

export function AboutFr() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">À propos de ce site</h1>
      <p>
        Les applis d’aurores sont conçues pour les passionnés de météo spatiale : indices Kp,
        vitesses du vent solaire, courbes de magnétomètres. Les voyageurs posent une question
        plus simple — <em>est-ce que je vais vraiment les voir ?</em> — et la réponse honnête
        dépend autant des nuages, de l’obscurité et de la Lune que du Soleil. Ce site existe
        pour répondre clairement à cette seule question, pour les endroits où les gens prennent
        réellement l’avion.
      </p>
      <p>
        Il est construit et entretenu par une seule personne. Les scores sont calculés à partir
        des données publiques de la NOAA, du GFZ et d’Open-Meteo, avec une formule documentée
        intégralement sur la <a href="/fr/methodology">page méthode</a>.
        {TOURS_VISIBLE &&
          ' Certains liens d’excursions peuvent rapporter une commission ; ils sont choisis pour leurs avis et leur utilité, et ne déplacent jamais un score.'}
      </p>
      <p>
        Vous avez vécu une nuit où le score et le ciel n’étaient pas d’accord ? Ce retour
        améliore réellement le calibrage — les constantes de la formule sont publiques et se
        règlent sur des nuits réelles.
      </p>
    </section>
  );
}
