import { TOURS_VISIBLE } from '@/lib/config';

export const META_PT = {
  title: 'Sobre',
  description: 'Quem está por trás do Aurora Visible e por que o site existe.',
};

export function AboutPt() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">Sobre este site</h1>
      <p>
        Os apps de aurora são feitos para entusiastas do clima espacial: índices Kp, velocidades
        do vento solar, gráficos de magnetômetro. Quem viaja faz uma pergunta mais simples —{' '}
        <em>eu vou realmente ver?</em> — e a resposta honesta depende tanto das nuvens, da
        escuridão e da lua quanto do Sol. Este site existe para responder a essa única pergunta
        com clareza, para os lugares aonde as pessoas de fato voam.
      </p>
      <p>
        Ele é construído e mantido por uma pessoa só. Os índices são calculados a partir de dados
        públicos da NOAA, do GFZ e do Open-Meteo, com uma fórmula documentada por completo na{' '}
        <a href="/pt/methodology">página de metodologia</a>.
        {TOURS_VISIBLE &&
          ' Alguns links de tours podem render comissão; eles são escolhidos pelas avaliações e pela utilidade, e nunca mexem num índice.'}
      </p>
      <p>
        Viu uma noite em que o índice e o céu discordaram? Esse retorno melhora de verdade a
        calibração — as constantes da fórmula são públicas e são ajustadas contra noites reais.
      </p>
    </section>
  );
}
