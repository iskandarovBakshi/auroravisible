import type { Messages } from '@/i18n/types';
import { SITE_FAQ_IT } from './faq-it';

export const it: Messages = {
  ui: {
    navHome: 'Home',    navStorm: 'Tracker tempeste',
    navMethodology: 'Come funzionano i punteggi',
    navFaq: 'FAQ',
    navAbout: 'Chi siamo',
    navPrivacy: 'Privacy',
    navTerms: 'Termini',
    footerCredits: {
      spaceWeatherFrom: 'Meteorologia spaziale da',
      and: 'e',
      weatherBy: 'Meteo di',
      tail: 'I punteggi sono stime oneste, non promesse — il cielo fa quello che vuole.',
    },
    footerCommission:
      'Alcuni link ai tour possono fruttarci una commissione senza alcun costo per te; non influenzano mai un punteggio.',
    trustpilot: 'Recensiscici su Trustpilot',
    languageSwitcher: 'Lingua',
    footerBestTimeHeading: 'Periodo migliore',
    footerAllDestinations: 'Tutte le destinazioni',
    navDestinations: 'Destinazioni',
    tabs: { home: 'Home', destinations: 'Luoghi', storm: 'Tempesta', methodology: 'Punteggi', faq: 'FAQ' },
  },
  limiting: {
    darkness: 'Il cielo non diventa mai davvero buio',
    geomagnetic: 'Il Sole è tranquillo — attività geomagnetica insufficiente',
    sky: 'Il problema sono le nuvole',
    moon: 'Una luna luminosa sta sbiadendo i dettagli più deboli',
    none: 'Le condizioni sono dalla tua parte',
  },
  factors: {
    names: {
      darkness: 'Cielo buio',
      geomagnetic: 'Attività solare',
      sky: 'Cielo sereno',
      moon: 'Cielo senza luna',
    },
    explainers: {
      darkness:
        "Quanto diventa buio il cielo nel momento migliore di stanotte — il sole deve trovarsi ben sotto l'orizzonte. Il sole di mezzanotte porta questo valore a zero, la notte polare lo tiene al 100%.",
      geomagnetic:
        "Attività geomagnetica prevista (Kp) confrontata con ciò che serve a questa località per un'aurora allo zenit. Barra piena significa che l'ovale dovrebbe raggiungerti.",
      sky: 'Quanta parte di cielo lasciano libera le nuvole. Le nubi basse bloccano completamente la vista; i cirri alti e sottili la attenuano soltanto.',
      moon: 'Quanto poco disturba la luna. 100% significa che è tramontata o debole. Una luna luminosa sopra l\'orizzonte sbiadisce i dettagli deboli, ma non nasconde mai uno spettacolo forte.',
    },
    weakSpot: '— il punto debole di stanotte',
  },
  verdict: {
    headline: (name, label) => `${name} stanotte: ${label}`,
    hourByHour: 'Stanotte, ora per ora (ora locale)',
    bestWindow: (window) => `Finestra migliore: ${window}`,
    factorsAt: (hhmm) => `Alle ${hhmm}, il momento migliore della notte`,
    updated: (hhmm) => `Previsione elaborata alle ${hhmm}. Si aggiorna ogni 30 minuti.`,
    blockTitle: (hhmm, score, kp) => `${hhmm} ora locale — punteggio ${score}, Kp ${kp}`,
  },
  board: {
    bestWindowTonight: (window) => `Momento migliore verso le ${window} stanotte`,
    bestWindowOvernight: (window, date) => `Momento migliore verso le ${window} nella notte sul ${date}`,
    unavailable: 'Previsione non disponibile',
    mostVisited: 'La più visitata',
    prev: 'Destinazione precedente',
    next: 'Destinazione successiva',
  },
  strip: { tonight: 'Stanotte', roughEstimate: 'stima approssimativa' },
  weather: {
    temp: "Temperatura dell'aria",
    wind: 'Vento',
    cloudNow: 'Copertura nuvolosa ora',
    clearingAt: (hhmm) => `Nuvoloso ora, schiarite previste verso le ${hhmm}.`,
  },
  banner: {
    kpDown:
      'Il feed di meteorologia spaziale della NOAA non risponde, quindi al momento i punteggi non possono essere calcolati. Riprova tra poco.',
    cloudDown:
      'La previsione delle nuvole è temporaneamente non disponibile — i punteggi presumono cielo sereno finché non torna.',
  },
  home: {
    title: 'Dove il cielo collabora stanotte',
    intro:
      'Le probabilità di aurora di stanotte a Tromsø, Abisko, Rovaniemi, Reykjavík, Fairbanks e altre mete, calcolate da oscurità, attività solare, nuvole e luce lunare. Aggiornato ogni 30 minuti.',
    allDestinations: (n) => `Tutte le ${n} destinazioni`,
    bookHeading: 'Quando conviene prenotare?',
    bookIntro:
      'La previsione di stanotte conta solo una volta che sei sul posto. Per scegliere quando partire, ecco il mese migliore di ogni destinazione — la quota di notti che offrono una vera finestra di osservazione, calcolata su 30 anni di registrazioni geomagnetiche e 10 anni di storico locale delle nuvole.',
    compareLine: {
      pre: 'Indeciso tra due posti? Confrontali testa a testa — ',
      mid: ', ',
      post: ', o qualsiasi coppia dalla pagina di una destinazione.',
    },
    outlookHeading: 'Attività solare: le prossime 4 settimane',
    faqHeading: 'Prima di pianificare',
    faqMore: {
      pre: 'Altre domande come queste — luce lunare, fotocamere dei telefoni, se i tour valgono la pena — nelle ',
      link: 'FAQ complete',
    },
    fullYear: 'anno intero',
  },
  dest: {
    weekHeading: 'Le prossime sette notti',
    weekNote: (name) => ({
      pre: 'Le prime tre notti usano la previsione Kp dettagliata della NOAA. Oltre, i punteggi si appoggiano alla più grossolana prospettiva a 27 giorni — trattali come una tendenza, non una promessa. Stai pianificando più in là? Vedi ',
      link: `il periodo migliore dell'anno per ${name}`,
      post: '.',
    }),
    conditionsHeading: 'Condizioni in questo momento',
    spotsHeading: 'Da dove osservare',
    webcamsHeading: 'Controlla il cielo con i tuoi occhi',
    webcamsIntro: (name) => `Webcam in diretta vicino a ${name}:`,
    toursHeading: 'Cacce guidate',
    toursIntro:
      'Nelle notti incerte una guida locale che può guidare verso il sereno batte lo stare fermi. Queste sono opzioni ben recensite:',
    compareHeading: (name) => `Come se la cava ${name} nel confronto?`,
    faqHeading: 'Domande frequenti',
    noForecastTitle: (name) => `${name}: nessuna previsione al momento`,
    noForecastBody:
      'Il feed di meteorologia spaziale non risponde, quindi il punteggio di stanotte non può essere calcolato. Il resto di questa pagina funziona comunque.',
    vs: 'vs',
    compareHintTail: (ownName, ownPct, month, monthPct) =>
      `contro il ${ownPct}% di notti in stagione di ${ownName} — picco in ${month} (${monthPct}%)`,
  },
  destinations: {
    monthMatrixHeading: 'Pianifica per mese',
    monthMatrixIntro: 'Ogni mese con vero buio, con la quota di notti che offrono una finestra di osservazione.',
    title: 'Tutte le destinazioni, stanotte',
    intro: (n) =>
      `Il quadro completo — tutti i ${n} luoghi coperti da questo sito, i più visitati per primi, ognuno con il punteggio di visibilità di stanotte. Ognuno rimanda alla sua previsione in diretta, ai punti di osservazione, alle webcam e alle probabilità mese per mese.`,
  },
  bestTime: {
    title: (name) => `Il periodo migliore per vedere l'aurora boreale a ${name}`,
    intro: (name, kpFrom, kpTo, cloudFrom, cloudTo) =>
      `Ogni barra è la quota di notti che hanno offerto una vera finestra di osservazione — attività geomagnetica sopra la soglia locale e almeno un'ora di buio con cielo in gran parte sereno. Calcolata su registrazioni Kp ${kpFrom}–${kpTo} (GFZ Potsdam) e sullo storico orario delle nuvole ${cloudFrom}–${cloudTo} proprio di ${name} — non su generiche medie artiche.`,
    howToRead: 'Come leggere il grafico',
    topMonthsHeading: 'I tre mesi su cui puntare',
    monthItem: (odds) => `${odds}% delle notti.`,
    describe: (dark, kpPct, clearPct) =>
      `Con circa ${dark} ore di buio a notte, l'attività geomagnetica raggiunge livelli di osservazione nel ${kpPct}% dei giorni e il ${clearPct}% delle notti offre una finestra di sereno.`,
    midnightSunNote:
      'Il sole di mezzanotte tiene il cielo luminoso tutta la notte — nessuna aurora è visibile, qualunque cosa faccia il Sole.',
    equinoxPara:
      "Due schemi ricorrono in ogni destinazione aurorale: i mesi attorno agli equinozi (marzo e settembre) sono geomagneticamente più caldi — l'effetto Russell-McPherron — e il pieno inverno scambia più ore di buio con più nuvole. A decidere il vincitore è il clima locale, ed è per questo che il grafico di ogni destinazione è diverso.",
    backLine: {
      pre: 'Pronto a controllare le condizioni? Torna alla ',
      link: (name) => `previsione di stanotte per ${name}`,
      post: '.',
    },
    monthsShortNote: 'sole di mezzanotte',
  },
  monthPage: {
    h1: (name, month) => `Aurora boreale a ${name} in ${month}`,
    statWindow: 'delle notti offre una finestra',
    statDark: 'di buio per notte',
    statKp: 'dei giorni con attività solare sufficiente',
    statClear: "delle notti con un'ora di sereno",
    yearHeading: (month) => `${month} rispetto al resto dell'anno`,
    elsewhereHeading: (month) => `${month} nelle altre destinazioni per l’aurora`,
    midnightSun: 'sole di mezzanotte',
    pctOfNights: (odds) => `${odds}% delle notti`,
    sourcesLine: (kpFrom, kpTo, cloudFrom, cloudTo, name) => ({
      pre: `I numeri vengono da registrazioni Kp ${kpFrom}–${kpTo} (GFZ Potsdam) e dallo storico orario delle nuvole ${cloudFrom}–${cloudTo} proprio di ${name} — il metodo completo è sulla `,
      methodologyLink: 'pagina della metodologia',
      mid: '. Parti a breve? Controlla ',
      forecastLink: (n) => `la previsione in diretta di stanotte per ${n}`,
      post: '.',
    }),
    prevNext: (month, name) => `${month} a ${name}`,
    fullYearOverview: "panoramica dell'anno intero",
  },
  monthCopy: {
    headlineImpossible: (name, month) =>
      `No — il sole di mezzanotte tiene luminoso il cielo di ${name} per tutto ${month}.`,
    headlineExcellent: (name, month, odds) =>
      `${name} in ${month} è una delle sue scommesse migliori: una vera finestra di osservazione nel ${odds}% delle notti.`,
    headlineGood: (name, month, odds) =>
      `${name} in ${month} è una scelta solida: una vera finestra di osservazione nel ${odds}% delle notti.`,
    headlineFair: (name, month, odds) =>
      `${name} in ${month} offre una finestra di osservazione nel ${odds}% delle notti — fattibile, con pazienza.`,
    headlinePoor: (name, month, odds) =>
      `${name} in ${month} è un azzardo: una finestra solo nel ${odds}% delle notti.`,
    impossiblePara1: (name, month) =>
      `Alla latitudine di ${name}, in ${month} il sole non scende mai abbastanza sotto l'orizzonte perché il cielo diventi davvero buio. L'aurora può benissimo esserci sopra la tua testa — semplicemente non puoi vederla contro un cielo chiaro.`,
    impossiblePara2: (month) =>
      `Se le tue date sono vincolate a ${month}, nessun punto di osservazione o tour può aggirare la fisica. Sposta piuttosto il viaggio verso i bordi della stagione — fine agosto al più presto, o la primavera prima che torni la luce.`,
    numbersPara: (month, name, dark, kpPct, clearPct) =>
      `I numeri dietro al verdetto: le notti di ${month} a ${name} offrono in media circa ${dark} ${dark === 1 ? 'ora' : 'ore'} di buio, l'attività geomagnetica raggiunge i livelli di osservazione locali nel ${kpPct}% dei giorni e il ${clearPct}% delle notti offre almeno un'ora ragionevolmente serena dopo il tramonto.`,
    cloudsLimiter: (month) =>
      `In ${month} l'ostacolo principale è il cielo stesso — le nuvole rovinano più notti di quante ne rovini un Sole tranquillo. Prevedi notti di riserva e tieniti pronto a guidare verso qualunque squarcio mostri la previsione delle nuvole.`,
    kpLimiter: (month) =>
      `Qui il limite è l'attività geomagnetica: in molti giorni di ${month} il Sole resta semplicemente troppo tranquillo per questa latitudine. Tieni d'occhio la previsione Kp a 3 giorni e pianifica serate flessibili attorno ai giorni attivi.`,
    luckLimiter: (month) =>
      `Né le nuvole né l'attività solare dominano — i buchi nell'acqua di ${month} di solito sono sfortuna da singola notte. Più notti di fila sono l'unica polizza onesta.`,
    equinoxPara: (month) =>
      `${month} beneficia anche dell'effetto equinozio: attorno agli equinozi il campo magnetico terrestre si accoppia in modo più efficiente con il vento solare (l'effetto Russell-McPherron), e 30 anni di registrazioni mostrano giorni attivi misurabilmente più numerosi che in pieno inverno.`,
  },
  compare: {
    title: (a, b) => `${a} o ${b} per l'aurora boreale: quale prenotare?`,
    h1: (a, b) => `${a} vs ${b} per l'aurora boreale`,
    verdictTie: (a, aPct, b, bPct) =>
      `Sulle probabilità pure è quasi un pareggio — ${a} offre in media una finestra nel ${aPct}% delle notti della sua stagione, ${b} nel ${bPct}%. Scegli in base a logistica, paesaggi e prezzo più che alle statistiche.`,
    verdictWinner: (winner, wPct, loser, lPct, month, monthPct) =>
      `${winner} vince sui numeri: una finestra di osservazione nel ${wPct}% delle notti di stagione contro il ${lPct}% di ${loser}, con il picco in ${month} al ${monthPct}%.`,
    monthByMonth: 'Mese per mese',
    twoTrips: 'Due viaggi diversi',
    tonightLink: 'La previsione di stanotte',
    bestTimeLink: 'periodo migliore per andare',
    moreHeading: 'Altri confronti',
    table: {
      country: 'Paese',
      kpNeeded: 'Attività solare necessaria (soglia Kp — più è bassa, meglio è)',
      seasonLength: 'Durata della stagione (mesi con cielo buio)',
      bestMonth: 'Mese migliore',
      seasonAvg: 'Notti di osservazione, media stagionale',
      clearShare: 'Quota di notti serene nella stagione',
    },
  },
  storm: {
    title: "Tracker delle tempeste geomagnetiche: c'è una tempesta aurorale stanotte?",
    description:
      'Indice Kp in diretta e livello attuale sulla scala G della NOAA, i prossimi tre giorni di previsioni geomagnetiche e i giorni attivi in arrivo dalla prospettiva a 27 giorni — con limiti dichiarati.',
    navLabel: 'Tracker tempeste',
    kpNow: (kind) => `${kind} · indice planetario in questo momento`,
    feedDown: 'feed di meteorologia spaziale non disponibile',
    yesHeadline: (level, name) => ({
      pre: 'Sì — una ',
      levelText: `${name.toLowerCase()} ${level}`,
      post: ' è in corso',
    }),
    noHeadline: 'Nessuna tempesta geomagnetica in questo momento',
    unknownHeadline: 'Situazione tempeste sconosciuta al momento',
    yesPara:
      "Stanotte l'aurora corre più luminosa e più lontana dai poli del solito. Nuvole e oscurità decidono comunque cosa vedrai davvero — controlla la tua destinazione qui sotto.",
    noPara:
      "Condizioni da calme a instabili. Le destinazioni artiche sotto l'ovale aurorale possono comunque regalare begli spettacoli — le tempeste sono un bonus, non un requisito.",
    allScoresLink: (count) => `I punteggi di stanotte per tutte le ${count} destinazioni`,
    next3Heading: 'I prossimi tre giorni',
    outlookHeading: 'Indice Kp: la prospettiva a 27 giorni',
    scaleHeading: 'La scala G, tradotta',
    scaleCols: { level: 'Livello', kp: 'Kp', meaning: "Cosa significa per chi osserva l'aurora" },
    gNames: {
      G0: 'Nessuna tempesta',
      G1: 'Tempesta minore',
      G2: 'Tempesta moderata',
      G3: 'Tempesta forte',
      G4: 'Tempesta severa',
      G5: 'Tempesta estrema',
    },
    gMeanings: {
      G0: "Da calmo a instabile. Le destinazioni sotto l'ovale aurorale possono comunque regalare begli spettacoli.",
      G1: "Spettacoli artici più luminosi; bagliore all'orizzonte dalla Scozia e dal nord degli Stati Uniti.",
      G2: "Spettacoli intensi allo zenit nell'Artico; visibile in Scandinavia e Canada.",
      G3: "L'aurora raggiunge l'Europa centrale e il centro degli Stati Uniti nelle notti serene.",
      G4: 'Rara — spettacoli fin nel cuore delle medie latitudini; i cieli artici possono saturare le fotocamere.',
      G5: 'Eventi storici (Carrington, maggio 2024): aurore a latitudini tropicali.',
    },
    faqHeading: 'Domande sulle tempeste',
    faq: [
      {
        q: "Una tempesta geomagnetica garantisce che vedrò l'aurora?",
        a: "No. Una tempesta rende l'aurora più luminosa e la spinge più lontana dai poli, ma nuvole, luce diurna e sole di mezzanotte hanno diritto di veto su tutto. Controlla la pagina della tua destinazione — il punteggio combina già la tempesta con le condizioni locali del cielo.",
      },
      {
        q: "Fino a che punto a sud una tempesta può rendere visibile l'aurora?",
        a: "A grandi linee: una G1 arriva all'estremo nord degli Stati Uniti e alla Scozia, bassa sull'orizzonte; una G3 può raggiungere il centro degli Stati Uniti e la Germania; una rara G4–G5 ha illuminato cieli fino alla Spagna e al Texas. Gli spettacoli allo zenit restano però un affare delle destinazioni artiche.",
      },
      {
        q: 'Con quanto anticipo sono prevedibili le tempeste?',
        a: "Circa tre giorni con vera affidabilità — il tempo che il vento solare impiega ad arrivare dopo un'eruzione. La prospettiva a 27 giorni proietta solo la rotazione del Sole; tratta i suoi giorni attivi come un campanello, mai come una promessa.",
      },
    ],
    methodologyLine: {
      pre: 'Come funziona il resto della previsione — oscurità, nuvole, luce lunare — è spiegato sulla ',
      link: 'pagina della metodologia',
      post: '.',
    },
    bandLegend: {
      storm: 'Kp 5+ Probabilità alta',
      active: 'Kp 3-4 Probabilità buona',
      quiet: 'Kp 1-2 Probabilità bassa',
    },
    bandMeaning: {
      storm:
        'Allerta tempesta: aurora probabilmente più forte e più a sud. Ricontrolla la previsione a 3 giorni man mano che la data si avvicina.',
      active: "Attività discreta — begli spettacoli sotto l'ovale aurorale se il cielo collabora.",
      quiet: "Sole tranquillo. Le destinazioni artiche sotto l'ovale possono comunque dare soddisfazioni.",
    },
    barTooltip: (date, kp, level) => `${date}: Kp massimo ${kp} (${level})`,
    dayAria: (date, kp, explain) => `${date}: Kp massimo ${kp}. ${explain}`,
    dayExplain: (level, name, meaning) => `${level} — ${name}: ${meaning}`,
  },
  faqPage: {
    title: "Domande sull'aurora boreale, risposte oneste",
    description:
      'Quale Kp ti serve davvero? La luna piena rovina tutto? Il tuo telefono riuscirà a fotografarla? Risposte dirette alle domande che ogni viaggio aurorale solleva.',
    h1: "Domande sull'aurora, risposte oneste",
    intro: {
      pre: 'Le domande generali che ogni viaggio a caccia di aurore solleva. Per quelle su un luogo specifico — soglie, stagioni, dove mettersi — ogni ',
      link: 'pagina di destinazione',
      post: ' ha la sua sezione.',
    },
    items: SITE_FAQ_IT,
  },
  stormNight: {
    title: (kp, date) => `Kp ${kp} il ${date}: da dove si vedeva l’aurora boreale?`,
    description: (kp, level, date) => `L’attività geomagnetica del ${date} ha raggiunto Kp ${kp} (${level}). Scopri quali destinazioni avevano l’aurora sopra la testa, bassa sull’orizzonte o fuori portata.`,
    h1Past: (kp, date) => `Kp ${kp} il ${date}: da dove si vedeva?`,
    h1Today: (kp) => `Kp ${kp} stanotte: da dove si vede?`,
    h1Upcoming: (kp, date) => `Kp ${kp} previsto per il ${date}: da dove si vedrà?`,
    leadMeasured: 'Kp misurato dal GFZ Potsdam, in blocchi di 3 ore (UTC).',
    leadForecast: 'In parte è una previsione NOAA SWPC: le tempeste arrivano spesso prima, dopo o più deboli del previsto, quindi ricontrolla la sera stessa.',
    quietLead: 'Nessuna tempesta geomagnetica in questa data: il Kp è rimasto sotto 5.',
    timelineHeading: 'Il Kp nel corso della giornata (UTC)',
    forecastTag: 'previsione',
    reachHeading: 'Fin dove è arrivata l’aurora',
    reach: { visible: 'Visibile', horizon: 'Bassa sull’orizzonte', none: 'Fuori portata' },
    needsKp: (kp) => `Serve Kp ${kp}`,
    reachNote: 'Qui si confronta il Kp massimo del giorno con la soglia di ogni destinazione. Nuvole, luce del giorno e orario del picco decidono comunque cosa si è visto davvero.',
    liveLink: 'Monitor delle tempeste in tempo reale e previsione a 27 giorni',
    archiveHeading: 'Notti di tempesta recenti',
    archiveNote: 'I giorni dell’ultimo anno in cui il Kp ha raggiunto 5 (tempesta G1) o più.',
    tonightLink: (kp) => `Kp ${kp} oggi: da dove si vede? →`,
  },
  pageFaq: {
    monthOddsQ: (name, month) => `Che probabilità ci sono di vedere l’aurora boreale a ${name} a ${month}?`,
    monthElsewhereQ: (month) => `Dove sono più alte le probabilità di vedere l’aurora a ${month}?`,
    monthElsewhereA: (month, list) => `Tra le altre destinazioni che seguiamo, le probabilità migliori a ${month} sono a ${list} (quota di notti con una vera finestra di osservazione).`,
    bestTimeQ: (name) => `Qual è il periodo migliore per vedere l’aurora boreale a ${name}?`,
    bestTimeA: (name, month, odds) => `${month} è il mese migliore per ${name}: in media il ${odds}% delle notti offre una vera finestra di osservazione, secondo decenni di dati geomagnetici e dieci anni di storico delle nuvole.`,
    seasonQ: (name) => `In quali mesi si vede l’aurora a ${name}?`,
    seasonA: (name, from, to, months) => `La stagione dell’aurora a ${name} va da ${from} a ${to}, circa ${months} mesi con abbastanza buio. Fuori da questo periodo il cielo non diventa mai abbastanza scuro.`,
    seasonAllYearA: (name) => `${name} ha abbastanza buio per l’aurora in ogni mese dell’anno, anche se le probabilità cambiano molto con le stagioni.`,
    compareQ: (a, b) => `Meglio ${a} o ${b} per l’aurora boreale?`,
  },
  meta: {
    siteTitle: "L'aurora è visibile? La previsione dell'aurora boreale per stanotte",
    siteDescription:
      "Una risposta semplice a una sola domanda: vedrai l'aurora boreale stanotte? Punteggi di visibilità in diretta e probabilità mese per mese per le migliori destinazioni aurorali del mondo.",
    destTitle: (name) => `L'aurora è visibile a ${name} stanotte? Previsione in diretta`,
    destDescription: (name, country) =>
      `Punteggio di visibilità dell'aurora boreale in diretta per ${name}, ${country}: oscurità, attività solare, copertura nuvolosa e luce lunare combinate nella risposta di stanotte, più una prospettiva a 7 notti.`,
    bestTimeTitle: (name, year) =>
      `Il periodo migliore per vedere l'aurora boreale a ${name} (probabilità mese per mese ${year})`,
    bestTimeDescription: (name, kpFrom, kpTo) =>
      `Quale mese ti dà le migliori probabilità di aurora a ${name}? Probabilità per tutti i 12 mesi, calcolate su registrazioni geomagnetiche ${kpFrom}-${kpTo} e dieci anni di storico delle nuvole.`,
    monthTitle: (name, month, oddsPart) => `Aurora boreale a ${name} in ${month}: ${oddsPart}`,
    monthOddsPart: (odds) => `${odds}% delle notti`,
    monthOddsFallback: 'Probabilità reali',
    monthDescription: (name, month, kpFrom, kpTo) =>
      `Puoi vedere l'aurora a ${name} in ${month}? Probabilità oneste da registrazioni geomagnetiche ${kpFrom}–${kpTo} e dieci anni di storico locale delle nuvole: ore di buio, probabilità di cielo sereno e cosa limita davvero il mese.`,
    destinationsTitle: 'Tutte le destinazioni aurorali: la previsione di stanotte',
    destinationsDescription:
      "Tutte le destinazioni coperte da questo sito — Tromsø, Abisko, Levi, Lofoten, Rovaniemi, Reykjavík, Fairbanks e Yellowknife — ognuna con il punteggio di visibilità dell'aurora boreale di stanotte.",
  },
  notFound: {
    title: 'Questa pagina è al buio',
    body: { pre: 'A questo indirizzo non vive nulla. Prova la ', link: 'classifica di stanotte', post: ' — elenca tutte le destinazioni coperte da questo sito.' },
  },
  maps: {
    ovalHeading: 'Dove si trova l’aurora in questo momento',
    ovalCredit: (t) => `Previsione aurore in diretta della NOAA, valida per le ${t} UTC.`,
    ovalAria: 'Mappa dell’Artico vista dall’alto del Polo Nord, con l’ovale aurorale attuale e le destinazioni.',
    skyHeading: (name) => `Mappa delle nuvole di stanotte intorno a ${name}`,
    skyIntro: 'Scuro significa cielo sereno, velo bianco significa nuvole. Scorri le ore buie della notte per vedere dove si spostano le schiarite e controlla la nuvolosità in ogni punto di osservazione numerato. È la stessa misura usata per il punteggio: le nubi alte e sottili contano meno di quelle basse.',
    sliderLabel: 'Ora locale',
    legendClear: 'Sereno',
    legendOvercast: 'Coperto',
    skyAria: (name) => `Mappa delle previsioni di nuvolosità intorno a ${name} con i punti di osservazione numerati`,
    spotTonight: (pct, hhmm) => `Stanotte: in media ${pct}% di nuvole, più sereno verso le ${hhmm}`,
    skyCredit: 'Nuvole: modelli di previsione Open-Meteo · Coste: Natural Earth',
    ovalSubtitle: 'Ovale aurorale in diretta, con le nuvole di stanotte in ogni destinazione',
    markerCloud: (name, pct) => `${name}: ${pct}% di nuvole stanotte`,
    regions: {
      northAmerica: 'Nord America',
      greenland: 'Groenlandia',
      europe: 'Europa',
      asia: 'Asia',
      arcticCircle: 'Circolo polare',
    },
  },
  glossary: {
    kp: 'Il Kp misura quanto è agitato il campo magnetico terrestre, da 0 (calmo) a 9 (tempesta forte). Più sale, più lontano dal polo si vede l’aurora.',
    ovalLegend: { aurora: 'Aurora ora (più luminosa = più forte)', daylight: 'Luce del giorno', clear: 'Sereno stanotte', partly: 'Qualche nuvola', cloudy: 'Nuvoloso' },
  },
};
