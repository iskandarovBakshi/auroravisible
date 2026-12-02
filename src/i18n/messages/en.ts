import type { Messages } from '@/i18n/types';
import { SITE_FAQ_EN } from './faq-en';

export const en: Messages = {
  ui: {
    navHome: 'Home',    navStorm: 'Storm tracker',
    navMethodology: 'How scores work',
    navFaq: 'FAQ',
    navAbout: 'About',
    navPrivacy: 'Privacy',
    navTerms: 'Terms',
    footerCredits: {
      spaceWeatherFrom: 'Space weather from',
      and: 'and',
      weatherBy: 'Weather by',
      tail: 'Scores are estimates, not promises. The sky does what it wants.',
    },
    footerCommission:
      'Some tour links may earn a commission at no cost to you; they never influence a score.',
    trustpilot: 'Review us on Trustpilot',
    languageSwitcher: 'Language',
    footerBestTimeHeading: 'Best time to visit',
    footerAllDestinations: 'All destinations',
    navDestinations: 'Destinations',
    tabs: { home: 'Home', destinations: 'Places', storm: 'Storm', methodology: 'Scores', faq: 'FAQ' },
  },
  limiting: {
    darkness: 'The sky never gets properly dark',
    geomagnetic: 'The sun is quiet — not enough geomagnetic activity',
    sky: 'Clouds are the problem',
    moon: 'A bright moon is washing out the faint detail',
    none: 'Conditions are on your side',
  },
  factors: {
    names: {
      darkness: 'Dark sky',
      geomagnetic: 'Solar activity',
      sky: 'Clear sky',
      moon: 'Moon-free sky',
    },
    explainers: {
      darkness:
        'How dark the sky gets at the best moment tonight — the sun must sit well below the horizon. Midnight sun drags this to zero, polar night keeps it at 100%.',
      geomagnetic:
        'Forecast geomagnetic activity (Kp) measured against what this location needs for overhead aurora. Full bar means the oval should reach you.',
      sky: 'How much sky the clouds leave open. Low cloud blocks the view completely; thin, high cirrus only softens it.',
      moon: 'How little the moon gets in the way. 100% means it is down or faint. A bright moon above the horizon washes out faint detail, but never hides a strong display.',
    },
    weakSpot: "— tonight's weak spot",
  },
  verdict: {
    headline: (name, label) => `${name} tonight: ${label}`,
    hourByHour: 'Tonight, hour by hour (local time)',
    bestWindow: (window) => `Best window: ${window}`,
    factorsAt: (hhmm) => `At ${hhmm}, the best moment tonight`,
    updated: (hhmm) => `Forecast assembled ${hhmm}. Refreshes every 30 minutes.`,
    blockTitle: (hhmm, score, kp) => `${hhmm} local — score ${score}, Kp ${kp}`,
  },
  board: {
    bestWindowTonight: (window) => `Best around ${window} tonight`,
    bestWindowOvernight: (window, date) => `Best around ${window} overnight into ${date}`,
    unavailable: 'Forecast unavailable',
    mostVisited: 'Most visited',
    prev: 'Previous destination',
    next: 'Next destination',
  },
  strip: { tonight: 'Tonight', roughEstimate: 'rough estimate' },
  weather: {
    temp: 'Air temperature',
    wind: 'Wind',
    cloudNow: 'Cloud cover now',
    clearingAt: (hhmm) => `Cloudy now, expected to clear around ${hhmm}.`,
  },
  banner: {
    kpDown:
      'The NOAA space-weather feed is not responding, so scores cannot be computed right now. Check back shortly.',
    cloudDown:
      'The cloud forecast is temporarily unavailable — scores assume a clear sky until it returns.',
  },
  home: {
    title: 'Will you see the northern lights tonight?',
    intro:
      "Tonight's aurora chances for Tromsø, Abisko, Rovaniemi, Reykjavík, Fairbanks and more, scored from darkness, solar activity, clouds and moonlight. Updated every 30 minutes.",
    allDestinations: (n) => `All ${n} destinations`,
    bookHeading: 'When should you book?',
    bookIntro:
      "Tonight's forecast only matters once you are there. For choosing when to go, here is each destination's best month: the share of nights offering a real viewing window, computed from 30 years of geomagnetic records and 10 years of local cloud history.",
    compareLine: {
      pre: 'Torn between two places? Compare them head to head: ',
      mid: ', ',
      post: ", or any pair from a destination's page.",
    },
    outlookHeading: 'Solar activity: the next 4 weeks',
    faqHeading: 'Before you plan',
    faqMore: {
      pre: 'More of these (moonlight, phone cameras, whether tours are worth it) in ',
      link: 'the full FAQ',
    },
    fullYear: 'full year',
  },
  dest: {
    weekHeading: 'The next seven nights',
    weekNote: (name) => ({
      pre: "The first three nights use NOAA's detailed Kp forecast. Beyond that, scores lean on the rougher 27-day outlook, so read them as tendencies rather than firm forecasts. Planning further ahead? See ",
      link: `the best time of year for ${name}`,
      post: '.',
    }),
    conditionsHeading: 'Conditions right now',
    spotsHeading: 'Where to watch from',
    webcamsHeading: 'Check the sky yourself',
    webcamsIntro: (name) => `Live cameras near ${name}:`,
    toursHeading: 'Guided chases',
    toursIntro:
      'On marginal nights a local guide who can drive toward clear sky beats standing still. These are well-reviewed options:',
    compareHeading: (name) => `How does ${name} compare?`,
    faqHeading: 'Common questions',
    noForecastTitle: (name) => `${name}: no forecast right now`,
    noForecastBody:
      "The space-weather feed is not answering, so tonight's score cannot be computed. The rest of this page still works.",
    vs: 'vs',
    compareHintTail: (ownName, ownPct, month, monthPct) =>
      `vs ${ownName} ${ownPct}% of season nights — peaks ${month} (${monthPct}%)`,
  },
  destinations: {
    monthMatrixHeading: 'Plan by month',
    monthMatrixIntro: 'Every month with real darkness, with its share of nights that offer a viewing window.',
    title: 'Every destination, tonight',
    intro: (n) =>
      `The full board: all ${n} places this site covers, most visited first, each with tonight's visibility score. Each one links to its live forecast, viewing spots, webcams and month-by-month odds.`,
  },
  bestTime: {
    title: (name) => `The best time to see the northern lights in ${name}`,
    intro: (name, kpFrom, kpTo, cloudFrom, cloudTo) =>
      `Each bar is the share of nights that offered a real viewing window: geomagnetic activity above the local threshold, plus at least one dark hour with a mostly clear sky. Computed from ${kpFrom}–${kpTo} Kp records (GFZ Potsdam) and ${cloudFrom}–${cloudTo} hourly cloud history for ${name} itself, not generic Arctic averages.`,
    howToRead: 'How to read this',
    topMonthsHeading: 'The three months to aim for',
    monthItem: (odds) => `${odds}% of nights.`,
    describe: (dark, kpPct, clearPct) =>
      `With about ${dark} dark hours a night, geomagnetic activity reaches viewing levels on ${kpPct}% of days, and ${clearPct}% of nights offer a clear window.`,
    midnightSunNote:
      'The midnight sun keeps the sky bright all night, so no aurora is visible whatever the sun does.',
    equinoxPara:
      'Two patterns show up at every aurora destination. The months around the equinoxes (March and September) run geomagnetically hotter, thanks to the Russell-McPherron effect, while midwinter trades more dark hours for more cloud. Local climate decides the winner, which is why each destination’s chart looks different.',
    backLine: {
      pre: 'Ready to check conditions? Back to ',
      link: (name) => `tonight's ${name} forecast`,
      post: '.',
    },
    monthsShortNote: 'midnight sun',
  },
  monthPage: {
    h1: (name, month) => `Northern lights in ${name} in ${month}`,
    statWindow: 'of nights offer a window',
    statDark: 'of darkness per night',
    statKp: 'of days with enough solar activity',
    statClear: 'of nights with a clear hour',
    yearHeading: (month) => `${month} against the rest of the year`,
    elsewhereHeading: (month) => `${month} at other aurora destinations`,
    midnightSun: 'midnight sun',
    pctOfNights: (odds) => `${odds}% of nights`,
    sourcesLine: (kpFrom, kpTo, cloudFrom, cloudTo, name) => ({
      pre: `Numbers come from ${kpFrom}–${kpTo} Kp records (GFZ Potsdam) and ${cloudFrom}–${cloudTo} hourly cloud history for ${name} itself; the full method is on the `,
      methodologyLink: 'methodology page',
      mid: '. Travelling soon? Check ',
      forecastLink: (n) => `tonight's live ${n} forecast`,
      post: '.',
    }),
    prevNext: (month, name) => `${month} in ${name}`,
    fullYearOverview: 'full year overview',
  },
  monthCopy: {
    headlineImpossible: (name, month) =>
      `No. The midnight sun keeps ${name}'s sky bright all ${month}.`,
    headlineExcellent: (name, month, odds) =>
      `${name} in ${month} is one of its best bets: a real viewing window on ${odds}% of nights.`,
    headlineGood: (name, month, odds) =>
      `${name} in ${month} is a solid choice: a real viewing window on ${odds}% of nights.`,
    headlineFair: (name, month, odds) =>
      `${name} in ${month} offers a viewing window on ${odds}% of nights. Possible, with patience.`,
    headlinePoor: (name, month, odds) =>
      `${name} in ${month} is a long shot: a window on only ${odds}% of nights.`,
    impossiblePara1: (name, month) =>
      `At ${name}'s latitude the sun never drops far enough below the horizon in ${month} for the sky to go properly dark. Aurora may well be happening overhead; you just cannot see it against a bright sky.`,
    impossiblePara2: (month) =>
      `If your dates are fixed to ${month}, no viewing spot or tour can fix the physics. Shift the trip toward the season edges instead: late August at the earliest, or spring before the light returns.`,
    numbersPara: (month, name, dark, kpPct, clearPct) =>
      `The numbers behind it: ${month} nights in ${name} average about ${dark} dark ${dark === 1 ? 'hour' : 'hours'}, geomagnetic activity reaches local viewing levels on ${kpPct}% of days, and ${clearPct}% of nights offer at least one reasonably clear hour after dark.`,
    cloudsLimiter: (month) =>
      `In ${month} the main obstacle is the sky itself: clouds spoil more nights than quiet solar activity does. Build in spare nights, and be ready to drive toward whatever gap the cloud forecast shows.`,
    kpLimiter: (month) =>
      `Geomagnetic activity is the limiter here: on many ${month} days the sun simply stays too quiet for this latitude. Watch the 3-day Kp forecast and plan flexible evenings around the active ones.`,
    luckLimiter: (month) =>
      `Neither clouds nor solar activity dominates; a failed ${month} night is usually plain bad luck. The insurance policy is booking several nights in a row.`,
    equinoxPara: (month) =>
      `${month} also benefits from the equinox effect: around the equinoxes the Earth's magnetic field couples more efficiently with the solar wind (the Russell-McPherron effect), and 30 years of records show measurably more active days than in midwinter.`,
  },
  compare: {
    title: (a, b) => `${a} vs ${b} for the Northern Lights: Which Should You Book?`,
    h1: (a, b) => `${a} vs ${b} for the northern lights`,
    verdictTie: (a, aPct, b, bPct) =>
      `On raw odds it is close to a dead heat: ${a} averages ${aPct}% of nights across its season, ${b} ${bPct}%. Choose on logistics, scenery and price rather than statistics.`,
    verdictWinner: (winner, wPct, loser, lPct, month, monthPct) =>
      `${winner} wins on the numbers: a viewing window on ${wPct}% of season nights against ${lPct}% for ${loser}, peaking in ${month} at ${monthPct}%.`,
    monthByMonth: 'Month by month',
    twoTrips: 'Two different trips',
    tonightLink: "Tonight's forecast",
    bestTimeLink: 'best time to go',
    moreHeading: 'More comparisons',
    table: {
      country: 'Country',
      kpNeeded: 'Solar activity needed (Kp threshold — lower is better)',
      seasonLength: 'Season length (months with dark skies)',
      bestMonth: 'Best month',
      seasonAvg: 'Season-average viewing nights',
      clearShare: 'Clear-night share across the season',
    },
  },
  storm: {
    title: 'Geomagnetic Storm Tracker: Is There an Aurora Storm Tonight?',
    description:
      'Live Kp index and NOAA G-scale storm level right now, the next three days of geomagnetic forecasts, and upcoming active days from the 27-day outlook, with its limits stated plainly.',
    navLabel: 'Storm tracker',
    kpNow: (kind) => `${kind} · planetary index right now`,
    feedDown: 'space-weather feed unavailable',
    yesHeadline: (level, name) => ({
      pre: 'Yes — a ',
      levelText: `${level} ${name.toLowerCase()}`,
      post: ' is in progress',
    }),
    noHeadline: 'No geomagnetic storm right now',
    unknownHeadline: 'Storm status unknown right now',
    yesPara:
      'The aurora is running brighter and further from the poles than usual tonight. Clouds and darkness still decide what you actually see, so check your destination below.',
    noPara:
      'Quiet to unsettled conditions. Arctic destinations under the auroral oval can still get good displays; a storm helps, but nobody needs one.',
    allScoresLink: (count) => `Tonight's scores for all ${count} destinations`,
    next3Heading: 'The next three days',
    outlookHeading: 'Kp index: the 27-day outlook',
    scaleHeading: 'The G-scale, translated',
    scaleCols: { level: 'Level', kp: 'Kp', meaning: 'What it means for aurora watchers' },
    gNames: {
      G0: 'No storm',
      G1: 'Minor storm',
      G2: 'Moderate storm',
      G3: 'Strong storm',
      G4: 'Severe storm',
      G5: 'Extreme storm',
    },
    gMeanings: {
      G0: 'Quiet to unsettled. Destinations under the auroral oval can still get good displays.',
      G1: 'Brighter Arctic displays; horizon glow from Scotland and the northern US.',
      G2: 'Strong overhead shows in the Arctic; visible across Scandinavia and Canada.',
      G3: 'Aurora reaches central Europe and the central US on clear nights.',
      G4: 'Rare: displays deep into mid-latitudes; Arctic skies can overwhelm cameras.',
      G5: 'Historic events (Carrington, May 2024): aurora at tropical latitudes.',
    },
    faqHeading: 'Storm questions',
    faq: [
      {
        q: 'Does a geomagnetic storm guarantee I will see the aurora?',
        a: 'No. A storm pushes the aurora brighter and further from the poles, but clouds, daylight and the midnight sun veto everything. Check your destination’s page; the score already combines the storm with local sky conditions.',
      },
      {
        q: 'How far south can a storm make the aurora visible?',
        a: 'Roughly: G1 reaches the far-northern US and Scotland on the horizon; G3 can reach the central US and Germany; a rare G4–G5 has lit skies as far south as Spain and Texas. Overhead displays still belong to the Arctic destinations.',
      },
      {
        q: 'How far ahead are storms predictable?',
        a: 'About three days with real skill, which is how long the solar wind takes to arrive after an eruption. The 27-day outlook only projects the sun’s rotation, so its active days are hints worth re-checking closer to the date.',
      },
    ],
    methodologyLine: {
      pre: 'How the rest of the forecast works (darkness, clouds, moonlight) is on the ',
      link: 'methodology page',
      post: '.',
    },
    bandLegend: {
      storm: 'Kp 5+ High chance',
      active: 'Kp 3-4 Good chance',
      quiet: 'Kp 1-2 Low chance',
    },
    bandMeaning: {
      storm:
        'Storm watch: aurora likely stronger and further south. Re-check the 3-day forecast as this date nears.',
      active: 'Decent activity. Good displays under the auroral oval if skies cooperate.',
      quiet: 'Quiet sun. Arctic destinations under the oval can still deliver.',
    },
    barTooltip: (date, kp, level) => `${date}: max Kp ${kp} (${level})`,
    dayAria: (date, kp, explain) => `${date}: max Kp ${kp}. ${explain}`,
    dayExplain: (level, name, meaning) => `${level} — ${name}: ${meaning}`,
  },
  faqPage: {
    title: 'Northern Lights Questions, Straight Answers',
    description:
      'What Kp do you really need? Does a full moon ruin it? Can your phone capture it? Short, specific answers to the questions every aurora trip raises.',
    h1: 'Aurora questions, straight answers',
    intro: {
      pre: 'The general questions every northern-lights trip raises. For questions about a specific place (thresholds, seasons, where to stand), each ',
      link: 'destination page',
      post: ' has its own section.',
    },
    items: SITE_FAQ_EN,
  },
  stormNight: {
    title: (kp, date) => `Kp ${kp} on ${date}: who could see the northern lights?`,
    description: (kp, level, date) => `Geomagnetic activity on ${date} peaked at Kp ${kp} (${level}). See which aurora destinations had the lights overhead, low on the horizon, or out of reach.`,
    h1Past: (kp, date) => `Kp ${kp} on ${date}: who could see it?`,
    h1Today: (kp) => `Kp ${kp} tonight: who can see it?`,
    h1Upcoming: (kp, date) => `Kp ${kp} forecast for ${date}: who could see it?`,
    leadMeasured: 'Measured Kp from GFZ Potsdam, in 3-hour blocks (UTC).',
    leadForecast: 'Partly a NOAA SWPC forecast: storms often arrive early, late or weaker than predicted, so check again on the night.',
    quietLead: 'No geomagnetic storm on this date: Kp stayed below 5.',
    timelineHeading: 'Kp through the day (UTC)',
    forecastTag: 'forecast',
    reachHeading: 'How far the aurora reached',
    reach: { visible: 'Visible', horizon: 'Low on the horizon', none: 'Out of reach' },
    needsKp: (kp) => `Needs Kp ${kp}`,
    reachNote: 'This compares the day\'s peak Kp with each destination\'s threshold. Clouds, daylight and the timing of the peak still decide what anyone actually saw.',
    liveLink: 'Live storm tracker and 27-day outlook',
    archiveHeading: 'Recent storm nights',
    archiveNote: 'Days in the past year when Kp reached 5 (a G1 storm) or more.',
    tonightLink: (kp) => `Kp ${kp} today: who can see it? →`,
  },
  pageFaq: {
    monthOddsQ: (name, month) => `What are the odds of seeing the northern lights in ${name} in ${month}?`,
    monthElsewhereQ: (month) => `Where are the best odds of seeing the aurora in ${month}?`,
    monthElsewhereA: (month, list) => `Among the other destinations we track, the best odds in ${month} are in ${list} (share of nights with a real viewing window).`,
    bestTimeQ: (name) => `When is the best time to see the northern lights in ${name}?`,
    bestTimeA: (name, month, odds) => `${month} gives ${name} its best odds: on average ${odds}% of nights offer a real viewing window, based on decades of geomagnetic records and ten years of cloud history.`,
    seasonQ: (name) => `Which months can you see the aurora in ${name}?`,
    seasonA: (name, from, to, months) => `The aurora season in ${name} runs from ${from} to ${to}, about ${months} months with enough darkness. Outside it, the sky never gets dark enough.`,
    seasonAllYearA: (name) => `${name} gets enough darkness for aurora in every month of the year, though the odds change a lot with the seasons.`,
    compareQ: (a, b) => `Is ${a} or ${b} better for the northern lights?`,
  },
  meta: {
    siteTitle: 'Northern Lights Forecast Tonight: Will You See the Aurora?',
    siteDescription:
      'A plain answer to one question: will you see the northern lights tonight? Live visibility scores and month-by-month odds for the world’s best aurora destinations.',
    destTitle: (name) => `Will You See the Northern Lights in ${name} Tonight? Live Forecast`,
    destDescription: (name, country) =>
      `Live northern lights visibility score for ${name}, ${country}: darkness, solar activity, cloud cover and moonlight combined into tonight's answer, plus a 7-night outlook.`,
    bestTimeTitle: (name, year) =>
      `Best Time to See the Northern Lights in ${name} (${year} Month-by-Month Odds)`,
    bestTimeDescription: (name, kpFrom, kpTo) =>
      `Which month gives you the best chance of aurora in ${name}? Odds for all 12 months, computed from ${kpFrom}-${kpTo} geomagnetic records and ten years of cloud history.`,
    monthTitle: (name, month, oddsPart) => `Northern Lights in ${name} in ${month}: ${oddsPart}`,
    monthOddsPart: (odds) => `${odds}% of Nights`,
    monthOddsFallback: 'Real Odds',
    monthDescription: (name, month, kpFrom, kpTo) =>
      `Can you see the aurora in ${name} in ${month}? Real odds from ${kpFrom}–${kpTo} geomagnetic records and ten years of local cloud history: dark hours, clear-sky chances and what actually limits the month.`,
    destinationsTitle: 'All Aurora Destinations: Tonight’s Forecast',
    destinationsDescription:
      'Every destination this site covers, from Tromsø and Abisko to Fairbanks and Yellowknife, each with tonight’s northern lights visibility score.',
  },
  notFound: {
    title: 'That page is dark',
    body: { pre: 'Nothing lives at this address. Try the ', link: 'tonight board', post: ' — it lists every destination this site covers.' },
  },
  maps: {
    ovalHeading: 'Where the aurora is right now',
    ovalCredit: (t) => `Live aurora forecast from NOAA, valid for ${t} UTC.`,
    ovalAria: 'Map of the Arctic seen from above the North Pole, showing the current aurora oval and the destinations.',
    skyHeading: (name) => `Tonight’s cloud map around ${name}`,
    skyIntro: 'Dark means clear sky; white haze means cloud. Slide through tonight’s dark hours to see where the gaps move, and check the cloud at each numbered viewing spot. It uses the same cloud measure as the score, so thin high cloud counts for less than low cloud.',
    sliderLabel: 'Hour, local time',
    legendClear: 'Clear',
    legendOvercast: 'Overcast',
    skyAria: (name) => `Cloud forecast map around ${name} with numbered viewing spots`,
    spotTonight: (pct, hhmm) => `Tonight: ${pct}% cloud on average, clearest around ${hhmm}`,
    skyCredit: 'Cloud: Open-Meteo forecast models · Coastlines: Natural Earth',
    ovalSubtitle: 'Live auroral oval, with tonight’s cloud at each destination',
    markerCloud: (name, pct) => `${name}: ${pct}% cloud tonight`,
    regions: {
      northAmerica: 'North America',
      greenland: 'Greenland',
      europe: 'Europe',
      asia: 'Asia',
      arcticCircle: 'Arctic Circle',
    },
  },
  glossary: {
    kp: 'Kp measures how stirred-up Earth\'s magnetic field is, from 0 (calm) to 9 (severe storm). The higher it climbs, the further from the pole the aurora reaches.',
    ovalLegend: { aurora: 'Aurora now (brighter = stronger)', daylight: 'Daylight', clear: 'Clear tonight', partly: 'Some cloud', cloudy: 'Cloudy' },
  },
};
