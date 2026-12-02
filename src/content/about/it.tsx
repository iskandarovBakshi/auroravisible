import { TOURS_VISIBLE } from '@/lib/config';

export const META_IT = {
  title: 'Chi siamo',
  description: 'Chi gestisce Aurora Visible e perché esiste.',
};

export function AboutIt() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">Informazioni su questo sito</h1>
      <p>
        Le app sull&apos;aurora sono costruite per gli appassionati di meteorologia spaziale:
        indici Kp, velocità del vento solare, grafici dei magnetometri. Chi viaggia fa una
        domanda più semplice — <em>la vedrò davvero?</em> — e la risposta onesta dipende dalle
        nuvole, dal buio e dalla luna tanto quanto dal Sole. Questo sito esiste per rispondere a
        quell&apos;unica domanda in modo chiaro, per i posti verso cui la gente vola davvero.
      </p>
      <p>
        È costruito e gestito da una sola persona. I punteggi sono calcolati da dati pubblici di
        NOAA, GFZ e Open-Meteo con una formula documentata per intero sulla{' '}
        <a href="/it/methodology">pagina della metodologia</a>.
        {TOURS_VISIBLE &&
          ' Alcuni link ai tour possono fruttare una commissione; sono scelti per recensioni e utilità, e non spostano mai un punteggio.'}
      </p>
      <p>
        Hai trovato una notte in cui punteggio e cielo non erano d&apos;accordo? Quel feedback
        migliora davvero la calibrazione — le costanti della formula sono pubbliche e vengono
        messe a punto su notti reali.
      </p>
    </section>
  );
}
