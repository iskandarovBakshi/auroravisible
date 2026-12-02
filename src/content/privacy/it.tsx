import { TOURS_VISIBLE } from '@/lib/config';

export const META_IT = {
  title: 'Informativa sulla privacy',
  description: 'Quali dati raccoglie Aurora Visible (pochissimi) e come vengono usati.',
};

export function PrivacyIt() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">Informativa sulla privacy</h1>
      <p>
        <em>In vigore dal 16 ottobre 2026.</em> Questo sito è costruito per avere bisogno del
        minor numero possibile di tuoi dati: non ci sono account, non ci sono moduli di
        registrazione e il sito stesso non imposta cookie.
      </p>

      <h2>Cosa raccogliamo</h2>
      <p>
        <strong>Statistiche d’uso anonime.</strong> Usiamo Plausible Analytics, un servizio senza
        cookie e attento alla privacy. Registra visualizzazioni di pagina e sorgenti di traffico
        in forma aggregata, senza cookie, senza identificatori persistenti e senza tracciarti su
        altri siti. Da questi dati non possiamo identificarti.
      </p>
      <p>
        <strong>Log del server.</strong> Il sito è servito da Cloudflare, che elabora indirizzi
        IP e metadati delle richieste per consegnare le pagine e proteggersi dagli abusi, come fa
        qualsiasi hosting.
      </p>

      <h2>Contenuti di terze parti</h2>
      <p>
        Alcune pagine delle destinazioni incorporano webcam in diretta tramite il player di
        YouTube a privacy migliorata (youtube-nocookie.com). Se avvii uno streaming incorporato,
        YouTube può trattare dati secondo la{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          privacy policy di Google
        </a>
        .
      </p>
      {TOURS_VISIBLE && (
        <p>
          I link verso operatori turistici (come Viator o GetYourGuide) includono un tag partner,
          così quelle piattaforme sanno che la visita arriva da questo sito. Una volta usciti, si
          applicano le loro informative sulla privacy. Vedi anche i{' '}
          <a href="/it/terms">termini di utilizzo</a> per capire come funzionano i link di
          affiliazione.
        </p>
      )}

      <h2>Cosa non facciamo</h2>
      <p>
        Non vendiamo né condividiamo dati personali, non usiamo tracker pubblicitari, non
        impostiamo cookie, non profiliamo i visitatori e non raccogliamo alcuna informazione
        oltre a quanto descritto sopra.
      </p>

      <h2>Contatti</h2>
      <p>
        Domande su questa informativa: <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>.
      </p>
      <p>
        Se questa informativa cambia, la nuova versione sarà pubblicata qui con la data di
        entrata in vigore aggiornata.
      </p>
    </section>
  );
}
