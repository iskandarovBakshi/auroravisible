import type { Messages } from '@/i18n/types';
import { SITE_FAQ_ZH_HANT } from './faq-zh-hant';

export const zhHant: Messages = {
  ui: {
    navHome: '首頁',    navStorm: '磁暴追蹤',
    navMethodology: '評分方法',
    navFaq: '常見問題',
    navAbout: '關於本站',
    navPrivacy: '隱私政策',
    navTerms: '使用條款',
    footerCredits: {
      spaceWeatherFrom: '太空天氣資料來自',
      and: '與',
      weatherBy: '氣象資料來自',
      tail: '評分是誠實的估計，不是保證——天空想怎樣就怎樣。',
    },
    footerCommission:
      '部分行程連結可能帶來佣金，不會增加你的費用，也絕不影響任何評分。',
    trustpilot: '到 Trustpilot 給我們評價',
    languageSwitcher: '語言',
    footerBestTimeHeading: '最佳旅遊時間',
    footerAllDestinations: '所有目的地',
    navDestinations: '目的地',
    tabs: { home: '首頁', destinations: '目的地', storm: '磁暴', methodology: '評分', faq: '問答' },
  },
  limiting: {
    darkness: '天空一直不夠暗',
    geomagnetic: '太陽很安靜——地磁活動不足',
    sky: '問題出在雲',
    moon: '明亮的月光正洗去微弱的細節',
    none: '條件站在你這邊',
  },
  factors: {
    names: {
      darkness: '黑暗天空',
      geomagnetic: '太陽活動',
      sky: '晴朗天空',
      moon: '無月干擾',
    },
    explainers: {
      darkness:
        '今晚最佳時刻天空能有多暗——太陽必須沉到地平線下夠深的位置。永晝會把它拉到零，永夜則讓它保持 100%。',
      geomagnetic:
        '預報的地磁活動（Kp）與此地出現天頂極光所需水準的對比。滿格代表極光橢圓帶應該能延伸到你頭上。',
      sky: '雲為天空留下多少空間。低雲會完全擋住視線；高而薄的卷雲只會讓極光柔和一些。',
      moon: '月亮的干擾有多小。100% 表示月亮已落下或很暗。地平線上的亮月會洗去微弱的細節，但從不會遮住強烈的極光。',
    },
    weakSpot: '——今晚的弱點',
  },
  verdict: {
    headline: (name, label) => `今晚的${name}：${label}`,
    hourByHour: '今晚逐時概況（當地時間）',
    bestWindow: (window) => `最佳時段：${window}`,
    factorsAt: (hhmm) => `${hhmm}，今晚最佳時刻`,
    updated: (hhmm) => `預報產生於 ${hhmm}，每 30 分鐘更新。`,
    blockTitle: (hhmm, score, kp) => `當地 ${hhmm}——評分 ${score}，Kp ${kp}`,
  },
  board: {
    bestWindowTonight: (window) => `今晚 ${window} 前後最佳`,
    bestWindowOvernight: (window, date) => `${window} 前後最佳，入夜延續到${date}`,
    unavailable: '預報暫時無法取得',
    mostVisited: '最熱門',
    prev: '上一個目的地',
    next: '下一個目的地',
  },
  strip: { tonight: '今晚', roughEstimate: '粗略估計' },
  weather: {
    temp: '氣溫',
    wind: '風',
    cloudNow: '目前雲量',
    clearingAt: (hhmm) => `目前多雲，預計 ${hhmm} 左右轉晴。`,
  },
  banner: {
    kpDown:
      'NOAA 太空天氣資料來源沒有回應，目前無法計算評分。請稍後再回來看看。',
    cloudDown:
      '雲量預報暫時無法取得——在恢復之前，評分會假設天空晴朗。',
  },
  home: {
    title: '今晚哪裡的天空幫得上忙',
    intro:
      'Tromsø, Abisko, Rovaniemi, Reykjavík、Fairbanks 等地今晚看到北極光的機會，綜合黑暗、太陽活動、雲量和月光計算。每 30 分鐘更新。',
    allDestinations: (n) => `全部 ${n} 個目的地`,
    bookHeading: '什麼時候該訂行程？',
    bookIntro:
      '今晚的預報，只有人到了當地才有意義。要挑選出發時間，請看每個目的地的最佳月份——由 30 年地磁紀錄和 10 年當地雲量歷史計算出的、真正出現觀測窗口的夜晚比例。',
    compareLine: {
      pre: '在兩個地方之間猶豫？讓它們正面對決——',
      mid: '、',
      post: '，或從任一目的地頁面挑選任何組合。',
    },
    outlookHeading: '太陽活動：未來 4 週',
    faqHeading: '規劃之前',
    faqMore: {
      pre: '更多這類問題——月光、手機拍攝、跟團值不值得——請見',
      link: '完整常見問題',
    },
    fullYear: '全年',
  },
  dest: {
    weekHeading: '接下來的七個夜晚',
    weekNote: (name) => ({
      pre: '前三夜根據 NOAA 的詳細 Kp 預報。再往後，評分依賴較粗略的 27 天展望——請當作趨勢，而不是保證。想規劃更遠的行程？請見',
      link: `${name}的最佳季節`,
      post: '。',
    }),
    conditionsHeading: '目前狀況',
    spotsHeading: '去哪裡看',
    webcamsHeading: '親眼確認天空',
    webcamsIntro: (name) => `${name}附近的即時攝影機：`,
    toursHeading: '嚮導追光團',
    toursIntro:
      '條件勉強的夜晚，能開車奔向晴空的當地嚮導勝過原地不動。以下是評價不錯的選擇：',
    compareHeading: (name) => `${name}跟其他地方比起來如何？`,
    faqHeading: '常見問題',
    noForecastTitle: (name) => `${name}：目前沒有預報`,
    noForecastBody:
      '太空天氣資料來源沒有回應，無法計算今晚的評分。本頁其餘內容仍可使用。',
    vs: 'vs',
    compareHintTail: (ownName, ownPct, month, monthPct) =>
      `對比${ownName}整季夜晚的 ${ownPct}%——高峰在${month}（${monthPct}%）`,
  },
  destinations: {
    monthMatrixHeading: '按月份規劃',
    monthMatrixIntro: '每個真正天黑的月份，以及有觀測窗口的夜晚比例。',
    title: '所有目的地，今晚',
    intro: (n) =>
      `完整榜單——本站涵蓋的全部 ${n} 個地點，依熱門程度排列，並附上今晚的可見度評分。每一處都連到它的即時預報、觀測點、攝影機和逐月機率。`,
  },
  bestTime: {
    title: (name) => `${name}看北極光的最佳時間`,
    intro: (name, kpFrom, kpTo, cloudFrom, cloudTo) =>
      `每根長條代表真正出現觀測窗口的夜晚比例——地磁活動超過當地門檻，而且至少有一個大致晴朗的黑暗小時。由 ${kpFrom}–${kpTo} 年的 Kp 紀錄（GFZ 波茨坦）和${name}當地 ${cloudFrom}–${cloudTo} 年的逐時雲量歷史計算——不是籠統的北極平均值。`,
    howToRead: '怎麼看這張圖',
    topMonthsHeading: '值得鎖定的三個月份',
    monthItem: (odds) => `${odds}% 的夜晚。`,
    describe: (dark, kpPct, clearPct) =>
      `每晚約有 ${dark} 個黑暗小時，${kpPct}% 的日子地磁活動達到觀測水準，${clearPct}% 的夜晚出現晴朗窗口。`,
    midnightSunNote:
      '永晝讓天空整夜明亮——無論太陽做什麼，都看不到極光。',
    equinoxPara:
      '每個極光目的地都看得到兩條規律：春分和秋分前後的月份（3 月和 9 月）地磁活動更旺盛——也就是拉塞爾–麥克弗倫效應；而隆冬以更多的雲為代價，換得更多的黑暗小時。勝負由當地氣候決定，這正是每個目的地的圖表長得不一樣的原因。',
    backLine: {
      pre: '準備好查看即時狀況了嗎？回到',
      link: (name) => `今晚的${name}預報`,
      post: '。',
    },
    monthsShortNote: '永晝',
  },
  monthPage: {
    h1: (name, month) => `${month}在${name}看北極光`,
    statWindow: '的夜晚有觀測窗口',
    statDark: '的黑暗時間／夜',
    statKp: '的日子太陽活動足夠',
    statClear: '的夜晚有一個晴朗小時',
    yearHeading: (month) => `${month}與全年其他月份的對比`,
    elsewhereHeading: (month) => `${month}，其他極光目的地`,
    midnightSun: '永晝',
    pctOfNights: (odds) => `${odds}% 的夜晚`,
    sourcesLine: (kpFrom, kpTo, cloudFrom, cloudTo, name) => ({
      pre: `數字來自 ${kpFrom}–${kpTo} 年的 Kp 紀錄（GFZ 波茨坦）和${name}當地 ${cloudFrom}–${cloudTo} 年的逐時雲量歷史——完整方法請見`,
      methodologyLink: '評分方法頁',
      mid: '。就快出發了？請查看',
      forecastLink: (n) => `今晚的${n}即時預報`,
      post: '。',
    }),
    prevNext: (month, name) => `${month}的${name}`,
    fullYearOverview: '全年總覽',
  },
  monthCopy: {
    headlineImpossible: (name, month) =>
      `看不到——整個${month}，永晝讓${name}的天空一直明亮。`,
    headlineExcellent: (name, month, odds) =>
      `${month}的${name}是它最好的選擇之一：${odds}% 的夜晚有真正的觀測窗口。`,
    headlineGood: (name, month, odds) =>
      `${month}的${name}是穩健的選擇：${odds}% 的夜晚有真正的觀測窗口。`,
    headlineFair: (name, month, odds) =>
      `${month}的${name}在 ${odds}% 的夜晚提供觀測窗口——有耐心就有機會。`,
    headlinePoor: (name, month, odds) =>
      `${month}的${name}勝算不高：只有 ${odds}% 的夜晚出現窗口。`,
    impossiblePara1: (name, month) =>
      `在${name}的緯度，${month}的太陽從不會沉到地平線下夠深的地方，天空無法真正變暗。頭頂很可能正有極光——只是在明亮的天空下，你看不見它。`,
    impossiblePara2: (month) =>
      `如果日期只能落在${month}，任何觀測點或行程都改變不了物理定律。把行程往季節邊緣挪吧——最早 8 月下旬，或者天光回歸之前的春天。`,
    numbersPara: (month, name, dark, kpPct, clearPct) =>
      `背後的數字：${month}的${name}每晚平均約 ${dark} 個黑暗小時，${kpPct}% 的日子地磁活動達到當地觀測水準，${clearPct}% 的夜晚在天黑後至少有一個相當晴朗的小時。`,
    cloudsLimiter: (month) =>
      `${month}最大的障礙是天空本身——毀掉夜晚的，雲遠多於安靜的太陽活動。多留幾個備用夜晚，並隨時準備朝雲量預報顯示的缺口開車。`,
    kpLimiter: (month) =>
      `這裡的瓶頸是地磁活動：${month}的許多日子，太陽對這個緯度而言實在太安靜。盯緊 3 天 Kp 預報，把夜晚彈性安排在活躍的日子前後。`,
    luckLimiter: (month) =>
      `雲和太陽活動都不是主因——${month}的失敗通常只是單一夜晚的壞運氣。連住幾個晚上，才是誠實的保險。`,
    equinoxPara: (month) =>
      `${month}還受惠於分點效應：春分和秋分前後，地球磁場與太陽風耦合得更有效率（拉塞爾–麥克弗倫效應），30 年的紀錄顯示，活躍日明顯多於隆冬。`,
  },
  compare: {
    title: (a, b) => `看北極光選${a}還是${b}？該訂哪一個`,
    h1: (a, b) => `北極光對決：${a} vs ${b}`,
    verdictTie: (a, aPct, b, bPct) =>
      `單看機率幾乎平手——整季平均下來，${a}是 ${aPct}% 的夜晚，${b}是 ${bPct}%。請依交通、風景和價格來選，而不是統計數字。`,
    verdictWinner: (winner, wPct, loser, lPct, month, monthPct) =>
      `數字上由${winner}勝出：整季 ${wPct}% 的夜晚有觀測窗口，${loser}則是 ${lPct}%；高峰在${month}，達 ${monthPct}%。`,
    monthByMonth: '逐月對比',
    twoTrips: '兩種不同的旅行',
    tonightLink: '今晚預報',
    bestTimeLink: '最佳季節',
    moreHeading: '更多比較',
    table: {
      country: '國家',
      kpNeeded: '所需太陽活動（Kp 門檻——越低越好）',
      seasonLength: '季節長度（天空夠暗的月數）',
      bestMonth: '最佳月份',
      seasonAvg: '整季平均可觀測夜',
      clearShare: '整季晴夜比例',
    },
  },
  storm: {
    title: '磁暴追蹤：今晚有極光風暴嗎？',
    description:
      '此刻的即時 Kp 指數與 NOAA G 級磁暴等級、未來三天的地磁預報，以及 27 天展望中的活躍日——並誠實說明限制。',
    navLabel: '磁暴追蹤',
    kpNow: (kind) => `${kind} · 目前的行星指數`,
    feedDown: '太空天氣資料來源無法取得',
    yesHeadline: (level, name) => ({
      pre: '有——一場',
      levelText: `${level}（${name}）`,
      post: '正在進行',
    }),
    noHeadline: '目前沒有地磁暴',
    unknownHeadline: '目前無法得知磁暴狀況',
    yesPara:
      '今晚的極光比平常更亮，也延伸得離極區更遠。但你實際能看到什麼，仍由雲和黑暗決定——請在下方查看你的目的地。',
    noPara:
      '目前為平靜至稍受擾動的狀態。位於極光橢圓帶正下方的北極目的地仍可能有精彩演出——磁暴是加分，不是必要條件。',
    allScoresLink: (count) => `全部 ${count} 個目的地的今晚評分`,
    next3Heading: '未來三天',
    outlookHeading: 'Kp 指數：27 天展望',
    scaleHeading: 'G 級分級，白話解釋',
    scaleCols: { level: '等級', kp: 'Kp', meaning: '對追極光的人意味著什麼' },
    gNames: {
      G0: '無磁暴',
      G1: '小磁暴',
      G2: '中度磁暴',
      G3: '強烈磁暴',
      G4: '劇烈磁暴',
      G5: '極端磁暴',
    },
    gMeanings: {
      G0: '平靜至稍受擾動。位於橢圓帶正下方的目的地仍可能有精彩演出。',
      G1: '北極圈內的極光更亮；蘇格蘭和美國北部可見地平線上的光暈。',
      G2: '北極圈內出現強烈的天頂極光；斯堪地那維亞和加拿大各地可見。',
      G3: '晴朗的夜晚，極光可達中歐和美國中部。',
      G4: '罕見——極光深入中緯度；北極圈的天空亮得讓相機難以招架。',
      G5: '歷史級事件（卡林頓事件、2024 年 5 月）：連熱帶緯度都見得到極光。',
    },
    faqHeading: '關於磁暴',
    faq: [
      {
        q: '地磁暴能保證我看到極光嗎？',
        a: '不能。磁暴會讓極光更亮、離極區更遠，但雲、日光和永晝握有否決權。請查看你目的地的頁面——評分已經把磁暴和當地天況合在一起了。',
      },
      {
        q: '磁暴能讓極光最南看到哪裡？',
        a: '大致來說：G1 可達美國最北部和蘇格蘭的地平線；G3 可達美國中部和德國；罕見的 G4–G5 曾照亮西班牙和德州的夜空。但正上方的天頂極光，仍屬於北極圈內的目的地。',
      },
      {
        q: '磁暴能提前多久預測？',
        a: '真正可靠的大約是三天——太陽爆發後，太陽風抵達地球所需的時間。27 天展望只是把太陽的自轉投影出來；它的活躍日只是提醒，絕不是保證。',
      },
    ],
    methodologyLine: {
      pre: '預報的其他部分——黑暗、雲量、月光——如何運作，請見',
      link: '評分方法頁',
      post: '。',
    },
    bandLegend: {
      storm: 'Kp 5+ 機會大',
      active: 'Kp 3-4 機會不錯',
      quiet: 'Kp 1-2 機會小',
    },
    bandMeaning: {
      storm:
        '磁暴警戒：極光可能更強、更偏南。接近該日期時，請再確認 3 天預報。',
      active: '活動尚可——天公作美的話，橢圓帶下方會有不錯的演出。',
      quiet: '太陽平靜。位於橢圓帶正下方的北極目的地仍有機會。',
    },
    barTooltip: (date, kp, level) => `${date}：最大 Kp ${kp}（${level}）`,
    dayAria: (date, kp, explain) => `${date}：最大 Kp ${kp}。${explain}`,
    dayExplain: (level, name, meaning) => `${level}——${name}：${meaning}`,
  },
  faqPage: {
    title: '北極光問題，誠實回答',
    description:
      '到底需要多高的 Kp？滿月會毀了一切嗎？手機拍得到嗎？每趟極光之旅都會遇到的問題，這裡有直接的答案。',
    h1: '極光問題，誠實的回答',
    intro: {
      pre: '這些是每趟極光之旅都會遇到的一般性問題。至於特定地點的問題——門檻、季節、該站在哪裡——每個',
      link: '目的地頁面',
      post: '都有自己的專區。',
    },
    items: SITE_FAQ_ZH_HANT,
  },
  stormNight: {
    title: (kp, date) => `${date} Kp ${kp}：哪裡看得到北極光？`,
    description: (kp, level, date) => `${date}的地磁活動峰值達到 Kp ${kp}（${level}）。看看哪些目的地的極光在頭頂、低掛在地平線上，或是搆不著。`,
    h1Past: (kp, date) => `${date} Kp ${kp}：哪裡看得到？`,
    h1Today: (kp) => `今晚 Kp ${kp}：哪裡看得到？`,
    h1Upcoming: (kp, date) => `${date} 預報 Kp ${kp}：哪裡可能看到？`,
    leadMeasured: 'GFZ 波茨坦實測 Kp，每 3 小時一段（UTC）。',
    leadForecast: '部分為 NOAA SWPC 預報：磁暴常常比預報來得早、來得晚或更弱，當晚請再看一次。',
    quietLead: '這一天沒有地磁暴：Kp 始終低於 5。',
    timelineHeading: '全天 Kp 變化（UTC）',
    forecastTag: '預報',
    reachHeading: '極光延伸到了哪裡',
    reach: { visible: '可見', horizon: '低掛地平線', none: '搆不著' },
    needsKp: (kp) => `需要 Kp ${kp}`,
    reachNote: '這裡把當天最高 Kp 與各目的地的門檻相比較。實際能否看到，仍取決於雲量、日照與峰值出現的時間。',
    liveLink: '即時磁暴監測與 27 天展望',
    archiveHeading: '近期磁暴之夜',
    archiveNote: '過去一年中 Kp 達到 5（G1 磁暴）或以上的日子。',
    tonightLink: (kp) => `今天 Kp ${kp}：哪裡看得到？ →`,
  },
  pageFaq: {
    monthOddsQ: (name, month) => `${month}在${name}看到北極光的機率有多高？`,
    monthElsewhereQ: (month) => `${month}哪裡看極光的機率最高？`,
    monthElsewhereA: (month, list) => `在我們追蹤的其他目的地中，${month}機率最高的是${list}（有真正觀測窗口的夜晚比例）。`,
    bestTimeQ: (name) => `在${name}看北極光的最佳時間是什麼時候？`,
    bestTimeA: (name, month, odds) => `${name}機率最高的月份是${month}：平均${odds}%的夜晚有真正的觀測窗口，依據數十年地磁紀錄與十年雲量歷史計算。`,
    seasonQ: (name) => `${name}哪幾個月能看到極光？`,
    seasonA: (name, from, to, months) => `${name}的極光季從${from}到${to}，約${months}個月有足夠的黑暗。其餘時間天空不夠暗。`,
    seasonAllYearA: (name) => `${name}全年每個月都有足夠的黑暗觀看極光，但機率隨季節變化很大。`,
    compareQ: (a, b) => `看北極光，${a}和${b}哪個比較好？`,
  },
  meta: {
    siteTitle: '今晚看得到極光嗎？——北極光即時預報',
    siteDescription:
      '直白回答一個問題：今晚你看得到北極光嗎？全球最佳極光目的地的即時可見度評分與逐月機率。',
    destTitle: (name) => `今晚在${name}看得到極光嗎？即時預報`,
    destDescription: (name, country) =>
      `${country}${name}的北極光可見度即時評分：把黑暗、太陽活動、雲量和月光整合成今晚的答案，並附 7 夜展望。`,
    bestTimeTitle: (name, year) =>
      `${name}看北極光的最佳時間（${year} 年逐月機率）`,
    bestTimeDescription: (name, kpFrom, kpTo) =>
      `哪個月在${name}看到極光的機會最大？根據 ${kpFrom}-${kpTo} 年地磁紀錄和十年雲量歷史計算的全部 12 個月機率。`,
    monthTitle: (name, month, oddsPart) => `${month}在${name}看北極光：${oddsPart}`,
    monthOddsPart: (odds) => `${odds}% 的夜晚`,
    monthOddsFallback: '真實機率',
    monthDescription: (name, month, kpFrom, kpTo) =>
      `${month}在${name}看得到極光嗎？根據 ${kpFrom}–${kpTo} 年地磁紀錄和十年當地雲量歷史的誠實機率：黑暗時數、晴空機會，以及真正限制這個月的因素。`,
    destinationsTitle: '所有極光目的地：今晚預報',
    destinationsDescription:
      '本站涵蓋的所有目的地——特羅姆瑟、阿比斯科、列維、羅弗敦群島、羅瓦涅米、雷克雅維克、費爾班克斯和黃刀鎮——各附今晚的北極光可見度評分。',
  },
  notFound: {
    title: '這一頁一片漆黑',
    body: { pre: '這個網址上什麼都沒有。試試', link: '今晚榜單', post: '——那裡列出了本站涵蓋的所有目的地。' },
  },
  maps: {
    ovalHeading: '此刻極光在哪裡',
    ovalCredit: (t) => `NOAA 即時極光預報，對應 ${t} UTC。`,
    ovalAria: '從北極點上空俯瞰的北極地圖，顯示目前的極光橢圓和各目的地。',
    skyHeading: (name) => `今晚 ${name} 周邊雲圖`,
    skyIntro: '深色代表晴空，白色霧靄代表雲層。拖動滑桿瀏覽今晚的黑暗時段，看看雲隙往哪裡移動，並查看每個編號觀測點的雲量。這裡採用與評分相同的雲量演算法：高而薄的雲比低雲影響更小。',
    sliderLabel: '時間（當地時間）',
    legendClear: '晴朗',
    legendOvercast: '陰天',
    skyAria: (name) => `${name} 周邊雲量預報地圖，標有編號觀測點`,
    spotTonight: (pct, hhmm) => `今晚：平均雲量 ${pct}%，約 ${hhmm} 最晴朗`,
    skyCredit: '雲量：Open-Meteo 預報模型 · 海岸線：Natural Earth',
    ovalSubtitle: '即時極光橢圓，以及各目的地今晚的雲量',
    markerCloud: (name, pct) => `${name}：今晚雲量 ${pct}%`,
    regions: {
      northAmerica: '北美洲',
      greenland: '格陵蘭',
      europe: '歐洲',
      asia: '亞洲',
      arcticCircle: '北極圈',
    },
  },
  glossary: {
    kp: 'Kp 指數衡量地球磁場的擾動程度，從 0（平靜）到 9（強磁暴）。數值越高，極光能出現在離極地越遠的地方。',
    ovalLegend: { aurora: '目前極光（越亮越強）', daylight: '白天', clear: '今晚晴朗', partly: '局部有雲', cloudy: '多雲' },
  },
};
