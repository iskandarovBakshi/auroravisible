import type { Messages } from '@/i18n/types';
import { SITE_FAQ_ZH } from './faq-zh';

export const zh: Messages = {
  ui: {
    navHome: '首页',    navStorm: '磁暴监测',
    navMethodology: '评分算法',
    navFaq: '常见问题',
    navAbout: '关于本站',
    navPrivacy: '隐私政策',
    navTerms: '使用条款',
    footerCredits: {
      spaceWeatherFrom: '空间天气数据来自',
      and: '和',
      weatherBy: '气象数据来自',
      tail: '评分是诚实的估计，不是承诺——天空想怎样就怎样。',
    },
    footerCommission:
      '部分行程链接可能带来佣金，不增加你的费用，也绝不影响任何评分。',
    trustpilot: '在Trustpilot上评价我们',
    languageSwitcher: '语言',
    footerBestTimeHeading: '最佳旅行时间',
    footerAllDestinations: '全部目的地',
    navDestinations: '目的地',
    tabs: { home: '首页', destinations: '目的地', storm: '磁暴', methodology: '评分', faq: '问答' },
  },
  limiting: {
    darkness: '天空一直不够黑',
    geomagnetic: '太阳很安静——地磁活动不足',
    sky: '云是问题所在',
    moon: '明亮的月光正在洗淡微弱的细节',
    none: '条件站在你这边',
  },
  factors: {
    names: {
      darkness: '黑暗天空',
      geomagnetic: '太阳活动',
      sky: '晴朗天空',
      moon: '无月干扰',
    },
    explainers: {
      darkness:
        '今晚最佳时刻天空能有多黑——太阳必须沉到地平线足够深处。极昼把它拉到零，极夜则保持100%。',
      geomagnetic:
        '预报的地磁活动（Kp）与此地出现头顶极光所需水平的对比。满格表示极光椭圆带应该能覆盖到你。',
      sky: '云给天空留出多少空间。低云完全挡住视线；高而薄的卷云只是让它柔和一些。',
      moon: '月亮的干扰有多小。100% 表示月亮已落下或很暗。地平线上的亮月会洗淡微弱的细节，但从不遮住强烈的极光。',
    },
    weakSpot: '——今晚的短板',
  },
  verdict: {
    headline: (name, label) => `今晚的${name}：${label}`,
    hourByHour: '今晚逐小时（当地时间）',
    bestWindow: (window) => `最佳时段：${window}`,
    factorsAt: (hhmm) => `${hhmm}，今晚最佳时刻`,
    updated: (hhmm) => `预报生成于${hhmm}，每30分钟刷新。`,
    blockTitle: (hhmm, score, kp) => `当地${hhmm}——评分${score}，Kp ${kp}`,
  },
  board: {
    bestWindowTonight: (window) => `今晚${window}左右最佳`,
    bestWindowOvernight: (window, date) => `${window}左右最佳，夜间延续到${date}`,
    unavailable: '预报不可用',
    mostVisited: '最热门',
    prev: '上一个目的地',
    next: '下一个目的地',
  },
  strip: { tonight: '今晚', roughEstimate: '粗略估计' },
  weather: {
    temp: '气温',
    wind: '风',
    cloudNow: '当前云量',
    clearingAt: (hhmm) => `现在多云，预计${hhmm}左右转晴。`,
  },
  banner: {
    kpDown:
      'NOAA空间天气数据源没有响应，目前无法计算评分。请稍后再来。',
    cloudDown:
      '云量预报暂时不可用——恢复之前，评分按晴空假设计算。',
  },
  home: {
    title: '今晚哪里的天空在帮忙',
    intro:
      'Tromsø, Abisko, Rovaniemi, Reykjavík、Fairbanks 等地今晚看到北极光的可能性，综合黑暗、太阳活动、云量和月光计算。每30分钟更新。',
    allDestinations: (n) => `全部${n}个目的地`,
    bookHeading: '什么时候该订行程？',
    bookIntro:
      '今晚的预报只有人在当地才有意义。要选出发时间，请看每个目的地的最佳月份——由30年地磁记录和10年当地云量历史计算出的、真正存在观测窗口的夜晚占比。',
    compareLine: {
      pre: '在两个地方之间犹豫？来一场正面对比——',
      mid: '、',
      post: '，或从任一目的地页面挑选任意组合。',
    },
    outlookHeading: '太阳活动：未来 4 周',
    faqHeading: '计划之前',
    faqMore: {
      pre: '更多此类问题——月光、手机拍摄、跟团值不值——见',
      link: '完整常见问题',
    },
    fullYear: '全年',
  },
  dest: {
    weekHeading: '未来七夜',
    weekNote: (name) => ({
      pre: '前三夜基于NOAA的详细Kp预报。再往后，评分依赖较粗略的27天展望——请当作趋势而非承诺。想计划更远？请看',
      link: `${name}的最佳季节`,
      post: '。',
    }),
    conditionsHeading: '当前状况',
    spotsHeading: '去哪里看',
    webcamsHeading: '亲自看看天空',
    webcamsIntro: (name) => `${name}附近的实时摄像头：`,
    toursHeading: '向导追光团',
    toursIntro:
      '条件边缘的夜晚，能开车奔向晴空的当地向导胜过原地不动。以下是口碑不错的选择：',
    compareHeading: (name) => `${name}和别处比怎么样？`,
    faqHeading: '常见问题',
    noForecastTitle: (name) => `${name}：目前没有预报`,
    noForecastBody:
      '空间天气数据源没有响应，无法计算今晚的评分。本页其余内容仍然可用。',
    vs: 'vs',
    compareHintTail: (ownName, ownPct, month, monthPct) =>
      `对比${ownName}整季夜晚的${ownPct}%——峰值在${month}（${monthPct}%）`,
  },
  destinations: {
    monthMatrixHeading: '按月份规划',
    monthMatrixIntro: '每个真正天黑的月份，以及有观测窗口的夜晚比例。',
    title: '所有目的地，今晚',
    intro: (n) =>
      `完整榜单——本站覆盖的全部${n}个地点，按热门程度排列，并附上今晚的可见度评分。每一处都链接到它的实时预报、观测点、摄像头和逐月概率。`,
  },
  bestTime: {
    title: (name) => `${name}看北极光的最佳时间`,
    intro: (name, kpFrom, kpTo, cloudFrom, cloudTo) =>
      `每根柱子代表真正存在观测窗口的夜晚占比——地磁活动超过当地阈值，且至少有一个基本晴朗的黑暗小时。由${kpFrom}–${kpTo}年Kp记录（GFZ波茨坦）和${name}本地${cloudFrom}–${cloudTo}年逐小时云量历史计算——不是笼统的北极平均值。`,
    howToRead: '怎么读这张图',
    topMonthsHeading: '值得瞄准的三个月份',
    monthItem: (odds) => `${odds}%的夜晚。`,
    describe: (dark, kpPct, clearPct) =>
      `每晚约有${dark}个黑暗小时，${kpPct}%的日子地磁活动达到观测水平，${clearPct}%的夜晚有晴朗窗口。`,
    midnightSunNote:
      '极昼让天空整夜明亮——无论太阳做什么，都看不到极光。',
    equinoxPara:
      '每个极光目的地都呈现两条规律：春分和秋分前后的月份（3月和9月）地磁活动更旺——即拉塞尔–麦克弗伦效应；而隆冬用更多的黑暗小时换来了更多的云。胜负由当地气候决定，这正是每个目的地的图表各不相同的原因。',
    backLine: {
      pre: '准备好查看实况了吗？回到',
      link: (name) => `今晚的${name}预报`,
      post: '。',
    },
    monthsShortNote: '极昼',
  },
  monthPage: {
    h1: (name, month) => `${month}在${name}看北极光`,
    statWindow: '的夜晚有观测窗口',
    statDark: '的黑暗时间/夜',
    statKp: '的日子太阳活动足够',
    statClear: '的夜晚有一个晴朗小时',
    yearHeading: (month) => `${month}与全年其他月份对比`,
    elsewhereHeading: (month) => `${month}，其他极光目的地`,
    midnightSun: '极昼',
    pctOfNights: (odds) => `${odds}%的夜晚`,
    sourcesLine: (kpFrom, kpTo, cloudFrom, cloudTo, name) => ({
      pre: `数字来自${kpFrom}–${kpTo}年Kp记录（GFZ波茨坦）和${name}本地${cloudFrom}–${cloudTo}年逐小时云量历史——完整方法见`,
      methodologyLink: '算法说明页',
      mid: '。马上要出发？请查看',
      forecastLink: (n) => `今晚的${n}实时预报`,
      post: '。',
    }),
    prevNext: (month, name) => `${month}的${name}`,
    fullYearOverview: '全年总览',
  },
  monthCopy: {
    headlineImpossible: (name, month) =>
      `看不到——整个${month}，极昼让${name}的天空一直明亮。`,
    headlineExcellent: (name, month, odds) =>
      `${month}的${name}是它最好的选择之一：${odds}%的夜晚有真正的观测窗口。`,
    headlineGood: (name, month, odds) =>
      `${month}的${name}是稳妥之选：${odds}%的夜晚有真正的观测窗口。`,
    headlineFair: (name, month, odds) =>
      `${month}的${name}在${odds}%的夜晚提供观测窗口——有耐心就有可能。`,
    headlinePoor: (name, month, odds) =>
      `${month}的${name}胜算不大：只有${odds}%的夜晚有窗口。`,
    impossiblePara1: (name, month) =>
      `在${name}的纬度，${month}的太阳从不沉到地平线下足够深的地方，天空无法真正变黑。头顶很可能正有极光——只是在明亮的天空下你看不见它。`,
    impossiblePara2: (month) =>
      `如果日期只能定在${month}，任何观测点或行程都无法改变物理规律。把行程挪向季节边缘吧——最早8月下旬，或者光明回归之前的春天。`,
    numbersPara: (month, name, dark, kpPct, clearPct) =>
      `背后的数字：${month}的${name}每晚平均约${dark}个黑暗小时，${kpPct}%的日子地磁活动达到当地观测水平，${clearPct}%的夜晚在天黑后至少有一个比较晴朗的小时。`,
    cloudsLimiter: (month) =>
      `${month}的主要障碍是天空本身——毁掉夜晚的，云比安静的太阳活动多得多。多留几个备用夜晚，并随时准备朝云量预报显示的缺口开车。`,
    kpLimiter: (month) =>
      `这里的瓶颈是地磁活动：${month}的许多日子，太阳对这个纬度来说实在太安静。盯紧3天Kp预报，围绕活跃的日子灵活安排夜晚。`,
    luckLimiter: (month) =>
      `云和太阳活动都不是主导因素——${month}的失败通常只是单夜的坏运气。连住几晚，才是诚实的保险。`,
    equinoxPara: (month) =>
      `${month}还受益于分点效应：春分和秋分前后，地球磁场与太阳风耦合得更高效（拉塞尔–麦克弗伦效应），30年的记录显示，活跃日明显多于隆冬。`,
  },
  compare: {
    title: (a, b) => `看北极光选${a}还是${b}？该订哪一个`,
    h1: (a, b) => `北极光对决：${a} vs ${b}`,
    verdictTie: (a, aPct, b, bPct) =>
      `单看概率几乎打平——整季平均下来，${a}是${aPct}%的夜晚，${b}是${bPct}%。请按交通、风景和价格来选，而不是统计数字。`,
    verdictWinner: (winner, wPct, loser, lPct, month, monthPct) =>
      `数字上${winner}获胜：整季${wPct}%的夜晚有观测窗口，${loser}为${lPct}%；峰值在${month}，达${monthPct}%。`,
    monthByMonth: '逐月对比',
    twoTrips: '两种不同的旅行',
    tonightLink: '今晚预报',
    bestTimeLink: '最佳季节',
    moreHeading: '更多对比',
    table: {
      country: '国家',
      kpNeeded: '所需太阳活动（Kp阈值——越低越好）',
      seasonLength: '季节长度（有黑暗天空的月数）',
      bestMonth: '最佳月份',
      seasonAvg: '整季平均可观测夜',
      clearShare: '整季晴夜占比',
    },
  },
  storm: {
    title: '磁暴监测：今晚有极光风暴吗？',
    description:
      '此刻的实时Kp指数和NOAA G级磁暴等级、未来三天的地磁预报，以及27天展望中的活跃日——并诚实说明局限。',
    navLabel: '磁暴监测',
    kpNow: (kind) => `${kind} · 当前行星指数`,
    feedDown: '空间天气数据源不可用',
    yesHeadline: (level, name) => ({
      pre: '有——一场',
      levelText: `${level}（${name}）`,
      post: '正在进行',
    }),
    noHeadline: '当前没有地磁暴',
    unknownHeadline: '目前无法获知磁暴状况',
    yesPara:
      '今晚的极光比平常更亮，也离极地更远。但你实际能看到什么，仍由云和黑暗决定——请在下方查看你的目的地。',
    noPara:
      '目前为平静至轻扰状态。极光椭圆带正下方的北极目的地仍可能有精彩表演——磁暴是加分项，不是必要条件。',
    allScoresLink: (count) => `全部${count}个目的地的今晚评分`,
    next3Heading: '未来三天',
    outlookHeading: 'Kp指数：27天展望',
    scaleHeading: 'G级标准，说人话',
    scaleCols: { level: '等级', kp: 'Kp', meaning: '对极光观测者意味着什么' },
    gNames: {
      G0: '无磁暴',
      G1: '小磁暴',
      G2: '中等磁暴',
      G3: '强磁暴',
      G4: '剧烈磁暴',
      G5: '极端磁暴',
    },
    gMeanings: {
      G0: '平静至轻扰。椭圆带正下方的目的地仍可能有精彩表演。',
      G1: '北极圈内极光更亮；苏格兰和美国北部可见地平线光晕。',
      G2: '北极圈内头顶强光；斯堪的纳维亚和加拿大全境可见。',
      G3: '晴夜里极光可达中欧和美国中部。',
      G4: '罕见——深入中纬度；北极圈的天空亮到让相机过曝。',
      G5: '历史级事件（卡灵顿、2024年5月）：热带纬度也见极光。',
    },
    faqHeading: '关于磁暴',
    faq: [
      {
        q: '地磁暴能保证我看到极光吗？',
        a: '不能。磁暴让极光更亮、离极地更远，但云、日光和极昼拥有一票否决权。请查看你目的地的页面——评分已经把磁暴和当地天况合在一起了。',
      },
      {
        q: '磁暴能让极光最南到哪里？',
        a: '大致来说：G1可达美国最北部和苏格兰的地平线；G3可达美国中部和德国；罕见的G4–G5曾照亮西班牙和得克萨斯的夜空。但头顶正上方的极光，仍属于北极圈内的目的地。',
      },
      {
        q: '磁暴能提前多久预测？',
        a: '真正可靠的大约是三天——太阳爆发后太阳风抵达地球的时间。27天展望只是投影太阳的自转；它的活跃日只是提示，绝不是承诺。',
      },
    ],
    methodologyLine: {
      pre: '预报的其余部分——黑暗、云量、月光——如何运作，见',
      link: '算法说明页',
      post: '。',
    },
    bandLegend: {
      storm: 'Kp 5+ 机会大',
      active: 'Kp 3-4 机会不错',
      quiet: 'Kp 1-2 机会小',
    },
    bandMeaning: {
      storm:
        '磁暴警戒：极光可能更强、更偏南。临近该日期时，请再次核对3天预报。',
      active: '活动尚可——天公作美的话，椭圆带下方会有不错的表演。',
      quiet: '太阳平静。椭圆带正下方的北极目的地仍有机会。',
    },
    barTooltip: (date, kp, level) => `${date}：最大Kp ${kp}（${level}）`,
    dayAria: (date, kp, explain) => `${date}：最大Kp ${kp}。${explain}`,
    dayExplain: (level, name, meaning) => `${level}——${name}：${meaning}`,
  },
  faqPage: {
    title: '北极光问题，诚实作答',
    description:
      '到底需要多高的Kp？满月会毁掉一切吗？手机拍得到吗？每一次极光之旅都会遇到的问题，这里有直接的回答。',
    h1: '极光问题，诚实的回答',
    intro: {
      pre: '这些是每次极光之旅都会遇到的通用问题。关于具体地点的问题——阈值、季节、站在哪里看——每个',
      link: '目的地页面',
      post: '都有自己的专栏。',
    },
    items: SITE_FAQ_ZH,
  },
  stormNight: {
    title: (kp, date) => `${date} Kp ${kp}：哪里能看到北极光？`,
    description: (kp, level, date) => `${date}的地磁活动峰值达到 Kp ${kp}（${level}）。看看哪些目的地的极光在头顶、低悬在地平线上，或者够不着。`,
    h1Past: (kp, date) => `${date} Kp ${kp}：哪里能看到？`,
    h1Today: (kp) => `今晚 Kp ${kp}：哪里能看到？`,
    h1Upcoming: (kp, date) => `${date} 预报 Kp ${kp}：哪里可能看到？`,
    leadMeasured: 'GFZ 波茨坦实测 Kp，每 3 小时一段（UTC）。',
    leadForecast: '部分为 NOAA SWPC 预报：磁暴常常比预报来得早、来得晚或更弱，当晚请再看一次。',
    quietLead: '这一天没有地磁暴：Kp 始终低于 5。',
    timelineHeading: '全天 Kp 变化（UTC）',
    forecastTag: '预报',
    reachHeading: '极光延伸到了哪里',
    reach: { visible: '可见', horizon: '低悬地平线', none: '够不着' },
    needsKp: (kp) => `需要 Kp ${kp}`,
    reachNote: '这里把当天最高 Kp 与各目的地的门槛相比较。实际能否看到，仍取决于云量、日照和峰值出现的时间。',
    liveLink: '实时磁暴监测与 27 天展望',
    archiveHeading: '近期磁暴之夜',
    archiveNote: '过去一年中 Kp 达到 5（G1 磁暴）或以上的日子。',
    tonightLink: (kp) => `今天 Kp ${kp}：哪里能看到？ →`,
  },
  pageFaq: {
    monthOddsQ: (name, month) => `${month}在${name}看到北极光的概率有多大？`,
    monthElsewhereQ: (month) => `${month}哪里看极光的概率最高？`,
    monthElsewhereA: (month, list) => `在我们追踪的其他目的地中，${month}概率最高的是${list}（有真正观测窗口的夜晚占比）。`,
    bestTimeQ: (name) => `在${name}看北极光的最佳时间是什么时候？`,
    bestTimeA: (name, month, odds) => `${name}概率最高的月份是${month}：平均${odds}%的夜晚有真正的观测窗口，依据数十年地磁记录和十年云量历史计算。`,
    seasonQ: (name) => `${name}哪几个月能看到极光？`,
    seasonA: (name, from, to, months) => `${name}的极光季从${from}到${to}，约${months}个月有足够的黑暗。其余时间天空不够暗。`,
    seasonAllYearA: (name) => `${name}全年每个月都有足够的黑暗观看极光，但概率随季节变化很大。`,
    compareQ: (a, b) => `看北极光，${a}和${b}哪个更好？`,
  },
  meta: {
    siteTitle: '今晚能看到极光吗？——北极光实时预报',
    siteDescription:
      '对一个问题的直白回答：今晚你能看到北极光吗？全球最佳极光目的地的实时可见度评分与逐月概率。',
    destTitle: (name) => `今晚${name}能看到极光吗？实时预报`,
    destDescription: (name, country) =>
      `${country}${name}的北极光可见度实时评分：把黑暗、太阳活动、云量和月光合成为今晚的答案，并附7夜展望。`,
    bestTimeTitle: (name, year) =>
      `${name}看北极光的最佳时间（${year}年逐月概率）`,
    bestTimeDescription: (name, kpFrom, kpTo) =>
      `哪个月在${name}看到极光的机会最大？基于${kpFrom}-${kpTo}年地磁记录和十年云量历史计算的全部12个月概率。`,
    monthTitle: (name, month, oddsPart) => `${month}在${name}看北极光：${oddsPart}`,
    monthOddsPart: (odds) => `${odds}%的夜晚`,
    monthOddsFallback: '真实概率',
    monthDescription: (name, month, kpFrom, kpTo) =>
      `${month}在${name}能看到极光吗？基于${kpFrom}–${kpTo}年地磁记录和十年当地云量历史的诚实概率：黑暗时长、晴天机会，以及真正限制这个月的因素。`,
    destinationsTitle: '所有极光目的地：今晚预报',
    destinationsDescription:
      '本站覆盖的所有目的地——特罗姆瑟、阿比斯库、列维、罗弗敦、罗瓦涅米、雷克雅未克、费尔班克斯和耶洛奈夫——各附今晚的北极光可见度评分。',
  },
  notFound: {
    title: '这个页面一片漆黑',
    body: { pre: '这个地址上什么都没有。试试', link: '今晚榜单', post: '——那里列出了本站覆盖的所有目的地。' },
  },
  maps: {
    ovalHeading: '此刻极光在哪里',
    ovalCredit: (t) => `NOAA 实时极光预报，对应 ${t} UTC。`,
    ovalAria: '从北极点上空俯瞰的北极地图，显示当前的极光椭圆和各目的地。',
    skyHeading: (name) => `今晚 ${name} 周边云图`,
    skyIntro: '深色代表晴空，白色雾霭代表云层。拖动滑块浏览今晚的黑暗时段，看看云隙往哪里移动，并查看每个编号观测点的云量。这里采用与评分相同的云量算法：高而薄的云比低云影响更小。',
    sliderLabel: '时间（当地时间）',
    legendClear: '晴朗',
    legendOvercast: '阴天',
    skyAria: (name) => `${name} 周边云量预报地图，标有编号观测点`,
    spotTonight: (pct, hhmm) => `今晚：平均云量 ${pct}%，约 ${hhmm} 最晴朗`,
    skyCredit: '云量：Open-Meteo 预报模型 · 海岸线：Natural Earth',
    ovalSubtitle: '实时极光椭圆，以及各目的地今晚的云量',
    markerCloud: (name, pct) => `${name}：今晚云量 ${pct}%`,
    regions: {
      northAmerica: '北美洲',
      greenland: '格陵兰',
      europe: '欧洲',
      asia: '亚洲',
      arcticCircle: '北极圈',
    },
  },
  glossary: {
    kp: 'Kp 指数衡量地球磁场的扰动程度，从 0（平静）到 9（强磁暴）。数值越高，极光能出现在离极地越远的地方。',
    ovalLegend: { aurora: '当前极光（越亮越强）', daylight: '白天', clear: '今晚晴朗', partly: '局部有云', cloudy: '多云' },
  },
};
