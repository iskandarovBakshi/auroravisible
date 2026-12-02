import type { Messages } from '@/i18n/types';
import { SITE_FAQ_DE } from './faq-de';

export const de: Messages = {
  ui: {
    navHome: 'Startseite',    navStorm: 'Sturm-Tracker',
    navMethodology: 'So entstehen die Scores',
    navFaq: 'FAQ',
    navAbout: 'Über uns',
    navPrivacy: 'Datenschutz',
    navTerms: 'Nutzungsbedingungen',
    footerCredits: {
      spaceWeatherFrom: 'Weltraumwetter von',
      and: 'und',
      weatherBy: 'Wetter von',
      tail: 'Die Scores sind ehrliche Schätzungen, keine Versprechen — der Himmel macht, was er will.',
    },
    footerCommission:
      'Manche Tour-Links können uns eine Provision einbringen — ohne Mehrkosten für dich und ohne Einfluss auf die Scores.',
    trustpilot: 'Bewerte uns auf Trustpilot',
    languageSwitcher: 'Sprache',
    footerBestTimeHeading: 'Beste Reisezeit',
    footerAllDestinations: 'Alle Reiseziele',
    navDestinations: 'Reiseziele',
    tabs: { home: 'Start', destinations: 'Ziele', storm: 'Sturm', methodology: 'Werte', faq: 'FAQ' },
  },
  limiting: {
    darkness: 'Der Himmel wird nie richtig dunkel',
    geomagnetic: 'Die Sonne ist ruhig — zu wenig geomagnetische Aktivität',
    sky: 'Die Wolken sind das Problem',
    moon: 'Ein heller Mond überstrahlt die feinen Details',
    none: 'Die Bedingungen spielen mit',
  },
  factors: {
    names: {
      darkness: 'Dunkler Himmel',
      geomagnetic: 'Sonnenaktivität',
      sky: 'Klarer Himmel',
      moon: 'Mondfreier Himmel',
    },
    explainers: {
      darkness:
        'Wie dunkel der Himmel im besten Moment der Nacht wird — die Sonne muss deutlich unter dem Horizont stehen. Mitternachtssonne drückt diesen Wert auf null, Polarnacht hält ihn bei 100 %.',
      geomagnetic:
        'Die vorhergesagte geomagnetische Aktivität (Kp) im Verhältnis zu dem, was dieser Ort für Polarlicht im Zenit braucht. Voller Balken heißt: Das Oval sollte dich erreichen.',
      sky: 'Wie viel Himmel die Wolken freilassen. Tiefe Wolken blockieren die Sicht komplett; dünne, hohe Zirren dämpfen sie nur.',
      moon: 'Wie wenig der Mond stört. 100 % heißt: Er ist untergegangen oder schwach. Ein heller Mond über dem Horizont überstrahlt feine Details, verbirgt ein starkes Display aber nie.',
    },
    weakSpot: '— heute Nacht die Schwachstelle',
  },
  verdict: {
    headline: (name, label) => `${name} heute Nacht: ${label}`,
    hourByHour: 'Heute Nacht, Stunde für Stunde (Ortszeit)',
    bestWindow: (window) => `Bestes Zeitfenster: ${window}`,
    factorsAt: (hhmm) => `Um ${hhmm}, dem besten Moment der Nacht`,
    updated: (hhmm) => `Vorhersage erstellt um ${hhmm}. Aktualisiert alle 30 Minuten.`,
    blockTitle: (hhmm, score, kp) => `${hhmm} Ortszeit — Score ${score}, Kp ${kp}`,
  },
  board: {
    bestWindowTonight: (window) => `Am besten gegen ${window} heute Nacht`,
    bestWindowOvernight: (window, date) => `Am besten gegen ${window} in der Nacht zum ${date}`,
    unavailable: 'Vorhersage nicht verfügbar',
    mostVisited: 'Am beliebtesten',
    prev: 'Vorheriges Reiseziel',
    next: 'Nächstes Reiseziel',
  },
  strip: { tonight: 'Heute Nacht', roughEstimate: 'grobe Schätzung' },
  weather: {
    temp: 'Lufttemperatur',
    wind: 'Wind',
    cloudNow: 'Bewölkung jetzt',
    clearingAt: (hhmm) => `Jetzt bewölkt, Aufklaren gegen ${hhmm} erwartet.`,
  },
  banner: {
    kpDown:
      'Der NOAA-Weltraumwetterdienst antwortet gerade nicht, daher können keine Scores berechnet werden. Schau in Kürze wieder vorbei.',
    cloudDown:
      'Die Wolkenvorhersage ist vorübergehend nicht verfügbar — die Scores nehmen bis dahin klaren Himmel an.',
  },
  home: {
    title: 'Wo der Himmel heute Nacht mitspielt',
    intro:
      'Die Polarlicht-Chancen für heute Nacht in Tromsø, Abisko, Rovaniemi, Reykjavík, Fairbanks und mehr, berechnet aus Dunkelheit, Sonnenaktivität, Wolken und Mondlicht. Alle 30 Minuten aktualisiert.',
    allDestinations: (n) => `Alle ${n} Reiseziele`,
    bookHeading: 'Wann solltest du buchen?',
    bookIntro:
      'Die heutige Vorhersage zählt erst, wenn du vor Ort bist. Für die Reiseplanung: Hier ist der beste Monat jedes Ziels — der Anteil der Nächte mit einem echten Beobachtungsfenster, berechnet aus 30 Jahren geomagnetischer Aufzeichnungen und 10 Jahren lokaler Wolkendaten.',
    compareLine: {
      pre: 'Schwankst du zwischen zwei Orten? Vergleiche sie direkt — ',
      mid: ', ',
      post: ' oder jedes beliebige Paar über die Seite eines Reiseziels.',
    },
    outlookHeading: 'Sonnenaktivität: die nächsten 4 Wochen',
    faqHeading: 'Bevor du planst',
    faqMore: {
      pre: 'Mehr davon — Mondlicht, Handykameras, ob sich Touren lohnen — im ',
      link: 'vollständigen FAQ',
    },
    fullYear: 'ganzes Jahr',
  },
  dest: {
    weekHeading: 'Die nächsten sieben Nächte',
    weekNote: (name) => ({
      pre: 'Die ersten drei Nächte nutzen die detaillierte Kp-Vorhersage der NOAA. Danach stützen sich die Scores auf den gröberen 27-Tage-Ausblick — als Tendenz verstehen, nicht als Versprechen. Du planst weiter voraus? Sieh dir ',
      link: `die beste Reisezeit für ${name}`,
      post: ' an.',
    }),
    conditionsHeading: 'Bedingungen jetzt gerade',
    spotsHeading: 'Die besten Beobachtungsplätze',
    webcamsHeading: 'Prüf den Himmel selbst',
    webcamsIntro: (name) => `Live-Kameras bei ${name}:`,
    toursHeading: 'Geführte Jagden',
    toursIntro:
      'In Grenznächten schlägt ein lokaler Guide, der Wolkenlücken hinterherfährt, jedes Stehenbleiben. Gut bewertete Optionen:',
    compareHeading: (name) => `Wie schlägt sich ${name} im Vergleich?`,
    faqHeading: 'Häufige Fragen',
    noForecastTitle: (name) => `${name}: gerade keine Vorhersage`,
    noForecastBody:
      'Der Weltraumwetterdienst antwortet nicht, daher lässt sich der heutige Score nicht berechnen. Der Rest dieser Seite funktioniert weiter.',
    vs: 'vs.',
    compareHintTail: (ownName, ownPct, month, monthPct) =>
      `vs. ${ownName} ${ownPct} % der Saisonnächte — Spitze im ${month} (${monthPct} %)`,
  },
  destinations: {
    monthMatrixHeading: 'Nach Monat planen',
    monthMatrixIntro: 'Jeder Monat mit echter Dunkelheit, mit dem Anteil der Nächte, die ein Beobachtungsfenster bieten.',
    title: 'Alle Reiseziele, heute Nacht',
    intro: (n) =>
      `Das komplette Board — alle ${n} Orte dieser Seite, die beliebtesten zuerst, jeweils mit dem heutigen Sichtbarkeits-Score. Jeder führt zu Live-Vorhersage, Beobachtungsplätzen, Webcams und Monats-Quoten.`,
  },
  bestTime: {
    title: (name) => `Die beste Zeit für Polarlichter in ${name}`,
    intro: (name, kpFrom, kpTo, cloudFrom, cloudTo) =>
      `Jeder Balken zeigt den Anteil der Nächte mit einem echten Beobachtungsfenster — geomagnetische Aktivität über dem lokalen Schwellenwert und mindestens eine dunkle Stunde mit überwiegend klarem Himmel. Berechnet aus Kp-Aufzeichnungen ${kpFrom}–${kpTo} (GFZ Potsdam) und stündlichen Wolkendaten ${cloudFrom}–${cloudTo} für ${name} selbst — keine pauschalen Arktis-Mittelwerte.`,
    howToRead: 'So liest du das',
    topMonthsHeading: 'Die drei Monate, auf die du zielen solltest',
    monthItem: (odds) => `${odds} % der Nächte.`,
    describe: (dark, kpPct, clearPct) =>
      `Mit rund ${dark} dunklen Stunden pro Nacht erreicht die geomagnetische Aktivität an ${kpPct} % der Tage Beobachtungsniveau, und ${clearPct} % der Nächte bieten ein klares Fenster.`,
    midnightSunNote:
      'Die Mitternachtssonne hält den Himmel die ganze Nacht hell — Polarlicht ist unsichtbar, egal was die Sonne tut.',
    equinoxPara:
      'Zwei Muster zeigen sich an jedem Polarlicht-Ziel: Die Monate um die Tagundnachtgleichen (März und September) laufen geomagnetisch heißer — der Russell-McPherron-Effekt — und der Hochwinter tauscht mehr dunkle Stunden gegen mehr Wolken. Das lokale Klima entscheidet den Sieger; deshalb sieht jedes Diagramm anders aus.',
    backLine: {
      pre: 'Bereit für den Bedingungs-Check? Zurück zur ',
      link: (name) => `heutigen ${name}-Vorhersage`,
      post: '.',
    },
    monthsShortNote: 'Mitternachtssonne',
  },
  monthPage: {
    h1: (name, month) => `Polarlichter in ${name} im ${month}`,
    statWindow: 'der Nächte bieten ein Fenster',
    statDark: 'Dunkelheit pro Nacht',
    statKp: 'der Tage mit genug Sonnenaktivität',
    statClear: 'der Nächte mit einer klaren Stunde',
    yearHeading: (month) => `${month} im Jahresvergleich`,
    elsewhereHeading: (month) => `${month} an anderen Polarlicht-Reisezielen`,
    midnightSun: 'Mitternachtssonne',
    pctOfNights: (odds) => `${odds} % der Nächte`,
    sourcesLine: (kpFrom, kpTo, cloudFrom, cloudTo, name) => ({
      pre: `Die Zahlen stammen aus Kp-Aufzeichnungen ${kpFrom}–${kpTo} (GFZ Potsdam) und stündlichen Wolkendaten ${cloudFrom}–${cloudTo} für ${name} selbst — die vollständige Methodik steht auf der `,
      methodologyLink: 'Methodik-Seite',
      mid: '. Bald unterwegs? Sieh dir ',
      forecastLink: (n) => `die heutige Live-Vorhersage für ${n}`,
      post: ' an.',
    }),
    prevNext: (month, name) => `${month} in ${name}`,
    fullYearOverview: 'Jahresübersicht',
  },
  monthCopy: {
    headlineImpossible: (name, month) =>
      `Nein — die Mitternachtssonne hält den Himmel über ${name} im ${month} durchgehend hell.`,
    headlineExcellent: (name, month, odds) =>
      `${name} im ${month} gehört zu den besten Optionen: ein echtes Beobachtungsfenster in ${odds} % der Nächte.`,
    headlineGood: (name, month, odds) =>
      `${name} im ${month} ist eine solide Wahl: ein echtes Beobachtungsfenster in ${odds} % der Nächte.`,
    headlineFair: (name, month, odds) =>
      `${name} im ${month} bietet in ${odds} % der Nächte ein Beobachtungsfenster — machbar, mit Geduld.`,
    headlinePoor: (name, month, odds) =>
      `${name} im ${month} ist ein Glücksspiel: ein Fenster in nur ${odds} % der Nächte.`,
    impossiblePara1: (name, month) =>
      `Auf der Breite von ${name} sinkt die Sonne im ${month} nie tief genug unter den Horizont, damit der Himmel richtig dunkel wird. Polarlicht mag direkt über dir tanzen — gegen den hellen Himmel siehst du es schlicht nicht.`,
    impossiblePara2: (month) =>
      `Stehen deine Daten im ${month} fest, kann kein Aussichtspunkt und keine Tour die Physik überlisten. Verschiebe die Reise an die Ränder der Saison — frühestens Ende August oder ins Frühjahr, bevor das Licht zurückkehrt.`,
    numbersPara: (month, name, dark, kpPct, clearPct) =>
      `Die Zahlen dahinter: ${month}-Nächte in ${name} haben im Schnitt etwa ${dark} dunkle ${dark === 1 ? 'Stunde' : 'Stunden'}, die geomagnetische Aktivität erreicht an ${kpPct} % der Tage lokales Beobachtungsniveau, und ${clearPct} % der Nächte bieten nach Einbruch der Dunkelheit mindestens eine halbwegs klare Stunde.`,
    cloudsLimiter: (month) =>
      `Der Himmel selbst ist im ${month} das Haupthindernis — Wolken verderben mehr Nächte als eine ruhige Sonne. Plane Reservenächte ein und sei bereit, jeder Lücke in der Wolkenvorhersage hinterherzufahren.`,
    kpLimiter: (month) =>
      `Hier limitiert die geomagnetische Aktivität: An vielen ${month}-Tagen bleibt die Sonne für diese Breite schlicht zu ruhig. Behalte die 3-Tage-Kp-Vorhersage im Blick und lege flexible Abende auf die aktiven Tage.`,
    luckLimiter: (month) =>
      `Weder Wolken noch Sonnenaktivität dominieren — gescheiterte ${month}-Nächte sind meist schlicht Pech einer einzelnen Nacht. Mehrere Nächte am Stück sind die ehrliche Versicherung.`,
    equinoxPara: (month) =>
      `Der ${month} profitiert zudem vom Äquinoktium-Effekt: Um die Tagundnachtgleichen koppelt das Erdmagnetfeld effizienter an den Sonnenwind (Russell-McPherron-Effekt), und 30 Jahre Aufzeichnungen zeigen messbar mehr aktive Tage als im Hochwinter.`,
  },
  compare: {
    title: (a, b) => `${a} oder ${b} für Polarlichter: Wo solltest du buchen?`,
    h1: (a, b) => `${a} vs. ${b} für Polarlichter`,
    verdictTie: (a, aPct, b, bPct) =>
      `Bei den reinen Quoten ist es nahezu ein Unentschieden — ${a} kommt über die Saison auf ${aPct} % der Nächte, ${b} auf ${bPct} %. Entscheide nach Logistik, Landschaft und Preis statt nach Statistik.`,
    verdictWinner: (winner, wPct, loser, lPct, month, monthPct) =>
      `${winner} gewinnt nach Zahlen: ein Beobachtungsfenster in ${wPct} % der Saisonnächte gegenüber ${lPct} % bei ${loser}, mit Spitze im ${month} bei ${monthPct} %.`,
    monthByMonth: 'Monat für Monat',
    twoTrips: 'Zwei verschiedene Reisen',
    tonightLink: 'Heutige Vorhersage',
    bestTimeLink: 'beste Reisezeit',
    moreHeading: 'Weitere Vergleiche',
    table: {
      country: 'Land',
      kpNeeded: 'Benötigte Sonnenaktivität (Kp-Schwelle — niedriger ist besser)',
      seasonLength: 'Saisonlänge (Monate mit dunklem Himmel)',
      bestMonth: 'Bester Monat',
      seasonAvg: 'Beobachtungsnächte im Saisonschnitt',
      clearShare: 'Anteil klarer Nächte über die Saison',
    },
  },
  storm: {
    title: 'Geomagnetischer Sturm-Tracker: Gibt es heute Nacht einen Polarlicht-Sturm?',
    description:
      'Kp-Index und NOAA-G-Skala live, die geomagnetische Vorhersage für die nächsten drei Tage und aktive Tage aus dem 27-Tage-Ausblick — mit ehrlichen Grenzen.',
    navLabel: 'Sturm-Tracker',
    kpNow: (kind) => `${kind} · planetarischer Index jetzt`,
    feedDown: 'Weltraumwetterdienst nicht verfügbar',
    yesHeadline: (level, name) => ({
      pre: 'Ja — ein ',
      levelText: `${level}-${name}`,
      post: ' ist im Gange',
    }),
    noHeadline: 'Gerade kein geomagnetischer Sturm',
    unknownHeadline: 'Sturmlage gerade unbekannt',
    yesPara:
      'Das Polarlicht läuft heute Nacht heller und weiter polfern als üblich. Wolken und Dunkelheit entscheiden trotzdem, was du wirklich siehst — prüfe unten dein Reiseziel.',
    noPara:
      'Ruhige bis unruhige Bedingungen. Arktische Ziele unter dem Polarlichtoval können trotzdem gute Displays bekommen — Stürme sind ein Bonus, keine Voraussetzung.',
    allScoresLink: (count) => `Die heutigen Scores aller ${count} Reiseziele`,
    next3Heading: 'Die nächsten drei Tage',
    outlookHeading: 'Kp-Index: der 27-Tage-Ausblick',
    scaleHeading: 'Die G-Skala, übersetzt',
    scaleCols: { level: 'Stufe', kp: 'Kp', meaning: 'Was das für Polarlicht-Jäger bedeutet' },
    gNames: {
      G0: 'Kein Sturm',
      G1: 'Schwacher Sturm',
      G2: 'Mäßiger Sturm',
      G3: 'Starker Sturm',
      G4: 'Schwerer Sturm',
      G5: 'Extremer Sturm',
    },
    gMeanings: {
      G0: 'Ruhig bis unruhig. Ziele unter dem Polarlichtoval können trotzdem gute Displays bekommen.',
      G1: 'Hellere Arktis-Displays; Horizontglühen von Schottland bis in die nördlichen USA.',
      G2: 'Starke Zenit-Shows in der Arktis; sichtbar über Skandinavien und Kanada.',
      G3: 'Polarlicht erreicht in klaren Nächten Mitteleuropa und die zentralen USA.',
      G4: 'Selten — Displays tief in die mittleren Breiten; arktischer Himmel kann Kameras überfordern.',
      G5: 'Historische Ereignisse (Carrington, Mai 2024): Polarlicht bis in tropische Breiten.',
    },
    faqHeading: 'Fragen zu Stürmen',
    faq: [
      {
        q: 'Garantiert ein geomagnetischer Sturm, dass ich Polarlichter sehe?',
        a: 'Nein. Ein Sturm macht das Polarlicht heller und treibt es weiter polfern, aber Wolken, Tageslicht und die Mitternachtssonne haben Vetorecht. Prüfe die Seite deines Reiseziels — der Score verrechnet den Sturm bereits mit den lokalen Himmelsbedingungen.',
      },
      {
        q: 'Wie weit südlich macht ein Sturm das Polarlicht sichtbar?',
        a: 'Grob: G1 reicht als Horizontglühen bis Schottland und in die nördlichen USA; G3 kann Deutschland und die zentralen USA erreichen; ein seltener G4–G5 hat schon Himmel über Spanien und Texas erleuchtet. Zenit-Displays bleiben den arktischen Zielen vorbehalten.',
      },
      {
        q: 'Wie weit im Voraus sind Stürme vorhersagbar?',
        a: 'Etwa drei Tage mit echter Treffsicherheit — so lange braucht der Sonnenwind nach einem Ausbruch. Der 27-Tage-Ausblick projiziert nur die Sonnenrotation; betrachte seine aktiven Tage als Hinweis, nie als Versprechen.',
      },
    ],
    methodologyLine: {
      pre: 'Wie der Rest der Vorhersage funktioniert — Dunkelheit, Wolken, Mondlicht — steht auf der ',
      link: 'Methodik-Seite',
      post: '.',
    },
    bandLegend: {
      storm: 'Kp 5+ Hohe Chance',
      active: 'Kp 3-4 Gute Chance',
      quiet: 'Kp 1-2 Geringe Chance',
    },
    bandMeaning: {
      storm:
        'Sturmwache: Polarlicht voraussichtlich stärker und weiter südlich. Prüfe die 3-Tage-Vorhersage, wenn das Datum näher rückt.',
      active: 'Ordentliche Aktivität — gute Displays unter dem Polarlichtoval, wenn der Himmel mitspielt.',
      quiet: 'Ruhige Sonne. Arktische Ziele unter dem Oval können trotzdem liefern.',
    },
    barTooltip: (date, kp, level) => `${date}: max. Kp ${kp} (${level})`,
    dayAria: (date, kp, explain) => `${date}: max. Kp ${kp}. ${explain}`,
    dayExplain: (level, name, meaning) => `${level} — ${name}: ${meaning}`,
  },
  faqPage: {
    title: 'Polarlicht-Fragen, ehrlich beantwortet',
    description:
      'Welchen Kp brauchst du wirklich? Ruiniert Vollmond alles? Schafft das deine Handykamera? Klare Antworten auf die Fragen jeder Polarlicht-Reise.',
    h1: 'Polarlicht-Fragen, ehrlich beantwortet',
    intro: {
      pre: 'Die allgemeinen Fragen jeder Polarlicht-Reise. Für Fragen zu einem bestimmten Ort — Schwellenwerte, Saison, Standorte — hat jede ',
      link: 'Reiseziel-Seite',
      post: ' einen eigenen Abschnitt.',
    },
    items: SITE_FAQ_DE,
  },
  stormNight: {
    title: (kp, date) => `Kp ${kp} am ${date}: Wo waren Polarlichter zu sehen?`,
    description: (kp, level, date) => `Die geomagnetische Aktivität am ${date} erreichte Kp ${kp} (${level}). Sieh nach, wo Polarlichter über dem Kopf, tief am Horizont oder außer Reichweite waren.`,
    h1Past: (kp, date) => `Kp ${kp} am ${date}: Wo waren sie zu sehen?`,
    h1Today: (kp) => `Kp ${kp} heute Nacht: Wo sind sie zu sehen?`,
    h1Upcoming: (kp, date) => `Kp ${kp} vorhergesagt für den ${date}: Wo könnten sie zu sehen sein?`,
    leadMeasured: 'Gemessener Kp-Index vom GFZ Potsdam, in 3-Stunden-Blöcken (UTC).',
    leadForecast: 'Teilweise eine Vorhersage von NOAA SWPC: Stürme kommen oft früher, später oder schwächer als erwartet, also am Abend noch einmal nachsehen.',
    quietLead: 'An diesem Tag gab es keinen geomagnetischen Sturm: Kp blieb unter 5.',
    timelineHeading: 'Kp im Tagesverlauf (UTC)',
    forecastTag: 'Vorhersage',
    reachHeading: 'Wie weit die Polarlichter reichten',
    reach: { visible: 'Sichtbar', horizon: 'Tief am Horizont', none: 'Außer Reichweite' },
    needsKp: (kp) => `Braucht Kp ${kp}`,
    reachNote: 'Verglichen wird der Tageshöchstwert von Kp mit der Schwelle jedes Ziels. Wolken, Tageslicht und der Zeitpunkt des Maximums entscheiden trotzdem, was tatsächlich zu sehen war.',
    liveLink: 'Live-Sturmmonitor und 27-Tage-Ausblick',
    archiveHeading: 'Sturmnächte der letzten Zeit',
    archiveNote: 'Tage im vergangenen Jahr, an denen Kp 5 (ein G1-Sturm) oder mehr erreichte.',
    tonightLink: (kp) => `Kp ${kp} heute: Wo ist es zu sehen? →`,
  },
  pageFaq: {
    monthOddsQ: (name, month) => `Wie stehen die Chancen auf Polarlichter in ${name} im ${month}?`,
    monthElsewhereQ: (month) => `Wo sind die Polarlicht-Chancen im ${month} am besten?`,
    monthElsewhereA: (month, list) => `Unter den anderen Zielen, die wir verfolgen, sind die Chancen im ${month} am besten in ${list} (Anteil der Nächte mit echtem Beobachtungsfenster).`,
    bestTimeQ: (name) => `Wann ist die beste Zeit für Polarlichter in ${name}?`,
    bestTimeA: (name, month, odds) => `Im ${month} hat ${name} die besten Chancen: Im Schnitt bieten ${odds} % der Nächte ein echtes Beobachtungsfenster – berechnet aus Jahrzehnten geomagnetischer Daten und zehn Jahren Wolkendaten.`,
    seasonQ: (name) => `In welchen Monaten sieht man Polarlichter in ${name}?`,
    seasonA: (name, from, to, months) => `Die Polarlichtsaison in ${name} reicht von ${from} bis ${to} – rund ${months} Monate mit genug Dunkelheit. Außerhalb davon wird der Himmel nicht dunkel genug.`,
    seasonAllYearA: (name) => `${name} hat in jedem Monat genug Dunkelheit für Polarlichter, auch wenn die Chancen je nach Jahreszeit stark schwanken.`,
    compareQ: (a, b) => `${a} oder ${b}: Wo sind die Polarlicht-Chancen besser?`,
  },
  meta: {
    siteTitle: 'Sind die Polarlichter sichtbar? Die Nordlicht-Vorhersage für heute Nacht',
    siteDescription:
      'Eine klare Antwort auf eine Frage: Siehst du heute Nacht Polarlichter? Live-Sichtbarkeits-Scores und Monats-Quoten für die besten Polarlicht-Reiseziele der Welt.',
    destTitle: (name) => `Sind die Polarlichter heute Nacht in ${name} sichtbar? Live-Vorhersage`,
    destDescription: (name, country) =>
      `Live-Sichtbarkeits-Score für Polarlichter in ${name}, ${country}: Dunkelheit, Sonnenaktivität, Bewölkung und Mondlicht, verrechnet zur heutigen Antwort — plus 7-Nächte-Ausblick.`,
    bestTimeTitle: (name, year) =>
      `Beste Zeit für Polarlichter in ${name} (${year}, Quoten Monat für Monat)`,
    bestTimeDescription: (name, kpFrom, kpTo) =>
      `Welcher Monat bietet in ${name} die besten Polarlicht-Chancen? Quoten für alle 12 Monate, berechnet aus geomagnetischen Aufzeichnungen ${kpFrom}–${kpTo} und zehn Jahren Wolkendaten.`,
    monthTitle: (name, month, oddsPart) => `Polarlichter in ${name} im ${month}: ${oddsPart}`,
    monthOddsPart: (odds) => `${odds} % der Nächte`,
    monthOddsFallback: 'Echte Quoten',
    monthDescription: (name, month, kpFrom, kpTo) =>
      `Siehst du im ${month} Polarlichter in ${name}? Ehrliche Quoten aus geomagnetischen Aufzeichnungen ${kpFrom}–${kpTo} und zehn Jahren lokaler Wolkendaten: dunkle Stunden, Klarhimmel-Chancen und was den Monat wirklich begrenzt.`,
    destinationsTitle: 'Alle Polarlicht-Reiseziele: die Vorhersage für heute Nacht',
    destinationsDescription:
      'Jedes Reiseziel dieser Seite — Tromsø, Abisko, Levi, Lofoten, Rovaniemi, Reykjavík, Fairbanks und Yellowknife — jeweils mit dem heutigen Polarlicht-Sichtbarkeits-Score.',
  },
  notFound: {
    title: 'Diese Seite liegt im Dunkeln',
    body: {
      pre: 'Unter dieser Adresse wohnt nichts. Versuch das ',
      link: 'Board für heute Nacht',
      post: ' — es listet jedes Reiseziel dieser Seite.',
    },
  },
  maps: {
    ovalHeading: 'Wo die Polarlichter gerade sind',
    ovalCredit: (t) => `Live-Polarlichtvorhersage der NOAA, gültig für ${t} UTC.`,
    ovalAria: 'Karte der Arktis von oberhalb des Nordpols mit dem aktuellen Polarlichtoval und den Reisezielen.',
    skyHeading: (name) => `Wolkenkarte für heute Nacht rund um ${name}`,
    skyIntro: 'Dunkel heißt klarer Himmel, weißer Schleier heißt Wolken. Schieb durch die dunklen Stunden der Nacht, um zu sehen, wohin die Lücken wandern, und prüf die Bewölkung an jedem nummerierten Aussichtspunkt. Es ist dasselbe Wolkenmaß wie im Score: Dünne hohe Wolken zählen weniger als tiefe.',
    sliderLabel: 'Uhrzeit (Ortszeit)',
    legendClear: 'Klar',
    legendOvercast: 'Bedeckt',
    skyAria: (name) => `Wolkenvorhersage-Karte rund um ${name} mit nummerierten Aussichtspunkten`,
    spotTonight: (pct, hhmm) => `Heute Nacht: im Schnitt ${pct}% Wolken, am klarsten gegen ${hhmm}`,
    skyCredit: 'Wolken: Open-Meteo-Vorhersagemodelle · Küstenlinien: Natural Earth',
    ovalSubtitle: 'Live-Polarlichtoval mit der Bewölkung heute Nacht an jedem Reiseziel',
    markerCloud: (name, pct) => `${name}: heute Nacht ${pct}% Wolken`,
    regions: {
      northAmerica: 'Nordamerika',
      greenland: 'Grönland',
      europe: 'Europa',
      asia: 'Asien',
      arcticCircle: 'Polarkreis',
    },
  },
  glossary: {
    kp: 'Kp misst, wie aufgewühlt das Erdmagnetfeld ist, von 0 (ruhig) bis 9 (schwerer Sturm). Je höher der Wert, desto weiter vom Pol entfernt ist das Polarlicht zu sehen.',
    ovalLegend: { aurora: 'Polarlicht jetzt (heller = stärker)', daylight: 'Tageslicht', clear: 'Heute Nacht klar', partly: 'Etwas Wolken', cloudy: 'Bewölkt' },
  },
};
