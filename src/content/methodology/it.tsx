export const META_IT = {
  title: 'Come funzionano i punteggi',
  description:
    'La formula completa dietro ogni punteggio di visibilità aurorale di questo sito: oscurità, attività geomagnetica, copertura nuvolosa e luce lunare — con fonti dei dati e limiti dichiarati.',
};

export function MethodologyIt() {
  return (
    <>
      <section aria-labelledby="method-heading">
        <h1 id="method-heading">Come funzionano i punteggi</h1>
        <p>
          Ogni punteggio di questo sito nasce da un&apos;unica formula trasparente — niente
          machine learning, niente pesi nascosti, nulla che tu non possa ricalcolare da solo.
          Perché tu veda l&apos;aurora devono collaborare quattro condizioni, quindi il punteggio
          moltiplica quattro fattori, ciascuno scalato da 0 a 1:
        </p>
        <h2>Cielo buio</h2>
        <p>
          Valore pieno quando il sole è 10° o più sotto l&apos;orizzonte, zero quando resta a
          meno di 4° sotto. Nei mesi del sole di mezzanotte questo fattore è zero tutta la
          notte — ecco perché interi mesi estivi segnano 0%, qualunque cosa faccia il Sole.
        </p>
        <h2>Attività solare</h2>
        <p>
          L&apos;indice Kp previsto dalla NOAA confrontato con la soglia di ogni destinazione —
          il Kp al quale l&apos;ovale aurorale raggiunge tipicamente quella latitudine
          (a Yellowknife bastano circa 0,5, a Reykjavík circa 2). La rampa è morbida: restare un
          po&apos; sotto soglia può comunque significare luci basse sull&apos;orizzonte nord.
        </p>
        <h2>Cielo sereno</h2>
        <p>
          Previsioni orarie delle nuvole: le nubi basse bloccano del tutto, quelle medie contano
          al 70% e i cirri sottili al 30%. Questo fattore uccide più notti aurorali di qualsiasi
          altro.
        </p>
        <h2>Luce lunare</h2>
        <p>
          Una luna piena sopra l&apos;orizzonte attenua il punteggio fino a un quarto. Non azzera
          mai una notte — gli spettacoli forti brillano dritti attraverso il chiaro di luna.
        </p>
        <h2>Il punteggio della notte</h2>
        <p>
          Ogni blocco di 3 ore della notte riceve il suo punteggio; il numero in evidenza della
          notte è il blocco migliore, perché una sola buona finestra è tutto ciò che ti serve. Il
          fattore più debole diventa la spiegazione in parole semplici — &quot;il problema sono
          le nuvole&quot; batte un numero misterioso.
        </p>
      </section>
      <section aria-labelledby="monthly-heading">
        <h2 id="monthly-heading">Probabilità mensili</h2>
        <p>
          Le pagine sul periodo migliore moltiplicano due probabilità indipendenti e specifiche
          per destinazione: la quota di giorni di ogni mese del calendario con attività
          geomagnetica sopra la soglia locale (dalle registrazioni Kp del GFZ Potsdam,
          1996–2025 — circa 2,7 cicli solari, così nessuna singola fase di ciclo distorce un
          mese), e la quota di notti che offrono almeno un&apos;ora di buio con meno del 40% di
          nuvole (rianalisi oraria, 2015–2024). I mesi senza oscurità astronomica sono zero per
          definizione.
        </p>
      </section>
      <section aria-labelledby="limits-heading">
        <h2 id="limits-heading">Limiti dichiarati</h2>
        <p>
          Le previsioni Kp sono dettagliate solo per circa tre giorni; le notti dalla quarta alla
          settima si appoggiano alla grossolana prospettiva a 27 giorni della NOAA e sono
          etichettate di conseguenza. Le sottotempeste — le raffiche che dipingono davvero il
          cielo — non sono prevedibili con ore di anticipo da nessuno. Tratta un punteggio alto
          come &quot;stai fuori e guarda&quot;, non come una garanzia, e un punteggio basso come
          &quot;dormi sereno&quot;, non come un divieto.
        </p>
        <h2>Fonti dei dati</h2>
        <p>
          Previsione Kp e prospettiva a 27 giorni: <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">NOAA Space Weather
          Prediction Center</a>. Kp storico: <a href="https://kp.gfz.de/" target="_blank" rel="noopener">GFZ German Research
          Centre for Geosciences</a>. Nuvole e meteo, attuali e storici:{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>. Le posizioni di sole e luna sono
          calcolate astronomicamente.
        </p>
      </section>
    </>
  );
}
