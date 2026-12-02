import { TOURS_VISIBLE } from '@/lib/config';

export const META_DE = {
  title: 'Über uns',
  description: 'Wer hinter Aurora Visible steht und warum es diese Seite gibt.',
};

export function AboutDe() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">Über diese Seite</h1>
      <p>
        Polarlicht-Apps sind für Weltraumwetter-Fans gebaut: Kp-Indizes,
        Sonnenwind-Geschwindigkeiten, Magnetometer-Kurven. Reisende stellen eine einfachere Frage
        — <em>werde ich es wirklich sehen?</em> — und die ehrliche Antwort hängt genauso an
        Wolken, Dunkelheit und Mond wie an der Sonne. Diese Seite existiert, um genau diese eine
        Frage klar zu beantworten — für die Orte, zu denen Menschen tatsächlich fliegen.
      </p>
      <p>
        Gebaut und betrieben von einer Person. Die Scores werden aus öffentlichen Daten von NOAA,
        GFZ und Open-Meteo berechnet, mit einer Formel, die vollständig auf der{' '}
        <a href="/de/methodology">Methodik-Seite</a> dokumentiert ist.
        {TOURS_VISIBLE &&
          ' Manche Tour-Links können eine Provision einbringen; sie werden nach Bewertungen und Nutzen ausgewählt und verschieben nie einen Score.'}
      </p>
      <p>
        Eine Nacht erlebt, in der Score und Himmel nicht zusammenpassten? Genau dieses Feedback
        verbessert die Kalibrierung — die Konstanten der Formel sind öffentlich und werden an
        echten Nächten nachjustiert.
      </p>
    </section>
  );
}
