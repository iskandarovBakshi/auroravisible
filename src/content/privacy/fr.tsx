import { TOURS_VISIBLE } from '@/lib/config';

export const META_FR = {
  title: 'Politique de confidentialité',
  description: 'Les données que collecte Aurora Visible (très peu) et la façon dont elles sont utilisées.',
};

export function PrivacyFr() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">Politique de confidentialité</h1>
      <p>
        <em>En vigueur à compter du 16 octobre 2026.</em> Ce site est conçu pour avoir besoin du
        minimum de vos données : pas de comptes, pas de formulaires d’inscription, et le site
        lui-même ne dépose aucun cookie.
      </p>

      <h2>Ce que nous collectons</h2>
      <p>
        <strong>Statistiques d’utilisation anonymes.</strong> Nous utilisons Plausible Analytics,
        un service sans cookies et respectueux de la vie privée. Il enregistre des pages vues et
        des sources de trafic agrégées, sans cookies, sans identifiants persistants et sans vous
        suivre d’un site à l’autre. Il ne nous permet pas de vous identifier.
      </p>
      <p>
        <strong>Journaux serveur.</strong> Le site est servi par Cloudflare, qui traite les
        adresses IP et les métadonnées des requêtes pour délivrer les pages et se protéger contre
        les abus, comme le fait tout hébergeur.
      </p>

      <h2>Contenus tiers</h2>
      <p>
        Certaines pages de destinations intègrent des webcams en direct via le lecteur à
        confidentialité renforcée de YouTube (youtube-nocookie.com). Si vous lancez un flux
        intégré, YouTube peut traiter des données dans le cadre de la{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          politique de confidentialité de Google
        </a>
        .
      </p>
      {TOURS_VISIBLE && (
        <p>
          Les liens vers des opérateurs de tours (comme Viator ou GetYourGuide) comportent une
          balise partenaire pour que ces plateformes sachent que la visite provient de ce site. Une
          fois que vous quittez le site, leurs propres politiques de confidentialité s’appliquent.
          Consultez aussi les <a href="/fr/terms">conditions d’utilisation</a> pour savoir comment
          fonctionnent les liens d’affiliation.
        </p>
      )}

      <h2>Ce que nous ne faisons pas</h2>
      <p>
        Nous ne vendons ni ne partageons de données personnelles, n’utilisons pas de traqueurs
        publicitaires, ne déposons pas de cookies, ne profilons pas les visiteurs et ne
        collectons aucune information au-delà de ce qui est décrit ci-dessus.
      </p>

      <h2>Contact</h2>
      <p>
        Pour toute question sur cette politique : <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>.
      </p>
      <p>
        Si cette politique évolue, la nouvelle version sera publiée ici avec une date d’entrée en
        vigueur mise à jour.
      </p>
    </section>
  );
}
