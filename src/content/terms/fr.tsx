import { TOURS_VISIBLE } from '@/lib/config';

export const META_FR = {
  title: 'Conditions d’utilisation',
  description: 'Les conditions qui s’appliquent lorsque vous utilisez Aurora Visible.',
};

export function TermsFr() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">Conditions d’utilisation</h1>
      <p>
        <em>En vigueur à compter du 12 octobre 2026.</em> En utilisant auroravisible.com, vous
        acceptez ces conditions. Elles sont courtes, parce que le site est simple : il affiche
        des estimations de visibilité des aurores pour des destinations de voyage.
      </p>

      <h2>Les prévisions sont des estimations, pas des promesses</h2>
      <p>
        Chaque score, verdict et graphique de ce site est une estimation probabiliste calculée à
        partir de données publiques de météorologie spatiale et de météo. L’aurore est par nature
        imprévisible : un score élevé ne garantit pas que vous la verrez, et un score faible ne
        garantit pas que vous la manquerez. La façon dont les scores sont calculés est documentée
        en toute transparence sur la <a href="/fr/methodology">page de méthodologie</a>.
      </p>
      <p>
        Ne considérez pas ces prévisions comme des conseils professionnels. Les décisions que
        vous prenez sur leur base — réserver des voyages, des tours ou des déplacements à vos
        propres risques — n’engagent que vous, et nous déclinons toute responsabilité pour les
        coûts, pertes ou déceptions qui en découleraient. Le site et son contenu sont fournis
        « en l’état », sans garantie d’aucune sorte, et peuvent à tout moment être inexacts,
        en retard ou indisponibles.
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>Liens d’affiliation</h2>
          <p>
            Certains liens vers des opérateurs de tours peuvent rapporter une commission à ce site,
            sans coût supplémentaire pour vous. Les tours sont choisis pour leurs avis et leur
            utilité, et les commissions n’influencent jamais un score ni un verdict. Les réservations
            se font entièrement sur la plateforme de l’opérateur, selon ses propres conditions.
          </p>
        </>
      )}

      <h2>Sources de données</h2>
      <p>
        Les données de météorologie spatiale proviennent de NOAA SWPC et de GFZ Potsdam ; les
        données météo, d’Open-Meteo. Ce site n’est affilié à aucun d’entre eux et n’est approuvé
        par aucun d’entre eux, et leurs données restent soumises à leurs propres conditions.
      </p>

      <h2>Contenu</h2>
      <p>
        Le texte, le design et la présentation des scores du site appartiennent à son exploitant.
        Vous pouvez créer un lien vers n’importe quelle page et citer des extraits raisonnables
        avec attribution ; merci de ne pas republier des pages entières ni d’aspirer le site à un
        rythme qui le perturbe.
      </p>

      <h2>Modifications et contact</h2>
      <p>
        Ces conditions peuvent être mises à jour ; la version en vigueur se trouve toujours à
        cette adresse. Questions :{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>. Consultez aussi
        la <a href="/fr/privacy">politique de confidentialité</a>.
      </p>
    </section>
  );
}
