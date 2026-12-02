import type { FactorName } from '@/lib/types';
import type { KpBand } from '@/lib/storm';

export interface FaqItem {
  q: string;
  a: string;
}

/**
 * Every user-facing string on the site. Functions where grammar or
 * word order varies between languages. Keys grouped by feature.
 */
export interface Messages {
  ui: {
    navHome: string;
    navStorm: string;
    navMethodology: string;
    navFaq: string;
    navAbout: string;
    navPrivacy: string;
    navTerms: string;
    footerCredits: { spaceWeatherFrom: string; and: string; weatherBy: string; tail: string };
    footerCommission: string;
    trustpilot: string;
    languageSwitcher: string;
    footerBestTimeHeading: string;
    footerAllDestinations: string;
    navDestinations: string;
    /** Short labels under the mobile tab-bar icons. */
    tabs: { home: string; destinations: string; storm: string; methodology: string; faq: string };
  };
  limiting: Record<FactorName, string> & { none: string };
  factors: {
    names: Record<FactorName, string>;
    explainers: Record<FactorName, string>;
    weakSpot: string;
  };
  verdict: {
    headline: (name: string, labelHeadline: string) => string;
    hourByHour: string;
    bestWindow: (window: string) => string;
    factorsAt: (hhmm: string) => string;
    updated: (hhmm: string) => string;
    blockTitle: (hhmm: string, score: string, kp: string) => string;
  };
  board: {
    bestWindowTonight: (window: string) => string;
    bestWindowOvernight: (window: string, date: string) => string;
    unavailable: string;
    mostVisited: string;
    prev: string;
    next: string;
  };
  strip: { tonight: string; roughEstimate: string };
  weather: { temp: string; wind: string; cloudNow: string; clearingAt: (hhmm: string) => string };
  banner: { kpDown: string; cloudDown: string };
  home: {
    title: string;
    intro: string;
    allDestinations: (n: number) => string;
    bookHeading: string;
    bookIntro: string;
    compareLine: { pre: string; mid: string; post: string };
    outlookHeading: string;
    faqHeading: string;
    faqMore: { pre: string; link: string };
    fullYear: string;
  };
  dest: {
    weekHeading: string;
    weekNote: (name: string) => { pre: string; link: string; post: string };
    conditionsHeading: string;
    spotsHeading: string;
    webcamsHeading: string;
    webcamsIntro: (name: string) => string;
    toursHeading: string;
    toursIntro: string;
    compareHeading: (name: string) => string;
    faqHeading: string;
    noForecastTitle: (name: string) => string;
    noForecastBody: string;
    vs: string;
    /** Rendered after the highlighted percentage */
    compareHintTail: (ownName: string, ownPct: number, month: string, monthPct: number) => string;
  };
  destinations: {
    monthMatrixHeading: string;
    monthMatrixIntro: string;
    title: string;
    intro: (n: number) => string;
  };
  bestTime: {
    title: (name: string) => string;
    intro: (name: string, kpFrom: number, kpTo: number, cloudFrom: number, cloudTo: number) => string;
    howToRead: string;
    topMonthsHeading: string;
    monthItem: (odds: number) => string;
    describe: (dark: number, kpPct: number, clearPct: number) => string;
    midnightSunNote: string;
    equinoxPara: string;
    backLine: { pre: string; link: (name: string) => string; post: string };
    monthsShortNote: string;
  };
  monthPage: {
    h1: (name: string, month: string) => string;
    statWindow: string;
    statDark: string;
    statKp: string;
    statClear: string;
    yearHeading: (month: string) => string;
    elsewhereHeading: (month: string) => string;
    midnightSun: string;
    pctOfNights: (odds: number) => string;
    sourcesLine: (kpFrom: number, kpTo: number, cloudFrom: number, cloudTo: number, name: string) => { pre: string; methodologyLink: string; mid: string; forecastLink: (name: string) => string; post: string };
    prevNext: (month: string, name: string) => string;
    fullYearOverview: string;
  };
  monthCopy: {
    headlineImpossible: (name: string, month: string) => string;
    headlineExcellent: (name: string, month: string, odds: number) => string;
    headlineGood: (name: string, month: string, odds: number) => string;
    headlineFair: (name: string, month: string, odds: number) => string;
    headlinePoor: (name: string, month: string, odds: number) => string;
    impossiblePara1: (name: string, month: string) => string;
    impossiblePara2: (month: string) => string;
    numbersPara: (month: string, name: string, dark: number, kpPct: number, clearPct: number) => string;
    cloudsLimiter: (month: string) => string;
    kpLimiter: (month: string) => string;
    luckLimiter: (month: string) => string;
    equinoxPara: (month: string) => string;
  };
  compare: {
    title: (a: string, b: string) => string;
    h1: (a: string, b: string) => string;
    verdictTie: (a: string, aPct: number, b: string, bPct: number) => string;
    verdictWinner: (winner: string, wPct: number, loser: string, lPct: number, month: string, monthPct: number) => string;
    monthByMonth: string;
    twoTrips: string;
    tonightLink: string;
    bestTimeLink: string;
    moreHeading: string;
    table: {
      country: string;
      kpNeeded: string;
      seasonLength: string;
      bestMonth: string;
      seasonAvg: string;
      clearShare: string;
    };
  };
  storm: {
    title: string;
    description: string;
    navLabel: string;
    kpNow: (kind: string) => string;
    feedDown: string;
    yesHeadline: (level: string, name: string) => { pre: string; levelText: string; post: string };
    noHeadline: string;
    unknownHeadline: string;
    yesPara: string;
    noPara: string;
    allScoresLink: (count: number) => string;
    next3Heading: string;
    outlookHeading: string;
    scaleHeading: string;
    scaleCols: { level: string; kp: string; meaning: string };
    gNames: Record<'G0' | 'G1' | 'G2' | 'G3' | 'G4' | 'G5', string>;
    gMeanings: Record<'G0' | 'G1' | 'G2' | 'G3' | 'G4' | 'G5', string>;
    faqHeading: string;
    faq: FaqItem[];
    methodologyLine: { pre: string; link: string; post: string };
    bandLegend: Record<KpBand, string>;
    bandMeaning: Record<KpBand, string>;
    barTooltip: (date: string, kp: number, level: string) => string;
    dayAria: (date: string, kp: string, explain: string) => string;
    dayExplain: (level: string, name: string, meaning: string) => string;
  };
  /** /storm/[date]: one storm night, measured (GFZ) or forecast (NOAA) */
  stormNight: {
    title: (kp: string, date: string) => string;
    description: (kp: string, level: string, date: string) => string;
    h1Past: (kp: string, date: string) => string;
    h1Today: (kp: string) => string;
    h1Upcoming: (kp: string, date: string) => string;
    leadMeasured: string;
    leadForecast: string;
    quietLead: string;
    timelineHeading: string;
    forecastTag: string;
    reachHeading: string;
    reach: Record<'visible' | 'horizon' | 'none', string>;
    needsKp: (kp: number) => string;
    reachNote: string;
    liveLink: string;
    archiveHeading: string;
    archiveNote: string;
    tonightLink: (kp: string) => string;
  };
  faqPage: {
    title: string;
    description: string;
    h1: string;
    intro: { pre: string; link: string; post: string };
    items: FaqItem[];
  };
  /** FAQPage JSON-LD on month, best-time and compare pages */
  pageFaq: {
    monthOddsQ: (name: string, month: string) => string;
    monthElsewhereQ: (month: string) => string;
    monthElsewhereA: (month: string, list: string) => string;
    bestTimeQ: (name: string) => string;
    bestTimeA: (name: string, month: string, odds: number) => string;
    seasonQ: (name: string) => string;
    seasonA: (name: string, from: string, to: string, months: number) => string;
    seasonAllYearA: (name: string) => string;
    compareQ: (a: string, b: string) => string;
  };
  meta: {
    siteTitle: string;
    siteDescription: string;
    destTitle: (name: string) => string;
    destDescription: (name: string, country: string) => string;
    bestTimeTitle: (name: string, year: number) => string;
    bestTimeDescription: (name: string, kpFrom: number, kpTo: number) => string;
    monthTitle: (name: string, month: string, oddsPart: string) => string;
    monthOddsPart: (odds: number) => string;
    monthOddsFallback: string;
    monthDescription: (name: string, month: string, kpFrom: number, kpTo: number) => string;
    destinationsTitle: string;
    destinationsDescription: string;
  };
  maps: {
    ovalHeading: string;
    /** "HH:MM" UTC of the model's validity time */
    ovalCredit: (t: string) => string;
    ovalAria: string;
    skyHeading: (name: string) => string;
    skyIntro: string;
    sliderLabel: string;
    legendClear: string;
    legendOvercast: string;
    skyAria: (name: string) => string;
    spotTonight: (pct: number, hhmm: string) => string;
    skyCredit: string;
    ovalSubtitle: string;
    markerCloud: (name: string, pct: number) => string;
    regions: { northAmerica: string; greenland: string; europe: string; asia: string; arcticCircle: string };
  };
  notFound: { title: string; body: { pre: string; link: string; post: string } };
  /** Plain-language definitions for the jargon a tourist meets on the page. */
  glossary: {
    kp: string;
    ovalLegend: { aurora: string; daylight: string; clear: string; partly: string; cloudy: string };
  };
}
