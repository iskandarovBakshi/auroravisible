import { TOURS_VISIBLE } from '@/lib/config';

export const META_DE = {
  title: 'Datenschutzerklärung',
  description: 'Welche Daten Aurora Visible erhebt (sehr wenige) und wie sie verwendet werden.',
};

export function PrivacyDe() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">Datenschutzerklärung</h1>
      <p>
        <em>Gültig ab 16. Oktober 2026.</em> Diese Seite ist so gebaut, dass sie möglichst wenig
        von Ihren Daten braucht: Es gibt keine Konten, keine Anmeldeformulare, und die Seite
        selbst setzt keine Cookies.
      </p>

      <h2>Was wir erheben</h2>
      <p>
        <strong>Anonyme Nutzungsstatistiken.</strong> Wir verwenden Plausible Analytics, einen
        cookielosen, datenschutzfreundlichen Dienst. Er erfasst aggregierte Seitenaufrufe und
        Verweisquellen — ohne Cookies, ohne dauerhafte Kennungen und ohne Sie über andere Seiten
        hinweg zu verfolgen. Wir können Sie daraus nicht identifizieren.
      </p>
      <p>
        <strong>Serverprotokolle.</strong> Die Seite wird über Cloudflare ausgeliefert, das
        IP-Adressen und Anfrage-Metadaten verarbeitet, um Seiten bereitzustellen und Missbrauch
        abzuwehren — wie jeder Hoster.
      </p>

      <h2>Inhalte Dritter</h2>
      <p>
        Einige Zielort-Seiten binden Live-Webcams über YouTubes datenschutzfreundlichen Player
        (youtube-nocookie.com) ein. Wenn Sie einen eingebetteten Stream abspielen, kann YouTube
        Daten gemäß der{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          Datenschutzerklärung von Google
        </a>{' '}
        verarbeiten.
      </p>
      {TOURS_VISIBLE && (
        <p>
          Links zu Tour-Anbietern (etwa Viator oder GetYourGuide) enthalten eine Partner-Kennung,
          damit diese Plattformen wissen, dass der Besuch von dieser Seite kam. Sobald Sie die
          Seite verlassen, gelten deren eigene Datenschutzbestimmungen. Wie Affiliate-Links
          funktionieren, steht auch in den <a href="/de/terms">Nutzungsbedingungen</a>.
        </p>
      )}

      <h2>Was wir nicht tun</h2>
      <p>
        Wir verkaufen oder teilen keine personenbezogenen Daten, setzen keine Werbetracker und
        keine Cookies, erstellen keine Besucherprofile und erheben keinerlei Informationen über
        das oben Beschriebene hinaus.
      </p>

      <h2>Kontakt</h2>
      <p>
        Fragen zu dieser Erklärung: <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>.
      </p>
      <p>
        Sollte sich diese Erklärung ändern, wird die neue Fassung hier mit aktualisiertem
        Gültigkeitsdatum veröffentlicht.
      </p>
    </section>
  );
}
