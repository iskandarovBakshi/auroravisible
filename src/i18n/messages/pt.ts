import type { Messages } from '@/i18n/types';
import { SITE_FAQ_PT } from './faq-pt';

export const pt: Messages = {
  ui: {
    navHome: 'Início',    navStorm: 'Monitor de tempestades',
    navMethodology: 'Como os índices funcionam',
    navFaq: 'FAQ',
    navAbout: 'Sobre',
    navPrivacy: 'Privacidade',
    navTerms: 'Termos',
    footerCredits: {
      spaceWeatherFrom: 'Clima espacial de',
      and: 'e',
      weatherBy: 'Meteorologia de',
      tail: 'Os índices são estimativas honestas, não promessas — o céu faz o que quer.',
    },
    footerCommission:
      'Alguns links de tours podem render comissão, sem custo para você; eles nunca influenciam um índice.',
    trustpilot: 'Avalie-nos no Trustpilot',
    languageSwitcher: 'Idioma',
    footerBestTimeHeading: 'Melhor época para ir',
    footerAllDestinations: 'Todos os destinos',
    navDestinations: 'Destinos',
    tabs: { home: 'Início', destinations: 'Lugares', storm: 'Tempestade', methodology: 'Notas', faq: 'FAQ' },
  },
  limiting: {
    darkness: 'O céu nunca escurece de verdade',
    geomagnetic: 'O Sol está quieto — falta atividade geomagnética',
    sky: 'As nuvens são o problema',
    moon: 'Uma lua brilhante está ofuscando os detalhes fracos',
    none: 'As condições estão a seu favor',
  },
  factors: {
    names: {
      darkness: 'Céu escuro',
      geomagnetic: 'Atividade solar',
      sky: 'Céu limpo',
      moon: 'Céu sem lua',
    },
    explainers: {
      darkness:
        'O quanto o céu escurece no melhor momento desta noite — o Sol precisa ficar bem abaixo do horizonte. O sol da meia-noite derruba este fator a zero; a noite polar o mantém em 100%.',
      geomagnetic:
        'A atividade geomagnética prevista (Kp) comparada com o que este lugar precisa para aurora no zênite. Barra cheia significa que o oval deve alcançar você.',
      sky: 'Quanto céu as nuvens deixam aberto. Nuvens baixas bloqueiam a vista por completo; cirros finos e altos só a suavizam.',
      moon: 'O quanto a lua deixa de atrapalhar. 100% significa que ela está abaixo do horizonte ou fraca. Uma lua brilhante acima do horizonte ofusca os detalhes fracos, mas nunca esconde um show forte.',
    },
    weakSpot: '— o ponto fraco desta noite',
  },
  verdict: {
    headline: (name, label) => `${name} esta noite: ${label}`,
    hourByHour: 'Esta noite, hora a hora (horário local)',
    bestWindow: (window) => `Melhor janela: ${window}`,
    factorsAt: (hhmm) => `Às ${hhmm}, o melhor momento da noite`,
    updated: (hhmm) => `Previsão montada às ${hhmm}. Atualiza a cada 30 minutos.`,
    blockTitle: (hhmm, score, kp) => `${hhmm} local — índice ${score}, Kp ${kp}`,
  },
  board: {
    bestWindowTonight: (window) => `Melhor por volta das ${window} esta noite`,
    bestWindowOvernight: (window, date) => `Melhor por volta das ${window}, na madrugada de ${date}`,
    unavailable: 'Previsão indisponível',
    mostVisited: 'O mais visitado',
    prev: 'Destino anterior',
    next: 'Próximo destino',
  },
  strip: { tonight: 'Esta noite', roughEstimate: 'estimativa aproximada' },
  weather: {
    temp: 'Temperatura do ar',
    wind: 'Vento',
    cloudNow: 'Nebulosidade agora',
    clearingAt: (hhmm) => `Nublado agora, deve abrir por volta das ${hhmm}.`,
  },
  banner: {
    kpDown:
      'O serviço de clima espacial da NOAA não está respondendo, então os índices não podem ser calculados agora. Volte em breve.',
    cloudDown:
      'A previsão de nuvens está temporariamente indisponível — os índices assumem céu limpo até ela voltar.',
  },
  home: {
    title: 'Onde o céu está colaborando esta noite',
    intro:
      'As chances de aurora desta noite em Tromsø, Abisko, Rovaniemi, Reykjavík, Fairbanks e outros destinos, calculadas a partir de escuridão, atividade solar, nuvens e luar. Atualizado a cada 30 minutos.',
    allDestinations: (n) => `Todos os ${n} destinos`,
    bookHeading: 'Quando você deveria reservar?',
    bookIntro:
      'A previsão desta noite só importa quando você já está lá. Para escolher quando ir, aqui está o melhor mês de cada destino — a fração de noites com uma janela real de observação, calculada com 30 anos de registros geomagnéticos e 10 anos de histórico local de nuvens.',
    compareLine: {
      pre: 'Em dúvida entre dois lugares? Compare-os frente a frente — ',
      mid: ', ',
      post: ', ou qualquer par a partir da página de um destino.',
    },
    outlookHeading: 'Atividade solar: as próximas 4 semanas',
    faqHeading: 'Antes de planejar',
    faqMore: {
      pre: 'Mais respostas como estas — luar, câmeras de celular, se os tours valem a pena — na ',
      link: 'FAQ completa',
    },
    fullYear: 'ano completo',
  },
  dest: {
    weekHeading: 'As próximas sete noites',
    weekNote: (name) => ({
      pre: 'As três primeiras noites usam a previsão Kp detalhada da NOAA. Depois disso, os índices se apoiam no panorama de 27 dias, mais grosseiro — trate-os como tendência, não promessa. Planejando com mais antecedência? Veja ',
      link: `a melhor época do ano para ${name}`,
      post: '.',
    }),
    conditionsHeading: 'Condições agora',
    spotsHeading: 'De onde observar',
    webcamsHeading: 'Confira o céu você mesmo',
    webcamsIntro: (name) => `Câmeras ao vivo perto de ${name}:`,
    toursHeading: 'Caçadas guiadas',
    toursIntro:
      'Em noites duvidosas, um guia local que dirige na direção do céu limpo vence ficar parado. Estas são opções bem avaliadas:',
    compareHeading: (name) => `Como ${name} se compara?`,
    faqHeading: 'Perguntas frequentes',
    noForecastTitle: (name) => `${name}: sem previsão agora`,
    noForecastBody:
      'O serviço de clima espacial não está respondendo, então o índice desta noite não pode ser calculado. O resto desta página continua funcionando.',
    vs: 'vs',
    compareHintTail: (ownName, ownPct, month, monthPct) =>
      `contra ${ownPct}% de noites da temporada em ${ownName} — pico em ${month} (${monthPct}%)`,
  },
  destinations: {
    monthMatrixHeading: 'Planeje por mês',
    monthMatrixIntro: 'Cada mês com escuridão real, com a parcela de noites que oferecem uma janela de observação.',
    title: 'Todos os destinos, esta noite',
    intro: (n) =>
      `O quadro completo — todos os ${n} lugares que este site cobre, os mais visitados primeiro, cada um com o índice de visibilidade desta noite. Cada um leva à sua previsão ao vivo, pontos de observação, webcams e probabilidades mês a mês.`,
  },
  bestTime: {
    title: (name) => `A melhor época para ver a aurora boreal em ${name}`,
    intro: (name, kpFrom, kpTo, cloudFrom, cloudTo) =>
      `Cada barra é a fração de noites que ofereceram uma janela real de observação — atividade geomagnética acima do limiar local e pelo menos uma hora escura com céu majoritariamente limpo. Calculado com registros Kp de ${kpFrom}–${kpTo} (GFZ Potsdam) e histórico horário de nuvens de ${cloudFrom}–${cloudTo} para ${name} em si — não médias árticas genéricas.`,
    howToRead: 'Como ler isto',
    topMonthsHeading: 'Os três meses para mirar',
    monthItem: (odds) => `${odds}% das noites.`,
    describe: (dark, kpPct, clearPct) =>
      `Com cerca de ${dark} horas escuras por noite, a atividade geomagnética atinge níveis de observação em ${kpPct}% dos dias, e ${clearPct}% das noites oferecem uma janela de céu limpo.`,
    midnightSunNote:
      'O sol da meia-noite mantém o céu claro a noite inteira — nenhuma aurora é visível, faça o Sol o que fizer.',
    equinoxPara:
      'Dois padrões aparecem em todos os destinos de aurora: os meses em torno dos equinócios (março e setembro) são geomagneticamente mais quentes — o efeito Russell-McPherron — e o pleno inverno troca mais horas escuras por mais nuvens. O clima local decide o vencedor, e é por isso que o gráfico de cada destino é diferente.',
    backLine: {
      pre: 'Pronto para conferir as condições? Volte para ',
      link: (name) => `a previsão desta noite em ${name}`,
      post: '.',
    },
    monthsShortNote: 'sol da meia-noite',
  },
  monthPage: {
    h1: (name, month) => `Aurora boreal em ${name} em ${month}`,
    statWindow: 'das noites oferecem janela',
    statDark: 'de escuridão por noite',
    statKp: 'dos dias com atividade solar suficiente',
    statClear: 'das noites com uma hora de céu limpo',
    yearHeading: (month) => `${month} frente ao resto do ano`,
    elsewhereHeading: (month) => `${month} em outros destinos de aurora`,
    midnightSun: 'sol da meia-noite',
    pctOfNights: (odds) => `${odds}% das noites`,
    sourcesLine: (kpFrom, kpTo, cloudFrom, cloudTo, name) => ({
      pre: `Os números vêm de registros Kp de ${kpFrom}–${kpTo} (GFZ Potsdam) e do histórico horário de nuvens de ${cloudFrom}–${cloudTo} para ${name} em si — o método completo está na `,
      methodologyLink: 'página de metodologia',
      mid: '. Viajando em breve? Confira ',
      forecastLink: (n) => `a previsão ao vivo desta noite em ${n}`,
      post: '.',
    }),
    prevNext: (month, name) => `${month} em ${name}`,
    fullYearOverview: 'visão do ano completo',
  },
  monthCopy: {
    headlineImpossible: (name, month) =>
      `Não — o sol da meia-noite mantém o céu de ${name} claro durante todo o mês de ${month}.`,
    headlineExcellent: (name, month, odds) =>
      `${name} em ${month} é uma das suas melhores apostas: janela real de observação em ${odds}% das noites.`,
    headlineGood: (name, month, odds) =>
      `${name} em ${month} é uma escolha sólida: janela real de observação em ${odds}% das noites.`,
    headlineFair: (name, month, odds) =>
      `${name} em ${month} oferece janela de observação em ${odds}% das noites — possível, com paciência.`,
    headlinePoor: (name, month, odds) =>
      `${name} em ${month} é um tiro no escuro: janela em apenas ${odds}% das noites.`,
    impossiblePara1: (name, month) =>
      `Na latitude de ${name}, o Sol nunca desce o suficiente abaixo do horizonte em ${month} para o céu escurecer de verdade. A aurora pode muito bem estar acontecendo lá em cima — você só não consegue vê-la contra um céu claro.`,
    impossiblePara2: (month) =>
      `Se as suas datas estão fixas em ${month}, nenhum ponto de observação ou tour vence a física. Mova a viagem para as bordas da temporada — final de agosto, no mínimo, ou a primavera antes de a luz voltar.`,
    numbersPara: (month, name, dark, kpPct, clearPct) =>
      `Os números por trás disso: as noites de ${month} em ${name} têm em média cerca de ${dark} ${dark === 1 ? 'hora escura' : 'horas escuras'}, a atividade geomagnética atinge níveis locais de observação em ${kpPct}% dos dias, e ${clearPct}% das noites oferecem pelo menos uma hora razoavelmente limpa depois de escurecer.`,
    cloudsLimiter: (month) =>
      `O próprio céu é o principal obstáculo em ${month} — as nuvens estragam mais noites do que um Sol quieto. Reserve noites extras e esteja pronto para dirigir na direção de qualquer brecha que a previsão de nuvens mostrar.`,
    kpLimiter: (month) =>
      `A atividade geomagnética é o limitador aqui: em muitos dias de ${month}, o Sol simplesmente fica quieto demais para esta latitude. Acompanhe a previsão Kp de 3 dias e planeje noites flexíveis em torno dos dias ativos.`,
    luckLimiter: (month) =>
      `Nem as nuvens nem a atividade solar dominam — os fracassos de ${month} costumam ser azar de uma noite só. Várias noites seguidas são o seguro honesto.`,
    equinoxPara: (month) =>
      `${month} também se beneficia do efeito dos equinócios: perto deles, o campo magnético da Terra se acopla com mais eficiência ao vento solar (o efeito Russell-McPherron), e 30 anos de registros mostram sensivelmente mais dias ativos do que no pleno inverno.`,
  },
  compare: {
    title: (a, b) => `${a} ou ${b} para ver a aurora boreal: qual você deveria reservar?`,
    h1: (a, b) => `${a} vs ${b} para a aurora boreal`,
    verdictTie: (a, aPct, b, bPct) =>
      `Em números brutos, é quase um empate — ${a} tem em média ${aPct}% das noites ao longo da temporada, ${b} ${bPct}%. Escolha por logística, paisagem e preço, não por estatística.`,
    verdictWinner: (winner, wPct, loser, lPct, month, monthPct) =>
      `${winner} vence nos números: janela de observação em ${wPct}% das noites da temporada contra ${lPct}% de ${loser}, com pico em ${month} a ${monthPct}%.`,
    monthByMonth: 'Mês a mês',
    twoTrips: 'Duas viagens diferentes',
    tonightLink: 'Previsão desta noite',
    bestTimeLink: 'melhor época para ir',
    moreHeading: 'Mais comparações',
    table: {
      country: 'País',
      kpNeeded: 'Atividade solar necessária (limiar Kp — quanto menor, melhor)',
      seasonLength: 'Duração da temporada (meses com céu escuro)',
      bestMonth: 'Melhor mês',
      seasonAvg: 'Noites de observação na média da temporada',
      clearShare: 'Fração de noites limpas ao longo da temporada',
    },
  },
  storm: {
    title: 'Monitor de tempestades geomagnéticas: há tempestade de aurora esta noite?',
    description:
      'Índice Kp ao vivo e nível de tempestade da escala G da NOAA agora, a previsão geomagnética dos próximos três dias e os dias ativos do panorama de 27 dias — com limites honestos.',
    navLabel: 'Monitor de tempestades',
    kpNow: (kind) => `${kind} · índice planetário agora`,
    feedDown: 'serviço de clima espacial indisponível',
    yesHeadline: (level, name) => ({
      pre: 'Sim — uma ',
      levelText: `${name.toLowerCase()} ${level}`,
      post: ' está em andamento',
    }),
    noHeadline: 'Nenhuma tempestade geomagnética agora',
    unknownHeadline: 'Situação de tempestades desconhecida agora',
    yesPara:
      'A aurora está mais brilhante e mais longe dos polos do que o habitual esta noite. Nuvens e escuridão ainda decidem o que você realmente vê — confira o seu destino abaixo.',
    noPara:
      'Condições quietas a instáveis. Os destinos árticos sob o oval auroral ainda podem ter bons shows — tempestades são um bônus, não um requisito.',
    allScoresLink: (count) => `Os índices desta noite para os ${count} destinos`,
    next3Heading: 'Os próximos três dias',
    outlookHeading: 'Índice Kp: o panorama de 27 dias',
    scaleHeading: 'A escala G, traduzida',
    scaleCols: { level: 'Nível', kp: 'Kp', meaning: 'O que significa para quem caça auroras' },
    gNames: {
      G0: 'Sem tempestade',
      G1: 'Tempestade menor',
      G2: 'Tempestade moderada',
      G3: 'Tempestade forte',
      G4: 'Tempestade severa',
      G5: 'Tempestade extrema',
    },
    gMeanings: {
      G0: 'Quieto a instável. Os destinos sob o oval auroral ainda podem ter bons shows.',
      G1: 'Shows árticos mais brilhantes; brilho no horizonte da Escócia e do norte dos EUA.',
      G2: 'Shows fortes no zênite no Ártico; visível pela Escandinávia e pelo Canadá.',
      G3: 'A aurora alcança a Europa central e o centro dos EUA em noites limpas.',
      G4: 'Raro — shows bem dentro das latitudes médias; o céu ártico pode saturar as câmeras.',
      G5: 'Eventos históricos (Carrington, maio de 2024): aurora em latitudes tropicais.',
    },
    faqHeading: 'Perguntas sobre tempestades',
    faq: [
      {
        q: 'Uma tempestade geomagnética garante que eu vou ver a aurora?',
        a: 'Não. Uma tempestade torna a aurora mais brilhante e a empurra para mais longe dos polos, mas nuvens, luz do dia e o sol da meia-noite vetam tudo. Confira a página do seu destino — o índice já combina a tempestade com as condições locais do céu.',
      },
      {
        q: 'Até onde ao sul uma tempestade pode tornar a aurora visível?',
        a: 'Em linhas gerais: G1 alcança o extremo norte dos EUA e a Escócia no horizonte; G3 pode chegar ao centro dos EUA e à Alemanha; um raro G4–G5 já iluminou céus tão ao sul quanto a Espanha e o Texas. Shows no zênite continuam pertencendo aos destinos árticos.',
      },
      {
        q: 'Com quanta antecedência as tempestades são previsíveis?',
        a: 'Cerca de três dias com habilidade real — o tempo que o vento solar leva para chegar depois de uma erupção. O panorama de 27 dias só projeta a rotação do Sol; trate os dias ativos dele como um alerta, nunca uma promessa.',
      },
    ],
    methodologyLine: {
      pre: 'Como o resto da previsão funciona — escuridão, nuvens, luar — está na ',
      link: 'página de metodologia',
      post: '.',
    },
    bandLegend: {
      storm: 'Kp 5+ Chance alta',
      active: 'Kp 3-4 Chance boa',
      quiet: 'Kp 1-2 Chance baixa',
    },
    bandMeaning: {
      storm:
        'Vigília de tempestade: aurora provavelmente mais forte e mais ao sul. Confira de novo a previsão de 3 dias quando esta data se aproximar.',
      active: 'Atividade decente — bons shows sob o oval auroral se o céu colaborar.',
      quiet: 'Sol quieto. Os destinos árticos sob o oval ainda podem entregar.',
    },
    barTooltip: (date, kp, level) => `${date}: Kp máx ${kp} (${level})`,
    dayAria: (date, kp, explain) => `${date}: Kp máx ${kp}. ${explain}`,
    dayExplain: (level, name, meaning) => `${level} — ${name}: ${meaning}`,
  },
  faqPage: {
    title: 'Perguntas sobre a aurora boreal, respondidas com honestidade',
    description:
      'Qual Kp você realmente precisa? A lua cheia estraga tudo? Seu celular consegue captar? Respostas diretas às perguntas que toda viagem de aurora levanta.',
    h1: 'Perguntas de aurora, respostas honestas',
    intro: {
      pre: 'As perguntas gerais que toda viagem para ver a aurora boreal levanta. Para dúvidas sobre um lugar específico — limiares, temporadas, onde ficar — cada ',
      link: 'página de destino',
      post: ' tem a sua própria seção.',
    },
    items: SITE_FAQ_PT,
  },
  stormNight: {
    title: (kp, date) => `Kp ${kp} em ${date}: onde se via a aurora boreal?`,
    description: (kp, level, date) => `A atividade geomagnética em ${date} atingiu Kp ${kp} (${level}). Veja que destinos tiveram a aurora por cima, baixa no horizonte ou fora de alcance.`,
    h1Past: (kp, date) => `Kp ${kp} em ${date}: onde se podia ver?`,
    h1Today: (kp) => `Kp ${kp} esta noite: onde se pode ver?`,
    h1Upcoming: (kp, date) => `Kp ${kp} previsto para ${date}: onde se poderá ver?`,
    leadMeasured: 'Kp medido pelo GFZ Potsdam, em blocos de 3 horas (UTC).',
    leadForecast: 'Em parte é uma previsão da NOAA SWPC: as tempestades chegam muitas vezes mais cedo, mais tarde ou mais fracas do que o previsto, por isso volte a verificar na própria noite.',
    quietLead: 'Não houve tempestade geomagnética nesta data: o Kp ficou abaixo de 5.',
    timelineHeading: 'O Kp ao longo do dia (UTC)',
    forecastTag: 'previsão',
    reachHeading: 'Até onde chegou a aurora',
    reach: { visible: 'Visível', horizon: 'Baixa no horizonte', none: 'Fora de alcance' },
    needsKp: (kp) => `Precisa de Kp ${kp}`,
    reachNote: 'Aqui compara-se o Kp máximo do dia com o limiar de cada destino. As nuvens, a luz do dia e a hora do pico continuam a decidir o que realmente se viu.',
    liveLink: 'Monitor de tempestades em tempo real e previsão a 27 dias',
    archiveHeading: 'Noites de tempestade recentes',
    archiveNote: 'Dias do último ano em que o Kp chegou a 5 (tempestade G1) ou mais.',
    tonightLink: (kp) => `Kp ${kp} hoje: onde se vê? →`,
  },
  pageFaq: {
    monthOddsQ: (name, month) => `Quais são as probabilidades de ver a aurora boreal em ${name} em ${month}?`,
    monthElsewhereQ: (month) => `Onde estão as melhores probabilidades de ver a aurora em ${month}?`,
    monthElsewhereA: (month, list) => `Entre os outros destinos que acompanhamos, as melhores probabilidades em ${month} estão em ${list} (percentagem de noites com uma verdadeira janela de observação).`,
    bestTimeQ: (name) => `Qual é a melhor altura para ver a aurora boreal em ${name}?`,
    bestTimeA: (name, month, odds) => `${month} é o melhor mês em ${name}: em média, ${odds}% das noites oferecem uma verdadeira janela de observação, com base em décadas de registos geomagnéticos e dez anos de histórico de nuvens.`,
    seasonQ: (name) => `Em que meses se pode ver a aurora em ${name}?`,
    seasonA: (name, from, to, months) => `A época da aurora em ${name} vai de ${from} a ${to}, cerca de ${months} meses com escuridão suficiente. Fora dela, o céu nunca fica escuro o bastante.`,
    seasonAllYearA: (name) => `${name} tem escuridão suficiente para a aurora em todos os meses do ano, embora as probabilidades mudem muito com as estações.`,
    compareQ: (a, b) => `${a} ou ${b}: qual é melhor para a aurora boreal?`,
  },
  meta: {
    siteTitle: 'A aurora está visível? Previsão da aurora boreal para esta noite',
    siteDescription:
      'Uma resposta clara a uma pergunta: você vai ver a aurora boreal esta noite? Índices de visibilidade ao vivo e probabilidades mês a mês para os melhores destinos de aurora do mundo.',
    destTitle: (name) => `A aurora está visível em ${name} esta noite? Previsão ao vivo`,
    destDescription: (name, country) =>
      `Índice de visibilidade da aurora boreal ao vivo para ${name}, ${country}: escuridão, atividade solar, nebulosidade e luar combinados na resposta desta noite, mais um panorama de 7 noites.`,
    bestTimeTitle: (name, year) =>
      `Melhor época para ver a aurora boreal em ${name} (probabilidades mês a mês ${year})`,
    bestTimeDescription: (name, kpFrom, kpTo) =>
      `Qual mês dá a melhor chance de aurora em ${name}? Probabilidades dos 12 meses, calculadas com registros geomagnéticos de ${kpFrom}–${kpTo} e dez anos de histórico de nuvens.`,
    monthTitle: (name, month, oddsPart) => `Aurora boreal em ${name} em ${month}: ${oddsPart}`,
    monthOddsPart: (odds) => `${odds}% das noites`,
    monthOddsFallback: 'Probabilidades reais',
    monthDescription: (name, month, kpFrom, kpTo) =>
      `Dá para ver a aurora em ${name} em ${month}? Probabilidades honestas de registros geomagnéticos de ${kpFrom}–${kpTo} e dez anos de histórico local de nuvens: horas escuras, chances de céu limpo e o que realmente limita o mês.`,
    destinationsTitle: 'Todos os destinos de aurora: a previsão desta noite',
    destinationsDescription:
      'Cada destino que este site cobre — Tromsø, Abisko, Levi, Lofoten, Rovaniemi, Reykjavík, Fairbanks e Yellowknife — cada um com o índice de visibilidade da aurora boreal desta noite.',
  },
  notFound: {
    title: 'Esta página está no escuro',
    body: { pre: 'Nada vive neste endereço. Tente o ', link: 'quadro desta noite', post: ' — ele lista todos os destinos que este site cobre.' },
  },
  maps: {
    ovalHeading: 'Onde a aurora está agora',
    ovalCredit: (t) => `Previsão de auroras ao vivo da NOAA, válida para ${t} UTC.`,
    ovalAria: 'Mapa do Ártico visto de cima do Polo Norte, mostrando o oval auroral atual e os destinos.',
    skyHeading: (name) => `Mapa de nuvens desta noite em torno de ${name}`,
    skyIntro: 'Escuro significa céu limpo; névoa branca significa nuvens. Deslize pelas horas escuras da noite para ver para onde as aberturas se movem e confira a nebulosidade em cada mirante numerado. É a mesma medida de nuvens da pontuação: nuvens altas e finas contam menos que as baixas.',
    sliderLabel: 'Hora local',
    legendClear: 'Limpo',
    legendOvercast: 'Encoberto',
    skyAria: (name) => `Mapa de previsão de nuvens em torno de ${name} com mirantes numerados`,
    spotTonight: (pct, hhmm) => `Esta noite: ${pct}% de nuvens em média, mais limpo por volta das ${hhmm}`,
    skyCredit: 'Nuvens: modelos de previsão Open-Meteo · Litoral: Natural Earth',
    ovalSubtitle: 'Oval auroral ao vivo, com as nuvens desta noite em cada destino',
    markerCloud: (name, pct) => `${name}: ${pct}% de nuvens esta noite`,
    regions: {
      northAmerica: 'América do Norte',
      greenland: 'Groenlândia',
      europe: 'Europa',
      asia: 'Ásia',
      arcticCircle: 'Círculo Polar',
    },
  },
  glossary: {
    kp: 'O Kp mede o quanto o campo magnético da Terra está agitado, de 0 (calmo) a 9 (tempestade severa). Quanto mais alto, mais longe do polo a aurora aparece.',
    ovalLegend: { aurora: 'Aurora agora (mais brilho = mais forte)', daylight: 'Luz do dia', clear: 'Céu limpo esta noite', partly: 'Algumas nuvens', cloudy: 'Nublado' },
  },
};
