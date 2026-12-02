import type { Messages } from '@/i18n/types';
import { SITE_FAQ_KO } from './faq-ko';

export const ko: Messages = {
  ui: {
    navHome: '홈',    navStorm: '자기폭풍 트래커',
    navMethodology: '점수 산출 방식',
    navFaq: '자주 묻는 질문',
    navAbout: '소개',
    navPrivacy: '개인정보처리방침',
    navTerms: '이용약관',
    footerCredits: {
      spaceWeatherFrom: '우주 기상 데이터:',
      and: '및',
      weatherBy: '기상 데이터:',
      tail: '점수는 정직한 추정치일 뿐 약속이 아닙니다 — 하늘은 제멋대로니까요.',
    },
    footerCommission:
      '일부 투어 링크에서 수수료를 받을 수 있지만, 추가 비용은 발생하지 않으며 점수에 영향을 주는 일도 결코 없습니다.',
    trustpilot: 'Trustpilot에 리뷰 남기기',
    languageSwitcher: '언어',
    footerBestTimeHeading: '방문 최적 시기',
    footerAllDestinations: '모든 여행지',
    navDestinations: '여행지',
    tabs: { home: '홈', destinations: '여행지', storm: '폭풍', methodology: '점수', faq: 'FAQ' },
  },
  limiting: {
    darkness: '하늘이 제대로 어두워지지 않습니다',
    geomagnetic: '태양이 조용합니다 — 지자기 활동이 부족합니다',
    sky: '구름이 문제입니다',
    moon: '밝은 달이 희미한 디테일을 씻어 내고 있습니다',
    none: '조건이 당신 편입니다',
  },
  factors: {
    names: {
      darkness: '어두운 하늘',
      geomagnetic: '태양 활동',
      sky: '맑은 하늘',
      moon: '달빛 없는 하늘',
    },
    explainers: {
      darkness:
        '오늘 밤 가장 좋은 순간에 하늘이 얼마나 어두워지는지 — 태양이 지평선 아래로 충분히 내려가야 합니다. 백야는 이 값을 0으로 끌어내리고, 극야는 100%로 유지합니다.',
      geomagnetic:
        '예보된 지자기 활동(Kp)을, 이 지역 머리 위에 오로라가 뜨는 데 필요한 값과 비교한 것입니다. 막대가 가득 차면 오로라 오벌이 이곳까지 닿을 것입니다.',
      sky: '구름이 하늘을 얼마나 열어 두는지. 낮은 구름은 시야를 완전히 가리고, 얇고 높은 권운은 살짝 부옇게 만드는 정도입니다.',
      moon: '달이 얼마나 방해하지 않는지. 100%는 달이 졌거나 어둡다는 뜻입니다. 지평선 위의 밝은 달은 희미한 디테일을 씻어 내지만, 강한 오로라를 감추지는 못합니다.',
    },
    weakSpot: ' — 오늘 밤의 약점',
  },
  verdict: {
    headline: (name, label) => `오늘 밤 ${name}: ${label}`,
    hourByHour: '오늘 밤 시간대별 추이(현지 시간)',
    bestWindow: (window) => `최적 시간대: ${window}`,
    factorsAt: (hhmm) => `${hhmm} 기준, 오늘 밤 가장 좋은 때`,
    updated: (hhmm) => `${hhmm}에 작성된 예보. 30분마다 갱신됩니다.`,
    blockTitle: (hhmm, score, kp) => `현지 ${hhmm} — 점수 ${score}, Kp ${kp}`,
  },
  board: {
    bestWindowTonight: (window) => `오늘 밤 ${window}경이 최적`,
    bestWindowOvernight: (window, date) => `${date}(으)로 넘어가는 밤 ${window}경이 최적`,
    unavailable: '예보를 불러올 수 없습니다',
    mostVisited: '가장 인기',
    prev: '이전 여행지',
    next: '다음 여행지',
  },
  strip: { tonight: '오늘 밤', roughEstimate: '대략적 추정' },
  weather: {
    temp: '기온',
    wind: '바람',
    cloudNow: '현재 구름량',
    clearingAt: (hhmm) => `지금은 흐림, ${hhmm}쯤 갤 것으로 예상됩니다.`,
  },
  banner: {
    kpDown:
      'NOAA 우주 기상 피드가 응답하지 않아 지금은 점수를 계산할 수 없습니다. 잠시 후 다시 확인해 주세요.',
    cloudDown:
      '구름 예보를 일시적으로 사용할 수 없습니다 — 복구될 때까지 점수는 맑은 하늘을 가정합니다.',
  },
  home: {
    title: '오늘 밤 하늘이 도와주는 곳',
    intro:
      'Tromsø, Abisko, Rovaniemi, Reykjavík, Fairbanks 등에서 오늘 밤 오로라를 볼 가능성을 어둠, 태양 활동, 구름, 달빛으로 계산합니다. 30분마다 갱신.',
    allDestinations: (n) => `전체 ${n}개 지역`,
    bookHeading: '언제 예약해야 할까요?',
    bookIntro:
      '오늘 밤 예보는 현지에 있어야 비로소 의미가 있습니다. 여행 시기를 고를 수 있도록 지역별 최고의 달을 정리했습니다 — 30년치 지자기 기록과 10년치 현지 구름 기록으로 계산한, 실제 관측 기회가 있는 밤의 비율입니다.',
    compareLine: {
      pre: '두 곳 사이에서 고민 중이신가요? 일대일로 비교해 보세요 — ',
      mid: ', ',
      post: ', 또는 각 지역 페이지에서 원하는 조합을 고를 수 있습니다.',
    },
    outlookHeading: '태양 활동: 앞으로 4주',
    faqHeading: '계획을 세우기 전에',
    faqMore: {
      pre: '달빛, 휴대폰 카메라, 투어의 가치 — 이런 질문의 나머지는 ',
      link: '전체 FAQ에서',
    },
    fullYear: '연중 전체',
  },
  dest: {
    weekHeading: '앞으로 7일 밤',
    weekNote: (name) => ({
      pre: '처음 3일 밤은 NOAA의 상세 Kp 예보를 사용합니다. 그 이후의 점수는 대략적인 27일 전망에 기대고 있으니, 경향으로만 받아들이고 약속으로 여기지 마세요. 더 먼 계획을 세우신다면 ',
      link: `${name} 오로라 관측 최적 시기`,
      post: '를 참고하세요.',
    }),
    conditionsHeading: '지금 이 순간의 조건',
    spotsHeading: '관측 명소',
    webcamsHeading: '직접 하늘 확인하기',
    webcamsIntro: (name) => `${name} 인근 실시간 카메라:`,
    toursHeading: '가이드와 함께하는 오로라 추격',
    toursIntro:
      '애매한 밤에는 맑은 하늘을 향해 차를 몰 수 있는 현지 가이드가 가만히 서서 기다리는 것보다 낫습니다. 후기가 좋은 선택지들입니다:',
    compareHeading: (name) => `${name}, 다른 곳과 비교하면?`,
    faqHeading: '자주 묻는 질문',
    noForecastTitle: (name) => `${name}: 지금은 예보가 없습니다`,
    noForecastBody:
      '우주 기상 피드가 응답하지 않아 오늘 밤 점수를 계산할 수 없습니다. 이 페이지의 나머지 정보는 그대로 이용하실 수 있습니다.',
    vs: 'vs',
    compareHintTail: (ownName, ownPct, month, monthPct) =>
      `${ownName}의 시즌 밤 ${ownPct}%와 비교 — 정점은 ${month}(${monthPct}%)`,
  },
  destinations: {
    monthMatrixHeading: '월별로 계획하기',
    monthMatrixIntro: '제대로 어두워지는 달과 관측 기회가 있는 밤의 비율.',
    title: '모든 지역, 오늘 밤',
    intro: (n) =>
      `전체 보드 — 이 사이트가 다루는 ${n}개 지역 전부를 인기순으로, 각 지역의 오늘 밤 가시성 점수와 함께 보여 줍니다. 각 지역에서 실시간 예보, 관측 명소, 웹캠, 월별 확률로 이동할 수 있습니다.`,
  },
  bestTime: {
    title: (name) => `${name}에서 오로라를 보기 가장 좋은 시기`,
    intro: (name, kpFrom, kpTo, cloudFrom, cloudTo) =>
      `각 막대는 실제 관측 기회가 있었던 밤의 비율입니다 — 지자기 활동이 현지 기준값을 넘고, 대체로 맑은 어두운 시간이 한 시간 이상 있었던 밤이죠. ${kpFrom}~${kpTo}년 Kp 기록(GFZ 포츠담)과 ${name} 바로 그곳의 ${cloudFrom}~${cloudTo}년 시간별 구름 기록으로 계산했습니다 — 두루뭉술한 북극권 평균이 아닙니다.`,
    howToRead: '읽는 법',
    topMonthsHeading: '노려야 할 세 달',
    monthItem: (odds) => `밤의 ${odds}%.`,
    describe: (dark, kpPct, clearPct) =>
      `하룻밤에 어둠이 약 ${dark}시간 이어지고, 지자기 활동은 ${kpPct}%의 날에 관측 수준에 도달하며, ${clearPct}%의 밤에는 맑은 시간대가 찾아옵니다.`,
    midnightSunNote:
      '백야 때문에 하늘이 밤새 밝습니다 — 태양이 무슨 일을 하든 오로라는 보이지 않습니다.',
    equinoxPara:
      '어느 오로라 명소에서나 두 가지 패턴이 나타납니다. 춘분·추분 전후의 달(3월과 9월)은 지자기적으로 더 뜨겁게 달아오르고 — 러셀-맥페론 효과 — 한겨울은 어두운 시간을 더 얻는 대신 구름도 늘어납니다. 승부를 가르는 것은 현지 기후이고, 그래서 지역마다 그래프 모양이 다릅니다.',
    backLine: {
      pre: '지금 조건을 확인할 준비가 되셨나요? ',
      link: (name) => `오늘 밤 ${name} 예보`,
      post: '로 돌아가기.',
    },
    monthsShortNote: '백야',
  },
  monthPage: {
    h1: (name, month) => `${month} ${name}의 오로라`,
    statWindow: '의 밤에 관측 기회',
    statDark: '의 하룻밤 어둠',
    statKp: '의 날에 충분한 태양 활동',
    statClear: '의 밤에 맑은 한 시간',
    yearHeading: (month) => `${month}과 나머지 달 비교`,
    elsewhereHeading: (month) => `${month}, 다른 오로라 여행지에서는`,
    midnightSun: '백야',
    pctOfNights: (odds) => `밤의 ${odds}%`,
    sourcesLine: (kpFrom, kpTo, cloudFrom, cloudTo, name) => ({
      pre: `수치는 ${kpFrom}~${kpTo}년 Kp 기록(GFZ 포츠담)과 ${name} 바로 그곳의 ${cloudFrom}~${cloudTo}년 시간별 구름 기록에 근거합니다 — 전체 방법은 `,
      methodologyLink: '산출 방식 페이지',
      mid: '에 있습니다. 곧 여행을 떠나신다면 ',
      forecastLink: (n) => `오늘 밤 ${n} 실시간 예보`,
      post: '를 확인하세요.',
    }),
    prevNext: (month, name) => `${month}의 ${name}`,
    fullYearOverview: '연중 전체 개요',
  },
  monthCopy: {
    headlineImpossible: (name, month) =>
      `보이지 않습니다 — ${month}의 ${name} 하늘은 백야로 밤새 밝습니다.`,
    headlineExcellent: (name, month, odds) =>
      `${month}의 ${name}는 최고의 선택지 가운데 하나입니다: 밤의 ${odds}%에 진짜 관측 기회가 찾아옵니다.`,
    headlineGood: (name, month, odds) =>
      `${month}의 ${name}는 견실한 선택입니다: 밤의 ${odds}%에 진짜 관측 기회가 찾아옵니다.`,
    headlineFair: (name, month, odds) =>
      `${month}의 ${name}는 밤의 ${odds}%에 관측 기회가 있습니다 — 인내심이 있다면 가능합니다.`,
    headlinePoor: (name, month, odds) =>
      `${month}의 ${name}는 승산이 낮은 도박입니다: 기회가 있는 밤이 ${odds}%에 불과합니다.`,
    impossiblePara1: (name, month) =>
      `${name}의 위도에서는 ${month}에 태양이 지평선 아래로 충분히 내려가지 않아 하늘이 제대로 어두워지지 않습니다. 머리 위에서 오로라가 춤추고 있을 수도 있지만, 밝은 하늘을 배경으로는 보이지 않을 뿐입니다.`,
    impossiblePara2: (month) =>
      `일정이 ${month}로 고정되어 있다면, 어떤 관측 명소나 투어도 물리 법칙을 바꿀 수 없습니다. 대신 여행을 시즌의 가장자리로 옮기세요 — 빨라야 8월 하순, 아니면 빛이 돌아오기 전의 봄입니다.`,
    numbersPara: (month, name, dark, kpPct, clearPct) =>
      `뒷받침하는 숫자: ${month} ${name}의 밤에는 평균 약 ${dark}시간의 어둠이 있고, 지자기 활동은 ${kpPct}%의 날에 현지 관측 수준에 도달하며, ${clearPct}%의 밤에는 해가 진 뒤 그런대로 맑은 시간이 한 시간 이상 있습니다.`,
    cloudsLimiter: (month) =>
      `${month}의 주된 장애물은 하늘 그 자체입니다 — 조용한 태양 활동보다 구름이 더 많은 밤을 망칩니다. 예비 밤을 일정에 넣고, 구름 예보가 보여 주는 틈을 향해 차를 몰 준비를 해 두세요.`,
    kpLimiter: (month) =>
      `여기서 발목을 잡는 것은 지자기 활동입니다. ${month}에는 태양이 이 위도에 비해 너무 조용한 날이 많습니다. 3일 Kp 예보를 주시하고, 활발한 날에 맞춰 저녁 일정을 유연하게 잡으세요.`,
    luckLimiter: (month) =>
      `구름도 태양 활동도 결정적이지 않습니다 — ${month}의 실패는 대개 그날 하룻밤의 운이 나빴을 뿐입니다. 정직한 보험은 며칠 밤을 연달아 머무는 것입니다.`,
    equinoxPara: (month) =>
      `${month}은 분점 효과의 덕도 봅니다. 춘분·추분 전후에는 지구 자기장이 태양풍과 더 효율적으로 결합하고(러셀-맥페론 효과), 30년치 기록에서도 한겨울보다 활발한 날이 측정 가능할 만큼 많습니다.`,
  },
  compare: {
    title: (a, b) => `오로라, ${a} vs ${b}: 어디를 예약해야 할까?`,
    h1: (a, b) => `오로라로 비교하는 ${a} vs ${b}`,
    verdictTie: (a, aPct, b, bPct) =>
      `순수 확률만 보면 거의 박빙입니다 — 시즌 전체에서 ${a}는 밤의 ${aPct}%, ${b}는 ${bPct}%입니다. 통계보다는 이동 편의, 풍경, 가격으로 고르세요.`,
    verdictWinner: (winner, wPct, loser, lPct, month, monthPct) =>
      `숫자로는 ${winner}의 승리입니다: 시즌 밤의 ${wPct}%에 관측 기회가 있어 ${loser}의 ${lPct}%를 앞서고, 정점은 ${month}의 ${monthPct}%입니다.`,
    monthByMonth: '월별 비교',
    twoTrips: '성격이 다른 두 여행',
    tonightLink: '오늘 밤 예보',
    bestTimeLink: '최적 시기',
    moreHeading: '다른 비교',
    table: {
      country: '국가',
      kpNeeded: '필요한 태양 활동(Kp 기준값 — 낮을수록 유리)',
      seasonLength: '시즌 길이(어두운 하늘이 있는 달 수)',
      bestMonth: '최고의 달',
      seasonAvg: '시즌 평균 관측 가능 밤',
      clearShare: '시즌 전체 맑은 밤 비율',
    },
  },
  storm: {
    title: '자기폭풍 트래커: 오늘 밤 오로라 폭풍이 일어나고 있을까?',
    description:
      '지금 이 순간의 Kp 지수와 NOAA G등급 폭풍 수준, 앞으로 3일간의 지자기 예보, 27일 전망 속 활동일 — 정직한 한계 설명과 함께.',
    navLabel: '자기폭풍 트래커',
    kpNow: (kind) => `${kind} · 현재 행성 지수`,
    feedDown: '우주 기상 피드를 사용할 수 없습니다',
    yesHeadline: (level, name) => ({
      pre: '네 — ',
      levelText: `${level}(${name})`,
      post: '이 진행 중입니다',
    }),
    noHeadline: '지금은 지자기 폭풍이 없습니다',
    unknownHeadline: '현재 폭풍 상황을 알 수 없습니다',
    yesPara:
      '오늘 밤 오로라는 평소보다 더 밝고, 극에서 더 먼 곳까지 내려와 있습니다. 실제로 무엇이 보일지는 여전히 구름과 어둠이 결정합니다 — 아래에서 목적지를 확인하세요.',
    noPara:
      '고요하거나 다소 불안정한 상태입니다. 오로라 오벌 아래의 북극권 지역에서는 그래도 좋은 오로라를 볼 수 있습니다 — 폭풍은 보너스일 뿐, 필수 조건이 아닙니다.',
    allScoresLink: (count) => `전체 ${count}개 지역의 오늘 밤 점수`,
    next3Heading: '앞으로 3일',
    outlookHeading: 'Kp 지수: 27일 전망',
    scaleHeading: 'G등급 풀이',
    scaleCols: { level: '등급', kp: 'Kp', meaning: '오로라 관측자에게 갖는 의미' },
    gNames: {
      G0: '폭풍 없음',
      G1: '소규모 폭풍',
      G2: '중간 규모 폭풍',
      G3: '강한 폭풍',
      G4: '심각한 폭풍',
      G5: '극심한 폭풍',
    },
    gMeanings: {
      G0: '고요하거나 다소 불안정한 상태. 오로라 오벌 아래의 지역에서는 그래도 좋은 오로라를 볼 수 있습니다.',
      G1: '북극권에서는 더 밝은 오로라. 스코틀랜드와 미국 북부에서는 지평선에 깔리는 빛.',
      G2: '북극권 머리 위로 강렬한 쇼. 스칸디나비아와 캐나다 전역에서 관측 가능.',
      G3: '맑은 밤이면 중부 유럽과 미국 중부까지 오로라가 닿습니다.',
      G4: '드묾 — 중위도 깊숙이까지 출현. 북극권 하늘은 카메라가 감당하지 못할 정도.',
      G5: '역사적 사건(캐링턴, 2024년 5월): 열대 위도에서도 오로라.',
    },
    faqHeading: '폭풍에 관한 질문',
    faq: [
      {
        q: '지자기 폭풍이 일어나면 오로라를 반드시 볼 수 있나요?',
        a: '아니요. 폭풍은 오로라를 더 밝게, 극에서 더 멀리까지 밀어내지만, 구름과 햇빛과 백야가 모든 것에 거부권을 쥐고 있습니다. 목적지 페이지를 확인하세요 — 점수에는 이미 폭풍과 현지 하늘 조건이 함께 반영되어 있습니다.',
      },
      {
        q: '폭풍이 오면 얼마나 남쪽까지 오로라가 보이나요?',
        a: '대략적인 기준: G1은 미국 최북부와 스코틀랜드의 지평선까지, G3는 미국 중부와 독일까지 닿을 수 있고, 드문 G4~G5는 스페인과 텍사스의 하늘까지 밝힌 적이 있습니다. 그래도 머리 위를 가득 채우는 오로라는 여전히 북극권 지역의 몫입니다.',
      },
      {
        q: '폭풍은 얼마나 미리 예측할 수 있나요?',
        a: '실질적인 정확도로는 약 3일 — 태양 분출 후 태양풍이 도달하는 데 걸리는 시간입니다. 27일 전망은 태양의 자전을 투영할 뿐이니, 그 활동일은 주목 신호로만 받아들이고 결코 약속으로 여기지 마세요.',
      },
    ],
    methodologyLine: {
      pre: '예보의 나머지 부분 — 어둠, 구름, 달빛 — 이 어떻게 작동하는지는 ',
      link: '산출 방식 페이지',
      post: '에 있습니다.',
    },
    bandLegend: {
      storm: 'Kp 5+ 가능성 높음',
      active: 'Kp 3-4 가능성 좋음',
      quiet: 'Kp 1-2 가능성 낮음',
    },
    bandMeaning: {
      storm:
        '폭풍 주의: 오로라가 더 강해지고 더 남쪽까지 내려올 가능성이 큽니다. 날짜가 다가오면 3일 예보를 다시 확인하세요.',
      active: '괜찮은 활동 — 하늘만 맑다면 오벌 아래에서 좋은 오로라를 기대할 수 있습니다.',
      quiet: '태양은 고요합니다. 그래도 오벌 아래의 북극권 지역이라면 볼 가능성이 남아 있습니다.',
    },
    barTooltip: (date, kp, level) => `${date}: 최대 Kp ${kp}(${level})`,
    dayAria: (date, kp, explain) => `${date}: 최대 Kp ${kp}. ${explain}`,
    dayExplain: (level, name, meaning) => `${level} — ${name}: ${meaning}`,
  },
  faqPage: {
    title: '오로라에 관한 질문, 정직한 답변',
    description:
      '정말 필요한 Kp는 얼마일까? 보름달이면 끝일까? 휴대폰으로 찍을 수 있을까? 모든 오로라 여행이 던지는 질문들에 대한 솔직한 답.',
    h1: '오로라 질문, 정직하게 답합니다',
    intro: {
      pre: '오로라 여행이라면 누구나 떠올리는 일반적인 질문들입니다. 특정 장소에 대한 질문 — 기준값, 시즌, 어디에 서야 하는지 — 은 각 ',
      link: '지역 페이지',
      post: '에 전용 섹션이 있습니다.',
    },
    items: SITE_FAQ_KO,
  },
  stormNight: {
    title: (kp, date) => `${date} Kp ${kp}: 오로라는 어디서 보였을까?`,
    description: (kp, level, date) => `${date} 지자기 활동은 Kp ${kp}(${level})까지 올랐습니다. 오로라가 머리 위에, 지평선 가까이에 보였던 곳과 닿지 않았던 곳을 확인하세요.`,
    h1Past: (kp, date) => `${date} Kp ${kp}: 어디서 보였을까?`,
    h1Today: (kp) => `오늘 밤 Kp ${kp}: 어디서 볼 수 있을까?`,
    h1Upcoming: (kp, date) => `${date} Kp ${kp} 예보: 어디서 볼 수 있을까?`,
    leadMeasured: 'GFZ 포츠담이 측정한 Kp, 3시간 단위(UTC).',
    leadForecast: '일부는 NOAA SWPC 예보입니다. 폭풍은 예보보다 이르거나 늦거나 약하게 오는 경우가 많으니 당일 밤에 다시 확인하세요.',
    quietLead: '이날은 지자기 폭풍이 없었습니다: Kp가 5 미만이었습니다.',
    timelineHeading: '하루 동안의 Kp(UTC)',
    forecastTag: '예보',
    reachHeading: '오로라가 어디까지 내려왔나',
    reach: { visible: '보임', horizon: '지평선 가까이', none: '닿지 않음' },
    needsKp: (kp) => `필요 Kp ${kp}`,
    reachNote: '그날의 최대 Kp를 각 여행지의 기준값과 비교한 것입니다. 실제로 보였는지는 구름, 햇빛, 정점 시각이 결정합니다.',
    liveLink: '실시간 폭풍 모니터와 27일 전망',
    archiveHeading: '최근 폭풍의 밤',
    archiveNote: '지난 1년 중 Kp가 5(G1 폭풍) 이상에 도달한 날.',
    tonightLink: (kp) => `오늘 Kp ${kp}: 어디서 보일까? →`,
  },
  pageFaq: {
    monthOddsQ: (name, month) => `${month}에 ${name}에서 오로라를 볼 확률은?`,
    monthElsewhereQ: (month) => `${month}에 오로라를 보기 가장 좋은 곳은?`,
    monthElsewhereA: (month, list) => `저희가 추적하는 다른 여행지 중 ${month}에 확률이 가장 높은 곳은 ${list}입니다(실제 관측 가능한 시간대가 있는 밤의 비율).`,
    bestTimeQ: (name) => `${name}에서 오로라를 보기 가장 좋은 시기는?`,
    bestTimeA: (name, month, odds) => `${name}은(는) ${month}이 가장 좋습니다. 평균적으로 밤의 ${odds}%에 실제 관측 가능한 시간대가 있으며, 수십 년의 지자기 기록과 10년간의 구름 이력을 바탕으로 계산했습니다.`,
    seasonQ: (name) => `${name}에서는 몇 월에 오로라를 볼 수 있나요?`,
    seasonA: (name, from, to, months) => `${name}의 오로라 시즌은 ${from}부터 ${to}까지, 충분히 어두운 약 ${months}개월입니다. 그 밖의 시기에는 하늘이 충분히 어두워지지 않습니다.`,
    seasonAllYearA: (name) => `${name}은(는) 일 년 내내 오로라를 볼 만큼 어둡지만, 확률은 계절에 따라 크게 달라집니다.`,
    compareQ: (a, b) => `오로라를 보려면 ${a}와(과) ${b} 중 어디가 더 좋을까요?`,
  },
  meta: {
    siteTitle: '오늘 밤 오로라가 보일까? 실시간 오로라 예보',
    siteDescription:
      '단 하나의 질문에 대한 명쾌한 답: 오늘 밤 오로라를 볼 수 있을까? 세계 최고의 오로라 명소들의 실시간 가시성 점수와 월별 확률.',
    destTitle: (name) => `오늘 밤 ${name}에서 오로라가 보일까? 실시간 예보`,
    destDescription: (name, country) =>
      `${country} ${name}의 실시간 오로라 가시성 점수: 어둠, 태양 활동, 구름량, 달빛을 종합한 오늘 밤의 답과 7일 밤 전망까지.`,
    bestTimeTitle: (name, year) =>
      `${name}에서 오로라를 보기 가장 좋은 시기(${year}년 월별 확률)`,
    bestTimeDescription: (name, kpFrom, kpTo) =>
      `${name}에서 오로라를 만날 확률이 가장 높은 달은? ${kpFrom}~${kpTo}년 지자기 기록과 10년치 구름 기록으로 계산한 12개월 전체의 확률.`,
    monthTitle: (name, month, oddsPart) => `${month} ${name}의 오로라: ${oddsPart}`,
    monthOddsPart: (odds) => `밤의 ${odds}%`,
    monthOddsFallback: '진짜 확률',
    monthDescription: (name, month, kpFrom, kpTo) =>
      `${month}에 ${name}에서 오로라를 볼 수 있을까? ${kpFrom}~${kpTo}년 지자기 기록과 10년치 현지 구름 기록에 근거한 정직한 확률: 어두운 시간, 맑은 하늘 가능성, 그리고 그달의 발목을 잡는 진짜 요인.`,
    destinationsTitle: '모든 오로라 명소: 오늘 밤 예보',
    destinationsDescription:
      '이 사이트가 다루는 모든 지역 — 트롬쇠, 아비스코, 레비, 로포텐, 로바니에미, 레이캬비크, 페어뱅크스, 옐로나이프 — 를 각각 오늘 밤 오로라 가시성 점수와 함께.',
  },
  notFound: {
    title: '이 페이지는 캄캄합니다',
    body: { pre: '이 주소에는 아무것도 없습니다. ', link: '오늘 밤 보드', post: '를 둘러보세요 — 이 사이트가 다루는 모든 지역이 정리되어 있습니다.' },
  },
  maps: {
    ovalHeading: '지금 오로라가 있는 곳',
    ovalCredit: (t) => `NOAA 실시간 오로라 예보, ${t} UTC 기준.`,
    ovalAria: '북극점 위에서 내려다본 북극 지도. 현재 오로라 오벌과 여행지를 보여 줍니다.',
    skyHeading: (name) => `오늘 밤 ${name} 주변 구름 지도`,
    skyIntro: '어두운 곳은 맑은 하늘, 흰 안개는 구름입니다. 오늘 밤 어두운 시간대를 넘겨 보며 구름 틈이 어디로 움직이는지 확인하고, 번호가 붙은 각 관측 지점의 구름양을 살펴보세요. 점수와 같은 구름 지표를 쓰므로 얇은 상층운은 낮은 구름보다 덜 반영됩니다.',
    sliderLabel: '시간(현지 시각)',
    legendClear: '맑음',
    legendOvercast: '흐림',
    skyAria: (name) => `번호가 붙은 관측 지점이 표시된 ${name} 주변 구름 예보 지도`,
    spotTonight: (pct, hhmm) => `오늘 밤: 평균 구름 ${pct}%, 가장 맑은 시각 ${hhmm}경`,
    skyCredit: '구름: Open-Meteo 예보 모델 · 해안선: Natural Earth',
    ovalSubtitle: '실시간 오로라 오벌과 여행지별 오늘 밤 구름양',
    markerCloud: (name, pct) => `${name}: 오늘 밤 구름 ${pct}%`,
    regions: {
      northAmerica: '북아메리카',
      greenland: '그린란드',
      europe: '유럽',
      asia: '아시아',
      arcticCircle: '북극권',
    },
  },
  glossary: {
    kp: 'Kp는 지구 자기장이 얼마나 요동치는지를 0(잠잠함)부터 9(강한 폭풍)까지 나타냅니다. 높을수록 극지방에서 더 먼 곳까지 오로라가 보입니다.',
    ovalLegend: { aurora: '현재 오로라(밝을수록 강함)', daylight: '낮', clear: '오늘 밤 맑음', partly: '구름 조금', cloudy: '흐림' },
  },
};
