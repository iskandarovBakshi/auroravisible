import { TOURS_VISIBLE } from '@/lib/config';

export const META_DE = {
  title: 'Nutzungsbedingungen',
  description: 'Die Bedingungen, die bei der Nutzung von Aurora Visible gelten.',
};

export function TermsDe() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">Nutzungsbedingungen</h1>
      <p>
        <em>Gültig ab 12. Oktober 2026.</em> Mit der Nutzung von auroravisible.com erklären Sie
        sich mit diesen Bedingungen einverstanden. Sie sind kurz, weil die Seite einfach ist: Sie
        zeigt Schätzungen zur Sichtbarkeit von Polarlichtern an Reisezielen.
      </p>

      <h2>Vorhersagen sind Schätzungen, keine Versprechen</h2>
      <p>
        Jeder Score, jedes Urteil und jedes Diagramm auf dieser Seite ist eine probabilistische
        Schätzung, berechnet aus öffentlichen Weltraumwetter- und Wetterdaten. Polarlichter sind
        von Natur aus unberechenbar: Ein hoher Score garantiert nicht, dass Sie sie sehen, und
        ein niedriger Score garantiert nicht, dass Sie sie verpassen. Wie die Scores berechnet
        werden, ist offen auf der <a href="/de/methodology">Methodik-Seite</a> dokumentiert.
      </p>
      <p>
        Behandeln Sie die Vorhersagen nicht als professionelle Beratung. Entscheidungen, die Sie
        darauf stützen — das Buchen von Reisen, Touren oder Fahrten auf eigenes Risiko — treffen
        Sie allein, und wir übernehmen keine Haftung für Kosten, Verluste oder Enttäuschungen,
        die daraus entstehen. Die Seite und ihre Inhalte werden „wie besehen“ bereitgestellt,
        ohne Gewährleistung jeglicher Art, und können jederzeit ungenau, verzögert oder nicht
        verfügbar sein.
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>Affiliate-Links</h2>
          <p>
            Über manche Links zu Tour-Anbietern kann diese Seite eine Provision erhalten, ohne
            Mehrkosten für Sie. Touren werden nach Bewertungen und Nützlichkeit ausgewählt, und
            Provisionen beeinflussen niemals einen Score oder ein Urteil. Buchungen finden
            vollständig auf der Plattform des Anbieters zu dessen eigenen Bedingungen statt.
          </p>
        </>
      )}

      <h2>Datenquellen</h2>
      <p>
        Weltraumwetterdaten stammen von NOAA SWPC und GFZ Potsdam, Wetterdaten von Open-Meteo.
        Diese Seite ist mit keiner dieser Stellen verbunden und wird von keiner von ihnen
        unterstützt; deren Daten unterliegen weiterhin ihren eigenen Bedingungen.
      </p>

      <h2>Inhalte</h2>
      <p>
        Text, Design und die Darstellung der Scores gehören dem Betreiber der Seite. Sie dürfen
        auf jede Seite verlinken und angemessene Auszüge mit Quellenangabe zitieren; bitte
        veröffentlichen Sie keine ganzen Seiten erneut und scrapen Sie die Seite nicht in einem
        störenden Umfang.
      </p>

      <h2>Änderungen und Kontakt</h2>
      <p>
        Diese Bedingungen können aktualisiert werden; die aktuelle Fassung ist stets unter dieser
        Adresse zu finden. Fragen:{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>. Siehe auch die{' '}
        <a href="/de/privacy">Datenschutzerklärung</a>.
      </p>
    </section>
  );
}
