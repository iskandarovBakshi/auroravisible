export const META_DE = {
  title: 'So entstehen die Scores',
  description:
    'Die vollständige Formel hinter jedem Polarlicht-Score dieser Seite: Dunkelheit, geomagnetische Aktivität, Bewölkung und Mondlicht — mit Datenquellen und ehrlichen Grenzen.',
};

export function MethodologyDe() {
  return (
    <>
      <section aria-labelledby="method-heading">
        <h1 id="method-heading">So entstehen die Scores</h1>
        <p>
          Jeder Score auf dieser Seite stammt aus einer transparenten Formel — kein Machine
          Learning, keine versteckten Gewichte, nichts, was du nicht selbst nachrechnen könntest.
          Vier Bedingungen müssen zusammenspielen, damit du Polarlichter siehst; der Score
          multipliziert daher vier Faktoren, jeweils skaliert von 0 bis 1:
        </p>
        <h2>Dunkler Himmel</h2>
        <p>
          Voller Wert, wenn die Sonne 10° oder tiefer unter dem Horizont steht; null, wenn sie
          höher als 4° darunter steht. In den Monaten der Mitternachtssonne ist dieser Faktor die
          ganze Nacht null — deshalb bekommen ganze Sommermonate 0 %, egal was die Sonne treibt.
        </p>
        <h2>Sonnenaktivität</h2>
        <p>
          Der vorhergesagte Kp-Index der NOAA, verglichen mit dem Schwellenwert jedes Reiseziels —
          dem Kp, bei dem das Polarlichtoval diese Breite typischerweise erreicht (Yellowknife
          braucht etwa 0,5, Reykjavík etwa 2). Die Rampe ist weich: Etwas unter dem Schwellenwert
          kann noch Lichter tief am Nordhorizont bedeuten.
        </p>
        <h2>Klarer Himmel</h2>
        <p>
          Stündliche Wolkenvorhersagen; tiefe Wolken blockieren voll, mittelhohe zu 70 %, dünne
          Zirren zu 30 %. Dieser Faktor beendet mehr Polarlicht-Nächte als alles andere.
        </p>
        <h2>Mondlicht</h2>
        <p>
          Ein Vollmond über dem Horizont dämpft den Score um bis zu ein Viertel. Er nullt eine
          Nacht nie — starke Displays strahlen durch Mondlicht einfach hindurch.
        </p>
        <h2>Der Nacht-Score</h2>
        <p>
          Jeder 3-Stunden-Block der Nacht bekommt einen eigenen Score; die Schlagzeile der Nacht
          ist ihr bester Block, denn ein gutes Fenster genügt. Der schwächste Faktor wird zur
          Klartext-Begründung — „Die Wolken sind das Problem" schlägt jede rätselhafte Zahl.
        </p>
      </section>
      <section aria-labelledby="monthly-heading">
        <h2 id="monthly-heading">Monats-Quoten</h2>
        <p>
          Die Beste-Reisezeit-Seiten multiplizieren zwei unabhängige, ortsspezifische
          Wahrscheinlichkeiten: den Anteil der Tage je Kalendermonat mit geomagnetischer Aktivität
          über dem lokalen Schwellenwert (aus dem Kp-Archiv des GFZ Potsdam, 1996–2025 — rund 2,7
          Sonnenzyklen, sodass keine Zyklusphase einen Monat verzerrt) und den Anteil der Nächte
          mit mindestens einer dunklen Stunde unter 40 % Bewölkung (stündliche Reanalyse,
          2015–2024). Monate ohne astronomische Dunkelheit sind per Definition null.
        </p>
      </section>
      <section aria-labelledby="limits-heading">
        <h2 id="limits-heading">Ehrliche Grenzen</h2>
        <p>
          Kp-Vorhersagen sind nur etwa drei Tage im Voraus detailliert; die Nächte vier bis sieben
          stützen sich auf den groben 27-Tage-Ausblick der NOAA und sind entsprechend
          gekennzeichnet. Substürme — die Ausbrüche, die den Himmel wirklich bemalen — kann
          niemand Stunden im Voraus vorhersagen. Nimm einen hohen Score als „raus und schauen",
          nicht als Garantie — und einen niedrigen als „schlaf gut", nicht als Verbot.
        </p>
        <h2>Datenquellen</h2>
        <p>
          Kp-Vorhersage und 27-Tage-Ausblick:{' '}
          <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">
            NOAA Space Weather Prediction Center
          </a>
          . Historisches Kp:{' '}
          <a href="https://kp.gfz.de/" target="_blank" rel="noopener">
            GFZ Deutsches GeoForschungsZentrum
          </a>
          . Wetter, aktuell und historisch:{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener">
            Open-Meteo
          </a>
          . Sonnen- und Mondstände werden astronomisch berechnet.
        </p>
      </section>
    </>
  );
}
