import type { Messages } from '@/i18n/types';
import { SITE_FAQ_FR } from './faq-fr';

export const fr: Messages = {
  ui: {
    navHome: 'Accueil',    navStorm: 'Suivi des tempêtes',
    navMethodology: 'Notre méthode',
    navFaq: 'FAQ',
    navAbout: 'À propos',
    navPrivacy: 'Confidentialité',
    navTerms: 'Conditions d’utilisation',
    footerCredits: {
      spaceWeatherFrom: 'Météo spatiale :',
      and: 'et',
      weatherBy: 'Météo :',
      tail: 'Les scores sont des estimations honnêtes, pas des promesses — le ciel n’en fait qu’à sa tête.',
    },
    footerCommission:
      'Certains liens d’excursions peuvent nous rapporter une commission, sans surcoût pour vous et sans jamais influencer un score.',
    trustpilot: 'Donnez votre avis sur Trustpilot',
    languageSwitcher: 'Langue',
    footerBestTimeHeading: 'Meilleure période',
    footerAllDestinations: 'Toutes les destinations',
    navDestinations: 'Destinations',
    tabs: { home: 'Accueil', destinations: 'Lieux', storm: 'Tempête', methodology: 'Scores', faq: 'FAQ' },
  },
  limiting: {
    darkness: 'Le ciel ne devient jamais vraiment sombre',
    geomagnetic: 'Le Soleil est calme — activité géomagnétique insuffisante',
    sky: 'Les nuages sont le problème',
    moon: 'Une lune brillante délave les détails',
    none: 'Les conditions jouent en votre faveur',
  },
  factors: {
    names: {
      darkness: 'Ciel sombre',
      geomagnetic: 'Activité solaire',
      sky: 'Ciel dégagé',
      moon: 'Ciel sans lune',
    },
    explainers: {
      darkness:
        'L’obscurité du ciel au meilleur moment de la nuit — le Soleil doit être bien sous l’horizon. Le soleil de minuit ramène ce facteur à zéro, la nuit polaire le garde à 100 %.',
      geomagnetic:
        'L’activité géomagnétique prévue (Kp) face au seuil nécessaire ici pour des aurores au zénith. Barre pleine : l’ovale devrait vous atteindre.',
      sky: 'La part de ciel laissée libre par les nuages. Les nuages bas bloquent tout ; les cirrus fins ne font qu’adoucir.',
      moon: 'À quel point la lune laisse le ciel tranquille. 100 % : elle est couchée ou faible. Une lune brillante au-dessus de l’horizon délave les détails faibles, mais ne cache jamais un spectacle puissant.',
    },
    weakSpot: '— le point faible de la nuit',
  },
  verdict: {
    headline: (name, label) => `${name} cette nuit : ${label}`,
    hourByHour: 'Cette nuit, heure par heure (heure locale)',
    bestWindow: (window) => `Meilleur créneau : ${window}`,
    factorsAt: (hhmm) => `À ${hhmm}, le meilleur moment de la nuit`,
    updated: (hhmm) => `Prévision établie à ${hhmm}. Actualisée toutes les 30 minutes.`,
    blockTitle: (hhmm, score, kp) => `${hhmm} locale — score ${score}, Kp ${kp}`,
  },
  board: {
    bestWindowTonight: (window) => `Idéal vers ${window} cette nuit`,
    bestWindowOvernight: (window, date) => `Idéal vers ${window}, nuit du ${date}`,
    unavailable: 'Prévision indisponible',
    mostVisited: 'La plus visitée',
    prev: 'Destination précédente',
    next: 'Destination suivante',
  },
  strip: { tonight: 'Cette nuit', roughEstimate: 'estimation grossière' },
  weather: {
    temp: 'Température',
    wind: 'Vent',
    cloudNow: 'Nébulosité actuelle',
    clearingAt: (hhmm) => `Nuageux en ce moment, éclaircie attendue vers ${hhmm}.`,
  },
  banner: {
    kpDown:
      'Le flux météo spatiale de la NOAA ne répond pas ; impossible de calculer les scores pour l’instant. Repassez sous peu.',
    cloudDown:
      'Les prévisions de nuages sont momentanément indisponibles — les scores supposent un ciel dégagé en attendant.',
  },
  home: {
    title: 'Où le ciel coopère cette nuit',
    intro:
      "Les chances d'aurores cette nuit à Tromsø, Abisko, Rovaniemi, Reykjavík, Fairbanks et ailleurs, calculées à partir de l'obscurité, de l'activité solaire, des nuages et du clair de lune. Actualisé toutes les 30 minutes.",
    allDestinations: (n) => `Les ${n} destinations`,
    bookHeading: 'Quand réserver ?',
    bookIntro:
      'La prévision du soir ne compte qu’une fois sur place. Pour choisir vos dates, voici le meilleur mois de chaque destination — la part des nuits offrant une vraie fenêtre d’observation, calculée sur 30 ans de données géomagnétiques et 10 ans de nuages locaux.',
    compareLine: {
      pre: 'Vous hésitez entre deux lieux ? Comparez-les — ',
      mid: ', ',
      post: ', ou n’importe quelle paire depuis la page d’une destination.',
    },
    outlookHeading: 'Activité solaire : les 4 prochaines semaines',
    faqHeading: 'Avant de planifier',
    faqMore: {
      pre: 'D’autres réponses — clair de lune, téléphones, excursions — dans ',
      link: 'la FAQ complète',
    },
    fullYear: 'année complète',
  },
  dest: {
    weekHeading: 'Les sept prochaines nuits',
    weekNote: (name) => ({
      pre: 'Les trois premières nuits utilisent la prévision Kp détaillée de la NOAA. Au-delà, les scores s’appuient sur l’aperçu à 27 jours, plus grossier — une tendance, pas une promesse. Vous planifiez plus loin ? Consultez ',
      link: `la meilleure période pour ${name}`,
      post: '.',
    }),
    conditionsHeading: 'Conditions actuelles',
    spotsHeading: 'Où observer',
    webcamsHeading: 'Vérifiez le ciel vous-même',
    webcamsIntro: (name) => `Caméras en direct près de ${name} :`,
    toursHeading: 'Chasses guidées',
    toursIntro:
      'Les nuits limites, un guide local qui roule vers les éclaircies bat l’attente immobile. Options bien notées :',
    compareHeading: (name) => `${name} face aux autres ?`,
    faqHeading: 'Questions fréquentes',
    noForecastTitle: (name) => `${name} : pas de prévision pour l’instant`,
    noForecastBody:
      'Le flux météo spatiale ne répond pas ; le score de la nuit ne peut pas être calculé. Le reste de la page fonctionne.',
    vs: 'vs',
    compareHintTail: (ownName, ownPct, month, monthPct) =>
      `contre ${ownPct} % de nuits en saison à ${ownName} — pic en ${month} (${monthPct} %)`,
  },
  destinations: {
    monthMatrixHeading: 'Planifier par mois',
    monthMatrixIntro: 'Chaque mois avec une vraie nuit noire, avec la part des nuits qui offrent une fenêtre d’observation.',
    title: 'Toutes les destinations, cette nuit',
    intro: (n) =>
      `Le tableau complet — les ${n} lieux couverts par ce site, les plus visités d’abord, chacun avec son score de visibilité de la nuit. Chacun mène à sa prévision en direct, ses spots, ses webcams et ses statistiques mensuelles.`,
  },
  bestTime: {
    title: (name) => `La meilleure période pour voir des aurores à ${name}`,
    intro: (name, kpFrom, kpTo, cloudFrom, cloudTo) =>
      `Chaque barre représente la part des nuits offrant une vraie fenêtre d’observation — activité géomagnétique au-dessus du seuil local et au moins une heure sombre au ciel plutôt dégagé. Calculé sur les archives Kp ${kpFrom}–${kpTo} (GFZ Potsdam) et les nuages horaires ${cloudFrom}–${cloudTo} pour ${name} même — pas des moyennes arctiques génériques.`,
    howToRead: 'Comment lire ce graphique',
    topMonthsHeading: 'Les trois mois à viser',
    monthItem: (odds) => `${odds} % des nuits.`,
    describe: (dark, kpPct, clearPct) =>
      `Avec environ ${dark} heures sombres par nuit, l’activité géomagnétique atteint le niveau d’observation ${kpPct} % des jours, et ${clearPct} % des nuits offrent une fenêtre dégagée.`,
    midnightSunNote:
      'Le soleil de minuit garde le ciel clair toute la nuit — aucune aurore visible, quoi que fasse le Soleil.',
    equinoxPara:
      'Deux constantes à toutes les destinations : les mois d’équinoxe (mars et septembre) sont géomagnétiquement plus chauds — l’effet Russell-McPherron — et le cœur de l’hiver échange des heures sombres contre plus de nuages. Le climat local tranche, d’où des graphiques tous différents.',
    backLine: {
      pre: 'Prêt à vérifier les conditions ? Retour à ',
      link: (name) => `la prévision du soir pour ${name}`,
      post: '.',
    },
    monthsShortNote: 'soleil de minuit',
  },
  monthPage: {
    h1: (name, month) => `Aurores boréales à ${name} en ${month}`,
    statWindow: 'des nuits offrent une fenêtre',
    statDark: 'd’obscurité par nuit',
    statKp: 'des jours avec assez d’activité solaire',
    statClear: 'des nuits avec une heure dégagée',
    yearHeading: (month) => `${month} face au reste de l’année`,
    elsewhereHeading: (month) => `${month} dans les autres destinations à aurores`,
    midnightSun: 'soleil de minuit',
    pctOfNights: (odds) => `${odds} % des nuits`,
    sourcesLine: (kpFrom, kpTo, cloudFrom, cloudTo, name) => ({
      pre: `Les chiffres viennent des archives Kp ${kpFrom}–${kpTo} (GFZ Potsdam) et des nuages horaires ${cloudFrom}–${cloudTo} pour ${name} même — la méthode complète est sur la `,
      methodologyLink: 'page méthode',
      mid: '. Départ imminent ? Consultez ',
      forecastLink: (n) => `la prévision en direct pour ${n}`,
      post: '.',
    }),
    prevNext: (month, name) => `${month} à ${name}`,
    fullYearOverview: 'vue annuelle',
  },
  monthCopy: {
    headlineImpossible: (name, month) =>
      `Non — le soleil de minuit garde le ciel de ${name} clair tout ${month}.`,
    headlineExcellent: (name, month, odds) =>
      `${name} en ${month} est l’un de ses meilleurs choix : une vraie fenêtre d’observation ${odds} % des nuits.`,
    headlineGood: (name, month, odds) =>
      `${name} en ${month} est un choix solide : une vraie fenêtre d’observation ${odds} % des nuits.`,
    headlineFair: (name, month, odds) =>
      `${name} en ${month} offre une fenêtre ${odds} % des nuits — possible, avec de la patience.`,
    headlinePoor: (name, month, odds) =>
      `${name} en ${month} est un pari : une fenêtre seulement ${odds} % des nuits.`,
    impossiblePara1: (name, month) =>
      `À la latitude de ${name}, le Soleil ne descend jamais assez sous l’horizon en ${month} pour que le ciel devienne vraiment sombre. L’aurore danse peut-être au-dessus de vous — impossible de la voir sur un ciel clair.`,
    impossiblePara2: (month) =>
      `Si vos dates sont figées en ${month}, aucun spot ni aucune excursion ne contournera la physique. Décalez le voyage vers les bords de saison — fin août au plus tôt, ou le printemps avant le retour de la lumière.`,
    numbersPara: (month, name, dark, kpPct, clearPct) =>
      `Les chiffres : les nuits de ${month} à ${name} comptent environ ${dark} ${dark === 1 ? 'heure sombre' : 'heures sombres'}, l’activité géomagnétique atteint le niveau local d’observation ${kpPct} % des jours, et ${clearPct} % des nuits offrent au moins une heure à peu près dégagée après la tombée du jour.`,
    cloudsLimiter: (month) =>
      `Le ciel lui-même est l’obstacle principal en ${month} — les nuages gâchent plus de nuits que le calme solaire. Prévoyez des nuits de réserve et soyez prêt à rouler vers la moindre trouée annoncée.`,
    kpLimiter: (month) =>
      `Ici, c’est l’activité géomagnétique qui limite : bien des jours de ${month}, le Soleil reste trop calme pour cette latitude. Surveillez la prévision Kp à 3 jours et gardez vos soirées flexibles pour les jours actifs.`,
    luckLimiter: (month) =>
      `Ni nuages ni activité solaire ne dominent — les échecs de ${month} relèvent surtout de la malchance d’une nuit. Plusieurs nuits d’affilée restent la vraie assurance.`,
    equinoxPara: (month) =>
      `${month} profite aussi de l’effet d’équinoxe : autour des équinoxes, le champ magnétique terrestre se couple plus efficacement au vent solaire (effet Russell-McPherron), et 30 ans d’archives montrent nettement plus de jours actifs qu’en plein hiver.`,
  },
  compare: {
    title: (a, b) => `${a} ou ${b} pour les aurores : où réserver ?`,
    h1: (a, b) => `${a} vs ${b} pour les aurores boréales`,
    verdictTie: (a, aPct, b, bPct) =>
      `Sur les chiffres bruts, c’est presque l’égalité — ${a} atteint en moyenne ${aPct} % des nuits de sa saison, ${b} ${bPct} %. Tranchez sur la logistique, les paysages et le prix plutôt que sur la statistique.`,
    verdictWinner: (winner, wPct, loser, lPct, month, monthPct) =>
      `${winner} gagne aux chiffres : une fenêtre d’observation ${wPct} % des nuits de saison contre ${lPct} % pour ${loser}, avec un pic en ${month} à ${monthPct} %.`,
    monthByMonth: 'Mois par mois',
    twoTrips: 'Deux voyages différents',
    tonightLink: 'Prévision du soir',
    bestTimeLink: 'meilleure période',
    moreHeading: 'Autres comparaisons',
    table: {
      country: 'Pays',
      kpNeeded: 'Activité solaire requise (seuil Kp — plus bas = mieux)',
      seasonLength: 'Longueur de saison (mois à ciel sombre)',
      bestMonth: 'Meilleur mois',
      seasonAvg: 'Nuits d’observation en moyenne de saison',
      clearShare: 'Part de nuits dégagées sur la saison',
    },
  },
  storm: {
    title: 'Suivi des tempêtes géomagnétiques : tempête d’aurores cette nuit ?',
    description:
      'Indice Kp en direct et niveau NOAA G, prévision géomagnétique des trois prochains jours et jours actifs de l’aperçu à 27 jours — avec des limites honnêtes.',
    navLabel: 'Suivi des tempêtes',
    kpNow: (kind) => `${kind} · indice planétaire actuel`,
    feedDown: 'flux météo spatiale indisponible',
    yesHeadline: (level, name) => ({
      pre: 'Oui — une ',
      levelText: `${name} ${level}`,
      post: ' est en cours',
    }),
    noHeadline: 'Pas de tempête géomagnétique actuellement',
    unknownHeadline: 'État des tempêtes inconnu pour le moment',
    yesPara:
      'L’aurore est plus brillante et descend plus bas que d’habitude cette nuit. Nuages et obscurité décident quand même de ce que vous verrez — vérifiez votre destination ci-dessous.',
    noPara:
      'Conditions calmes à agitées. Les destinations arctiques sous l’ovale peuvent quand même offrir de beaux spectacles — les tempêtes sont un bonus, pas une condition.',
    allScoresLink: (count) => `Les scores du soir des ${count} destinations`,
    next3Heading: 'Les trois prochains jours',
    outlookHeading: 'Indice Kp : l’aperçu à 27 jours',
    scaleHeading: 'L’échelle G, traduite',
    scaleCols: { level: 'Niveau', kp: 'Kp', meaning: 'Ce que cela signifie pour les chasseurs d’aurores' },
    gNames: {
      G0: 'Pas de tempête',
      G1: 'Tempête mineure',
      G2: 'Tempête modérée',
      G3: 'Tempête forte',
      G4: 'Tempête sévère',
      G5: 'Tempête extrême',
    },
    gMeanings: {
      G0: 'Calme à agité. Les destinations sous l’ovale peuvent quand même offrir de beaux spectacles.',
      G1: 'Spectacles arctiques plus vifs ; lueur à l’horizon depuis l’Écosse et le nord des États-Unis.',
      G2: 'Spectacles puissants au zénith en Arctique ; visibles de la Scandinavie au Canada.',
      G3: 'L’aurore atteint l’Europe centrale et le centre des États-Unis par nuit claire.',
      G4: 'Rare — spectacles loin dans les latitudes moyennes ; le ciel arctique peut saturer les capteurs.',
      G5: 'Événements historiques (Carrington, mai 2024) : aurores jusqu’aux latitudes tropicales.',
    },
    faqHeading: 'Questions sur les tempêtes',
    faq: [
      { q: 'Une tempête garantit-elle de voir des aurores ?', a: 'Non. Une tempête rend l’aurore plus vive et la pousse plus bas, mais nuages, lumière du jour et soleil de minuit ont droit de veto. Vérifiez la page de votre destination — le score combine déjà la tempête et le ciel local.' },
      { q: 'Jusqu’où au sud une tempête rend-elle l’aurore visible ?', a: 'En gros : G1 atteint l’Écosse et le nord des États-Unis à l’horizon ; G3 peut atteindre l’Allemagne et le centre des États-Unis ; un rare G4–G5 a déjà illuminé l’Espagne et le Texas. Les spectacles au zénith restent l’apanage de l’Arctique.' },
      { q: 'À quelle échéance les tempêtes sont-elles prévisibles ?', a: 'Environ trois jours avec une vraie fiabilité — le temps de trajet du vent solaire après une éruption. L’aperçu à 27 jours ne projette que la rotation du Soleil ; prenez ses jours actifs comme un signal, jamais comme une promesse.' },
    ],
    methodologyLine: {
      pre: 'Le reste de la prévision — obscurité, nuages, clair de lune — est expliqué sur la ',
      link: 'page méthode',
      post: '.',
    },
    bandLegend: {
      storm: 'Kp 5+ Chance élevée',
      active: 'Kp 3-4 Bonne chance',
      quiet: 'Kp 1-2 Faible chance',
    },
    bandMeaning: {
      storm: 'Veille de tempête : aurore probablement plus forte et plus au sud. Revérifiez la prévision à 3 jours à l’approche de la date.',
      active: 'Activité correcte — beaux spectacles sous l’ovale si le ciel coopère.',
      quiet: 'Soleil calme. Les destinations arctiques sous l’ovale peuvent quand même livrer.',
    },
    barTooltip: (date, kp, level) => `${date} : Kp max ${kp} (${level})`,
    dayAria: (date, kp, explain) => `${date} : Kp max ${kp}. ${explain}`,
    dayExplain: (level, name, meaning) => `${level} — ${name} : ${meaning}`,
  },
  faqPage: {
    title: 'Aurores boréales : vos questions, des réponses honnêtes',
    description:
      'Quel Kp faut-il vraiment ? La pleine lune gâche-t-elle tout ? Votre téléphone suffira-t-il ? Des réponses claires aux questions de tout voyage aurores.',
    h1: 'Questions d’aurores, réponses honnêtes',
    intro: {
      pre: 'Les questions générales de tout voyage aurores. Pour un lieu précis — seuils, saison, où se poster — chaque ',
      link: 'page destination',
      post: ' a sa propre rubrique.',
    },
    items: SITE_FAQ_FR,
  },
  stormNight: {
    title: (kp, date) => `Kp ${kp} le ${date} : où voyait-on les aurores boréales ?`,
    description: (kp, level, date) => `L’activité géomagnétique du ${date} a culminé à Kp ${kp} (${level}). Voyez quelles destinations avaient les aurores au zénith, basses sur l’horizon ou hors de portée.`,
    h1Past: (kp, date) => `Kp ${kp} le ${date} : où pouvait-on les voir ?`,
    h1Today: (kp) => `Kp ${kp} ce soir : où peut-on les voir ?`,
    h1Upcoming: (kp, date) => `Kp ${kp} prévu le ${date} : où pourra-t-on les voir ?`,
    leadMeasured: 'Kp mesuré par le GFZ Potsdam, par tranches de 3 heures (UTC).',
    leadForecast: 'En partie une prévision de la NOAA SWPC : les tempêtes arrivent souvent plus tôt, plus tard ou plus faibles que prévu, alors revérifiez le soir même.',
    quietLead: 'Pas de tempête géomagnétique ce jour-là : le Kp est resté sous 5.',
    timelineHeading: 'Le Kp au fil de la journée (UTC)',
    forecastTag: 'prévision',
    reachHeading: 'Jusqu’où sont descendues les aurores',
    reach: { visible: 'Visible', horizon: 'Basse sur l’horizon', none: 'Hors de portée' },
    needsKp: (kp) => `Il faut Kp ${kp}`,
    reachNote: 'On compare ici le Kp maximal du jour au seuil de chaque destination. Les nuages, la lumière du jour et l’heure du pic décident toujours de ce qui a vraiment été vu.',
    liveLink: 'Suivi des tempêtes en direct et prévisions à 27 jours',
    archiveHeading: 'Nuits de tempête récentes',
    archiveNote: 'Les jours de l’année écoulée où le Kp a atteint 5 (tempête G1) ou plus.',
    tonightLink: (kp) => `Kp ${kp} aujourd’hui : où les voir ? →`,
  },
  pageFaq: {
    monthOddsQ: (name, month) => `Quelles sont les chances de voir des aurores boréales à ${name} en ${month} ?`,
    monthElsewhereQ: (month) => `Où les chances de voir une aurore sont-elles les meilleures en ${month} ?`,
    monthElsewhereA: (month, list) => `Parmi les autres destinations que nous suivons, les meilleures chances en ${month} sont à ${list} (part des nuits avec une vraie fenêtre d’observation).`,
    bestTimeQ: (name) => `Quelle est la meilleure période pour voir des aurores boréales à ${name} ?`,
    bestTimeA: (name, month, odds) => `${month} offre à ${name} ses meilleures chances : en moyenne ${odds} % des nuits offrent une vraie fenêtre d’observation, d’après des décennies de données géomagnétiques et dix ans d’historique nuageux.`,
    seasonQ: (name) => `Quels mois peut-on voir des aurores à ${name} ?`,
    seasonA: (name, from, to, months) => `La saison des aurores à ${name} va de ${from} à ${to}, soit environ ${months} mois avec assez d’obscurité. En dehors, le ciel ne devient jamais assez sombre.`,
    seasonAllYearA: (name) => `${name} a assez d’obscurité pour les aurores tous les mois de l’année, même si les chances varient beaucoup selon la saison.`,
    compareQ: (a, b) => `${a} ou ${b} : quelle destination pour les aurores boréales ?`,
  },
  meta: {
    siteTitle: 'Les aurores sont-elles visibles ? Prévision du soir',
    siteDescription:
      'Une réponse claire à une question : verrez-vous des aurores boréales cette nuit ? Scores de visibilité en direct et statistiques mensuelles pour les meilleures destinations au monde.',
    destTitle: (name) => `Aurores visibles à ${name} cette nuit ? Prévision en direct`,
    destDescription: (name, country) =>
      `Score de visibilité des aurores en direct pour ${name}, ${country} : obscurité, activité solaire, nuages et lune combinés en une réponse pour ce soir, plus un aperçu sur 7 nuits.`,
    bestTimeTitle: (name, year) =>
      `Meilleure période pour les aurores à ${name} (${year}, mois par mois)`,
    bestTimeDescription: (name, kpFrom, kpTo) =>
      `Quel mois offre les meilleures chances d’aurores à ${name} ? Statistiques des 12 mois, calculées sur les archives géomagnétiques ${kpFrom}–${kpTo} et dix ans de nuages.`,
    monthTitle: (name, month, oddsPart) => `Aurores boréales à ${name} en ${month} : ${oddsPart}`,
    monthOddsPart: (odds) => `${odds} % des nuits`,
    monthOddsFallback: 'Statistiques réelles',
    monthDescription: (name, month, kpFrom, kpTo) =>
      `Peut-on voir des aurores à ${name} en ${month} ? Statistiques honnêtes issues des archives géomagnétiques ${kpFrom}–${kpTo} et de dix ans de nuages locaux : heures sombres, chances de ciel dégagé et vraie limite du mois.`,
    destinationsTitle: 'Toutes les destinations aurores : la prévision de cette nuit',
    destinationsDescription:
      'Toutes les destinations du site — Tromsø, Abisko, Levi, Lofoten, Rovaniemi, Reykjavík, Fairbanks et Yellowknife — chacune avec son score de visibilité de la nuit.',
  },
  notFound: {
    title: 'Cette page est dans le noir',
    body: { pre: 'Rien n’habite à cette adresse. Essayez le ', link: 'tableau du soir', post: ' — il liste toutes les destinations du site.' },
  },
  maps: {
    ovalHeading: 'Où sont les aurores en ce moment',
    ovalCredit: (t) => `Prévision des aurores en direct de la NOAA, valable pour ${t} UTC.`,
    ovalAria: 'Carte de l’Arctique vue du dessus du pôle Nord, avec l’ovale auroral actuel et les destinations.',
    skyHeading: (name) => `Carte des nuages de cette nuit autour de ${name}`,
    skyIntro: 'Sombre signifie ciel dégagé, voile blanc signifie nuages. Faites défiler les heures sombres de la nuit pour voir où se déplacent les trouées, et vérifiez la couverture à chaque point d’observation numéroté. La mesure est la même que pour le score : les nuages hauts et fins comptent moins que les nuages bas.',
    sliderLabel: 'Heure locale',
    legendClear: 'Dégagé',
    legendOvercast: 'Couvert',
    skyAria: (name) => `Carte de prévision nuageuse autour de ${name} avec les points d’observation numérotés`,
    spotTonight: (pct, hhmm) => `Cette nuit : ${pct} % de nuages en moyenne, ciel le plus dégagé vers ${hhmm}`,
    skyCredit: 'Nuages : modèles de prévision Open-Meteo · Côtes : Natural Earth',
    ovalSubtitle: 'Ovale auroral en direct, avec les nuages de cette nuit à chaque destination',
    markerCloud: (name, pct) => `${name} : ${pct} % de nuages cette nuit`,
    regions: {
      northAmerica: 'Amérique du Nord',
      greenland: 'Groenland',
      europe: 'Europe',
      asia: 'Asie',
      arcticCircle: 'Cercle polaire',
    },
  },
  glossary: {
    kp: 'Le Kp mesure l’agitation du champ magnétique terrestre, de 0 (calme) à 9 (tempête sévère). Plus il monte, plus l’aurore se voit loin du pôle.',
    ovalLegend: { aurora: 'Aurore actuelle (plus vif = plus fort)', daylight: 'Jour', clear: 'Ciel dégagé cette nuit', partly: 'Quelques nuages', cloudy: 'Nuageux' },
  },
};
