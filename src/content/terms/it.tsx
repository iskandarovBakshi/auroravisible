import { TOURS_VISIBLE } from '@/lib/config';

export const META_IT = {
  title: 'Termini di utilizzo',
  description: 'I termini che si applicano quando usi Aurora Visible.',
};

export function TermsIt() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">Termini di utilizzo</h1>
      <p>
        <em>In vigore dal 12 ottobre 2026.</em> Usando auroravisible.com accetti questi termini.
        Sono brevi, perché il sito è semplice: mostra stime di visibilità dell’aurora per
        destinazioni di viaggio.
      </p>

      <h2>Le previsioni sono stime, non promesse</h2>
      <p>
        Ogni punteggio, verdetto e grafico di questo sito è una stima probabilistica calcolata a
        partire da dati pubblici di meteorologia spaziale e meteo. L’aurora è per sua natura
        imprevedibile: un punteggio alto non garantisce che la vedrai, e un punteggio basso non
        garantisce che non la vedrai. Il modo in cui i punteggi vengono calcolati è documentato
        apertamente nella <a href="/it/methodology">pagina della metodologia</a>.
      </p>
      <p>
        Non considerare le previsioni come una consulenza professionale. Le decisioni che prendi
        sulla loro base — prenotare viaggi, tour o spostamenti a tuo rischio — sono solo tue, e
        non ci assumiamo alcuna responsabilità per costi, perdite o delusioni che ne derivino. Il
        sito e i suoi contenuti sono forniti «così come sono», senza garanzie di alcun tipo, e
        possono risultare in qualsiasi momento imprecisi, in ritardo o non disponibili.
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>Link di affiliazione</h2>
          <p>
            Alcuni link verso operatori turistici possono far guadagnare a questo sito una
            commissione, senza costi aggiuntivi per te. I tour vengono scelti in base alle recensioni
            e all’utilità, e le commissioni non influenzano mai un punteggio o un verdetto. Le
            prenotazioni avvengono interamente sulla piattaforma dell’operatore, secondo i suoi
            termini.
          </p>
        </>
      )}

      <h2>Fonti dei dati</h2>
      <p>
        I dati di meteorologia spaziale provengono da NOAA SWPC e GFZ Potsdam; i dati meteo da
        Open-Meteo. Questo sito non è affiliato a nessuno di loro né da loro approvato, e i loro
        dati restano soggetti ai rispettivi termini.
      </p>

      <h2>Contenuti</h2>
      <p>
        Il testo, il design e la presentazione dei punteggi del sito appartengono al suo gestore.
        Puoi inserire link a qualsiasi pagina e citare estratti ragionevoli con attribuzione; per
        favore non ripubblicare pagine intere e non fare scraping del sito a un ritmo che lo
        disturbi.
      </p>

      <h2>Modifiche e contatti</h2>
      <p>
        Questi termini possono essere aggiornati; la versione corrente si trova sempre a questo
        indirizzo. Domande:{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>. Vedi anche l’
        <a href="/it/privacy">informativa sulla privacy</a>.
      </p>
    </section>
  );
}
