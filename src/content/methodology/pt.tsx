export const META_PT = {
  title: 'Como os índices funcionam',
  description:
    'A fórmula completa por trás de cada índice de visibilidade de aurora deste site: escuridão, atividade geomagnética, nebulosidade e luar — com fontes de dados e limites honestos.',
};

export function MethodologyPt() {
  return (
    <>
      <section aria-labelledby="method-heading">
        <h1 id="method-heading">Como os índices funcionam</h1>
        <p>
          Cada índice deste site sai de uma única fórmula transparente — sem aprendizado de
          máquina, sem pesos ocultos, nada que você não pudesse recalcular por conta própria.
          Quatro condições precisam cooperar para você ver a aurora, então o índice multiplica
          quatro fatores, cada um escalado de 0 a 1:
        </p>
        <h2>Céu escuro</h2>
        <p>
          Valor cheio quando o Sol está 10° ou mais abaixo do horizonte; zero quando ele fica a
          menos de 4° abaixo. Nos meses de sol da meia-noite este fator é zero a noite inteira —
          é por isso que meses inteiros de verão pontuam 0%, faça o Sol o que fizer.
        </p>
        <h2>Atividade solar</h2>
        <p>
          O índice Kp previsto pela NOAA comparado com o limiar de cada destino — o Kp com que o
          oval auroral tipicamente alcança aquela latitude (Yellowknife precisa de cerca de 0,5;
          Reykjavík, de cerca de 2). A rampa é suave: ficar um pouco abaixo do limiar ainda pode
          significar luzes baixas no horizonte norte.
        </p>
        <h2>Céu limpo</h2>
        <p>
          Previsões de nuvens hora a hora: as nuvens baixas bloqueiam por completo, as de nível
          médio contam 70% e os cirros finos, 30%. Este fator mata mais noites de aurora do que
          qualquer outro.
        </p>
        <h2>Luar</h2>
        <p>
          Uma lua cheia acima do horizonte reduz o índice em até um quarto. Ela nunca zera uma
          noite — shows fortes brilham direto através do luar.
        </p>
        <h2>O índice da noite</h2>
        <p>
          Cada bloco de 3 horas da noite recebe o próprio índice; o número principal da noite é
          o do melhor bloco, porque uma boa janela é tudo de que você precisa. O fator mais fraco
          vira a explicação em linguagem simples — &quot;as nuvens são o problema&quot; vence
          qualquer número misterioso.
        </p>
      </section>
      <section aria-labelledby="monthly-heading">
        <h2 id="monthly-heading">Probabilidades mensais</h2>
        <p>
          As páginas de melhor época multiplicam duas probabilidades independentes e específicas
          de cada destino: a fração de dias de cada mês do calendário com atividade geomagnética
          acima do limiar local (do registro Kp do GFZ Potsdam, 1996–2025 — cerca de 2,7 ciclos
          solares, de modo que nenhuma fase isolada do ciclo distorce um mês) e a fração de
          noites que oferecem pelo menos uma hora escura com menos de 40% de nuvens (reanálise
          horária, 2015–2024). Meses sem escuridão astronômica são zero por definição.
        </p>
      </section>
      <section aria-labelledby="limits-heading">
        <h2 id="limits-heading">Limites honestos</h2>
        <p>
          As previsões Kp só são detalhadas até cerca de três dias; as noites quatro a sete se
          apoiam no panorama grosseiro de 27 dias da NOAA e são rotuladas como tal. Subtempestades
          — as explosões que de fato pintam o céu — não são previsíveis com horas de antecedência
          por ninguém. Trate um índice alto como &quot;esteja lá fora olhando&quot;, não como
          garantia, e um índice baixo como &quot;durma tranquilo&quot;, não como proibição.
        </p>
        <h2>Fontes de dados</h2>
        <p>
          Previsão Kp e panorama de 27 dias:{' '}
          <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">
            NOAA Space Weather Prediction Center
          </a>
          . Kp histórico:{' '}
          <a href="https://kp.gfz.de/" target="_blank" rel="noopener">
            GFZ, Centro Alemão de Pesquisa em Geociências
          </a>
          . Nuvens e meteorologia, atuais e históricas:{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener">
            Open-Meteo
          </a>
          . As posições do Sol e da Lua são calculadas astronomicamente.
        </p>
      </section>
    </>
  );
}
