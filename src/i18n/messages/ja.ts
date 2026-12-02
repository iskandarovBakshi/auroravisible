import type { Messages } from '@/i18n/types';
import { SITE_FAQ_JA } from './faq-ja';

export const ja: Messages = {
  ui: {
    navHome: 'ホーム',    navStorm: '磁気嵐トラッカー',
    navMethodology: 'スコアの算出方法',
    navFaq: 'よくある質問',
    navAbout: 'このサイトについて',
    navPrivacy: 'プライバシー',
    navTerms: '利用規約',
    footerCredits: {
      spaceWeatherFrom: '宇宙天気データ：',
      and: 'および',
      weatherBy: '気象データ：',
      tail: 'スコアは正直な推定であり、約束ではありません——空は空の好きなようにします。',
    },
    footerCommission:
      '一部のツアーリンクから手数料を得る場合がありますが、追加費用はかからず、スコアに影響することもありません。',
    trustpilot: 'Trustpilotでレビューする',
    languageSwitcher: '言語',
    footerBestTimeHeading: 'ベストシーズン',
    footerAllDestinations: 'すべての目的地',
    navDestinations: '目的地',
    tabs: { home: 'ホーム', destinations: '目的地', storm: '磁気嵐', methodology: 'スコア', faq: 'FAQ' },
  },
  limiting: {
    darkness: '空が十分に暗くなりません',
    geomagnetic: '太陽が静かです——地磁気活動が不足しています',
    sky: '雲が問題です',
    moon: '明るい月が淡い部分を洗い流しています',
    none: '条件はあなたの味方です',
  },
  factors: {
    names: {
      darkness: '空の暗さ',
      geomagnetic: '太陽活動',
      sky: '晴天',
      moon: '月の影響なし',
    },
    explainers: {
      darkness:
        '今夜の最良の時間帯に空がどれだけ暗くなるか——太陽が地平線の十分下に沈む必要があります。白夜はこれをゼロにし、極夜は100%に保ちます。',
      geomagnetic:
        '予報された地磁気活動（Kp）を、この場所で頭上にオーロラが出るのに必要な値と比較したもの。バーが満タンなら、オーロラオーバルが届くはずです。',
      sky: '雲がどれだけ空を開けて残すか。低い雲は視界を完全に遮り、高く薄い巻雲は柔らかく霞ませる程度です。',
      moon: '月の影響がどれだけ少ないか。100%は月が沈んでいるか暗いことを示します。地平線上の明るい月は淡い部分を洗い流しますが、強いオーロラを隠すことはありません。',
    },
    weakSpot: '——今夜の弱点',
  },
  verdict: {
    headline: (name, label) => `今夜の${name}：${label}`,
    hourByHour: '今夜の時間ごとの推移（現地時間）',
    bestWindow: (window) => `ベストな時間帯: ${window}`,
    factorsAt: (hhmm) => `${hhmm}時点（今夜のベストタイミング）`,
    updated: (hhmm) => `${hhmm}に予報を作成。30分ごとに更新されます。`,
    blockTitle: (hhmm, score, kp) => `現地${hhmm}——スコア${score}、Kp ${kp}`,
  },
  board: {
    bestWindowTonight: (window) => `今夜は${window}頃がベスト`,
    bestWindowOvernight: (window, date) => `${date}にかけての夜、${window}頃がベスト`,
    unavailable: '予報を取得できません',
    mostVisited: 'いちばん人気',
    prev: '前の目的地',
    next: '次の目的地',
  },
  strip: { tonight: '今夜', roughEstimate: '概算' },
  weather: {
    temp: '気温',
    wind: '風',
    cloudNow: '現在の雲量',
    clearingAt: (hhmm) => `現在は曇り。${hhmm}ごろに晴れる見込みです。`,
  },
  banner: {
    kpDown:
      'NOAAの宇宙天気フィードが応答していないため、現在スコアを計算できません。しばらくしてから再度ご確認ください。',
    cloudDown:
      '雲予報が一時的に利用できません——復旧するまでスコアは快晴を仮定しています。',
  },
  home: {
    title: '今夜、空が味方してくれる場所',
    intro:
      'Tromsø, Abisko, Rovaniemi, Reykjavík、Fairbanksなど各地で今夜オーロラが見られる可能性を、暗さ・太陽活動・雲・月明かりから算出。30分ごとに更新。',
    allDestinations: (n) => `全${n}地点`,
    bookHeading: 'いつ予約すべき？',
    bookIntro:
      '今夜の予報が意味を持つのは現地にいてこそ。旅行時期を選ぶために、各地点のベストな月をどうぞ——30年分の地磁気記録と10年分の現地雲量データから計算した、実際に観測チャンスのある夜の割合です。',
    compareLine: {
      pre: '2つの場所で迷っていますか？直接比較できます——',
      mid: '、',
      post: '、または各地点ページから任意の組み合わせを。',
    },
    outlookHeading: '太陽活動：今後4週間',
    faqHeading: '計画の前に',
    faqMore: {
      pre: '月明かり、スマホ撮影、ツアーの要否など、続きは',
      link: 'よくある質問の全文',
    },
    fullYear: '通年',
  },
  dest: {
    weekHeading: 'これからの7夜',
    weekNote: (name) => ({
      pre: '最初の3夜はNOAAの詳細なKp予報に基づきます。それ以降のスコアは粗い27日見通しに頼っているため、傾向として捉え、約束とは考えないでください。もっと先の計画には',
      link: `${name}のベストシーズン`,
      post: 'をご覧ください。',
    }),
    conditionsHeading: '現在のコンディション',
    spotsHeading: '観測スポット',
    webcamsHeading: '自分の目で空を確認',
    webcamsIntro: (name) => `${name}周辺のライブカメラ：`,
    toursHeading: 'ガイド付きオーロラチェイス',
    toursIntro:
      '微妙な夜には、晴れた空へ車を走らせられる地元ガイドが、じっと待つより有利です。評価の高い選択肢はこちら：',
    compareHeading: (name) => `${name}を他と比べると？`,
    faqHeading: 'よくある質問',
    noForecastTitle: (name) => `${name}：現在予報がありません`,
    noForecastBody:
      '宇宙天気フィードが応答していないため、今夜のスコアを計算できません。このページの他の情報は引き続きご利用いただけます。',
    vs: 'vs',
    compareHintTail: (ownName, ownPct, month, monthPct) =>
      `${ownName}のシーズン夜間率${ownPct}%に対して——ピークは${month}（${monthPct}%）`,
  },
  destinations: {
    monthMatrixHeading: '月ごとに計画する',
    monthMatrixIntro: '本当に暗くなる月と、観測のチャンスがある夜の割合。',
    title: '全地点、今夜の空',
    intro: (n) =>
      `全ボード——このサイトが扱う${n}地点すべてを、人気の高い順に、今夜の視認性スコアとともに並べています。各地点からライブ予報、観測スポット、ライブカメラ、月別の確率へ移動できます。`,
  },
  bestTime: {
    title: (name) => `${name}でオーロラを見るベストシーズン`,
    intro: (name, kpFrom, kpTo, cloudFrom, cloudTo) =>
      `各バーは、実際に観測チャンスのあった夜の割合です——地磁気活動が現地しきい値を超え、かつ、ほぼ晴れた暗い時間が1時間以上あった夜。${kpFrom}〜${kpTo}年のKp記録（GFZポツダム）と、${name}自体の${cloudFrom}〜${cloudTo}年の毎時雲量データから計算しています——漠然とした北極圏の平均値ではありません。`,
    howToRead: 'この読み方',
    topMonthsHeading: '狙うべき3つの月',
    monthItem: (odds) => `夜の${odds}%。`,
    describe: (dark, kpPct, clearPct) =>
      `一晩あたり約${dark}時間の暗さがあり、地磁気活動は${kpPct}%の日で観測レベルに達し、${clearPct}%の夜に晴れ間が訪れます。`,
    midnightSunNote:
      '白夜のため空は一晩中明るいままです——太陽が何をしようと、オーロラは見えません。',
    equinoxPara:
      'どのオーロラ地点にも2つのパターンが現れます。春分・秋分前後の月（3月と9月）は地磁気的に活発になり（ラッセル・マクフェロン効果）、真冬は暗い時間が増える代わりに雲も増えます。勝敗を決めるのは現地の気候——だからこそ各地点のグラフは違う形になるのです。',
    backLine: {
      pre: 'コンディションを確認する準備はできましたか？',
      link: (name) => `今夜の${name}予報`,
      post: 'に戻る。',
    },
    monthsShortNote: '白夜',
  },
  monthPage: {
    h1: (name, month) => `${month}の${name}のオーロラ`,
    statWindow: 'の夜に観測チャンス',
    statDark: 'の暗い時間／夜',
    statKp: 'の日に十分な太陽活動',
    statClear: 'の夜に晴れた1時間',
    yearHeading: (month) => `${month}と他の月との比較`,
    elsewhereHeading: (month) => `${month}、ほかのオーロラ観測地では`,
    midnightSun: '白夜',
    pctOfNights: (odds) => `夜の${odds}%`,
    sourcesLine: (kpFrom, kpTo, cloudFrom, cloudTo, name) => ({
      pre: `数値は${kpFrom}〜${kpTo}年のKp記録（GFZポツダム）と、${name}自体の${cloudFrom}〜${cloudTo}年の毎時雲量データに基づきます——計算方法の全容は`,
      methodologyLink: '算出方法のページ',
      mid: 'に。まもなく旅行の予定なら、',
      forecastLink: (n) => `今夜の${n}ライブ予報`,
      post: 'をご確認ください。',
    }),
    prevNext: (month, name) => `${month}の${name}`,
    fullYearOverview: '通年の概要',
  },
  monthCopy: {
    headlineImpossible: (name, month) =>
      `見えません——${month}の${name}は白夜で、空は一晩中明るいままです。`,
    headlineExcellent: (name, month, odds) =>
      `${month}の${name}は最良の選択肢の一つ：夜の${odds}%に本物の観測チャンスがあります。`,
    headlineGood: (name, month, odds) =>
      `${month}の${name}は堅実な選択：夜の${odds}%に本物の観測チャンスがあります。`,
    headlineFair: (name, month, odds) =>
      `${month}の${name}は夜の${odds}%に観測チャンス——忍耐があれば可能です。`,
    headlinePoor: (name, month, odds) =>
      `${month}の${name}は分の悪い賭け：チャンスは夜のわずか${odds}%です。`,
    impossiblePara1: (name, month) =>
      `${name}の緯度では、${month}は太陽が地平線の下まで十分に沈まず、空が本当の暗さになりません。頭上でオーロラが舞っている可能性は十分ありますが、明るい空を背景にしては見えないのです。`,
    impossiblePara2: (month) =>
      `日程が${month}に固定されているなら、どんな観測スポットやツアーも物理法則は覆せません。旅程をシーズンの端へずらしましょう——早くても8月下旬、あるいは光が戻る前の春です。`,
    numbersPara: (month, name, dark, kpPct, clearPct) =>
      `裏付けの数字：${month}の${name}の夜は平均約${dark}時間の暗さがあり、地磁気活動は${kpPct}%の日で現地の観測レベルに達し、${clearPct}%の夜には日没後にそこそこ晴れた時間が少なくとも1時間あります。`,
    cloudsLimiter: (month) =>
      `${month}の主な障害は空そのものです——静かな太陽活動より、雲が多くの夜を台無しにします。予備の夜を組み込み、雲予報が示す晴れ間へ車を走らせる準備をしておきましょう。`,
    kpLimiter: (month) =>
      `ここでの制約は地磁気活動です。${month}は太陽がこの緯度には静かすぎる日が多くあります。3日間のKp予報を注視し、活発な日に合わせて柔軟に夜の予定を立ててください。`,
    luckLimiter: (month) =>
      `雲も太陽活動も決定打ではありません——${month}の失敗はたいてい、その夜限りの運の悪さです。正直な保険は、連泊することです。`,
    equinoxPara: (month) =>
      `${month}は分点効果の恩恵も受けます。春分・秋分の前後は地球の磁場が太陽風とより効率よく結合し（ラッセル・マクフェロン効果）、30年の記録でも真冬より活発な日が測定可能なほど多くなっています。`,
  },
  compare: {
    title: (a, b) => `オーロラなら${a}と${b}どっち？予約前の比較ガイド`,
    h1: (a, b) => `オーロラで比べる${a} vs ${b}`,
    verdictTie: (a, aPct, b, bPct) =>
      `確率だけ見ればほぼ互角です——シーズン平均で${a}は夜の${aPct}%、${b}は${bPct}%。統計ではなく、アクセス・景観・価格で選びましょう。`,
    verdictWinner: (winner, wPct, loser, lPct, month, monthPct) =>
      `数字の上では${winner}の勝ち：シーズン夜間の${wPct}%に観測チャンスがあり（${loser}は${lPct}%）、ピークは${month}の${monthPct}%です。`,
    monthByMonth: '月ごとの比較',
    twoTrips: '性格の異なる2つの旅',
    tonightLink: '今夜の予報',
    bestTimeLink: 'ベストシーズン',
    moreHeading: 'その他の比較',
    table: {
      country: '国',
      kpNeeded: '必要な太陽活動（Kpしきい値——低いほど有利）',
      seasonLength: 'シーズンの長さ（暗い空のある月数）',
      bestMonth: 'ベストな月',
      seasonAvg: 'シーズン平均の観測可能夜',
      clearShare: 'シーズンを通じた晴夜率',
    },
  },
  storm: {
    title: '磁気嵐トラッカー：今夜オーロラ嵐は起きている？',
    description:
      '現在のKp指数とNOAAのGスケール嵐レベル、今後3日間の地磁気予報、27日見通しの活動日——正直な限界の説明つきで。',
    navLabel: '磁気嵐トラッカー',
    kpNow: (kind) => `${kind} · 現在の惑星指数`,
    feedDown: '宇宙天気フィードが利用できません',
    yesHeadline: (level, name) => ({
      pre: 'はい——',
      levelText: `${level}（${name}）`,
      post: 'が進行中です',
    }),
    noHeadline: '現在、地磁気嵐は発生していません',
    unknownHeadline: '現在、磁気嵐の状況は不明です',
    yesPara:
      '今夜のオーロラは通常より明るく、極からより離れた場所まで広がっています。実際に何が見えるかを決めるのは、やはり雲と暗さです——下のリストでお目当ての地点を確認してください。',
    noPara:
      '静穏からやや乱れた状態です。オーロラオーバル直下の北極圏の地点では、それでも良いオーロラが見られます——嵐はボーナスであって、必要条件ではありません。',
    allScoresLink: (count) => `全${count}地点の今夜のスコア`,
    next3Heading: 'これからの3日間',
    outlookHeading: 'Kp指数：27日間の見通し',
    scaleHeading: 'Gスケールの意味',
    scaleCols: { level: 'レベル', kp: 'Kp', meaning: 'オーロラ観測者にとっての意味' },
    gNames: {
      G0: '嵐なし',
      G1: '小規模な嵐',
      G2: '中規模な嵐',
      G3: '強い嵐',
      G4: '深刻な嵐',
      G5: '極端な嵐',
    },
    gMeanings: {
      G0: '静穏〜やや乱れた状態。オーロラオーバル直下の地点では、それでも良いオーロラが見られます。',
      G1: '北極圏ではより明るいオーロラ。スコットランドや米国北部では地平線の光芒。',
      G2: '北極圏では頭上に強いオーロラ。スカンジナビアやカナダ全域で視認可能。',
      G3: '晴れた夜なら中央ヨーロッパや米国中部までオーロラが届きます。',
      G4: '稀——中緯度の奥深くまで出現。北極圏の空はカメラが飽和するほどに。',
      G5: '歴史的イベント（キャリントン、2024年5月）：熱帯緯度でもオーロラ。',
    },
    faqHeading: '磁気嵐に関する質問',
    faq: [
      {
        q: '地磁気嵐が起きればオーロラは必ず見えますか？',
        a: 'いいえ。嵐はオーロラを明るくし、極からより遠くまで押し広げますが、雲・日照・白夜がすべてを拒否します。各地点のページをご覧ください——スコアはすでに嵐と現地の空の条件を組み合わせています。',
      },
      {
        q: '嵐はどこまで南でオーロラを見せてくれますか？',
        a: '目安として：G1は米国最北部やスコットランドの地平線まで、G3は米国中部やドイツまで、稀なG4〜G5はスペインやテキサスの空まで照らしたことがあります。それでも頭上に広がるオーロラは北極圏の地点の特権です。',
      },
      {
        q: '嵐はどのくらい先まで予測できますか？',
        a: '実用的な精度では約3日先——太陽の噴出後、太陽風が届くまでの時間です。27日見通しは太陽の自転を投影しているだけなので、その活動日は注目サインとして扱い、決して約束と考えないでください。',
      },
    ],
    methodologyLine: {
      pre: '予報の残りの仕組み——暗さ、雲、月明かり——は',
      link: '算出方法のページ',
      post: 'にあります。',
    },
    bandLegend: {
      storm: 'Kp 5+ 可能性 高',
      active: 'Kp 3-4 可能性 まずまず',
      quiet: 'Kp 1-2 可能性 低',
    },
    bandMeaning: {
      storm:
        '嵐警戒：オーロラはより強く、より南まで達する見込み。日付が近づいたら3日予報を再確認してください。',
      active: 'まずまずの活動——空さえ晴れれば、オーバル直下では良いオーロラが期待できます。',
      quiet: '太陽は静穏。それでもオーバル直下の北極圏の地点なら見られる可能性があります。',
    },
    barTooltip: (date, kp, level) => `${date}：最大Kp ${kp}（${level}）`,
    dayAria: (date, kp, explain) => `${date}：最大Kp ${kp}。${explain}`,
    dayExplain: (level, name, meaning) => `${level}——${name}：${meaning}`,
  },
  faqPage: {
    title: 'オーロラの疑問に正直に答えます',
    description:
      '本当に必要なKpは？満月は致命的？スマホで撮れる？オーロラ旅行で必ず浮かぶ疑問への率直な回答集。',
    h1: 'オーロラの疑問、正直な回答',
    intro: {
      pre: 'オーロラ旅行で誰もが抱く一般的な疑問です。特定の場所に関する質問——しきい値、シーズン、観測場所——は各',
      link: '地点ページ',
      post: 'に専用のセクションがあります。',
    },
    items: SITE_FAQ_JA,
  },
  stormNight: {
    title: (kp, date) => `${date}のKp ${kp}：オーロラはどこから見えた？`,
    description: (kp, level, date) => `${date}の地磁気活動はKp ${kp}（${level}）に達しました。オーロラが頭上に出た場所、地平線近くに見えた場所、届かなかった場所を確認できます。`,
    h1Past: (kp, date) => `${date}のKp ${kp}：どこから見えた？`,
    h1Today: (kp) => `今夜のKp ${kp}：どこから見える？`,
    h1Upcoming: (kp, date) => `${date}のKp ${kp}予報：どこから見えそう？`,
    leadMeasured: 'GFZポツダムによる実測Kp（3時間ごと、UTC）。',
    leadForecast: '一部はNOAA SWPCの予報です。嵐は予報より早く・遅く・弱く来ることが多いので、当夜にもう一度確認してください。',
    quietLead: 'この日は地磁気嵐はありませんでした（Kpは5未満）。',
    timelineHeading: '1日のKpの推移（UTC）',
    forecastTag: '予報',
    reachHeading: 'オーロラがどこまで届いたか',
    reach: { visible: '見える', horizon: '地平線近く', none: '届かない' },
    needsKp: (kp) => `必要なKp：${kp}`,
    reachNote: 'その日の最大Kpを各地のしきい値と比べています。実際に見えたかどうかは、雲・日照・ピークの時間帯で決まります。',
    liveLink: 'リアルタイムの嵐モニターと27日予報',
    archiveHeading: '最近の嵐の夜',
    archiveNote: '過去1年でKpが5（G1の嵐）以上に達した日。',
    tonightLink: (kp) => `今日のKp ${kp}：どこから見える？ →`,
  },
  pageFaq: {
    monthOddsQ: (name, month) => `${month}の${name}でオーロラが見られる確率は？`,
    monthElsewhereQ: (month) => `${month}にオーロラが見やすいのはどこ？`,
    monthElsewhereA: (month, list) => `当サイトが追跡している他の場所のうち、${month}に見られる確率が高いのは${list}です（実際に観測できる時間帯がある夜の割合）。`,
    bestTimeQ: (name) => `${name}でオーロラを見るベストシーズンはいつ？`,
    bestTimeA: (name, month, odds) => `${name}で最も確率が高いのは${month}で、平均${odds}%の夜に実際に観測できる時間帯があります。数十年分の地磁気データと10年分の雲量履歴に基づく値です。`,
    seasonQ: (name) => `${name}でオーロラが見られるのは何月？`,
    seasonA: (name, from, to, months) => `${name}のオーロラシーズンは${from}から${to}まで、十分に暗くなる約${months}か月です。それ以外の時期は空が十分に暗くなりません。`,
    seasonAllYearA: (name) => `${name}は一年中どの月でもオーロラに十分な暗さがありますが、確率は季節によって大きく変わります。`,
    compareQ: (a, b) => `オーロラを見るなら${a}と${b}、どちらが良い？`,
  },
  meta: {
    siteTitle: '今夜オーロラは見える？——ライブオーロラ予報',
    siteDescription:
      '「今夜オーロラは見えるのか」というただ一つの質問への明快な答え。世界のベストなオーロラ地点のライブ視認性スコアと月別の確率。',
    destTitle: (name) => `今夜${name}でオーロラは見える？ライブ予報`,
    destDescription: (name, country) =>
      `${country}・${name}のオーロラ視認性スコアをライブ配信：暗さ、太陽活動、雲量、月明かりを「今夜の答え」にまとめ、7夜分の見通しも提供します。`,
    bestTimeTitle: (name, year) =>
      `${name}でオーロラを見るベストシーズン（${year}年・月別確率）`,
    bestTimeDescription: (name, kpFrom, kpTo) =>
      `${name}でオーロラに出会える確率が最も高い月は？${kpFrom}〜${kpTo}年の地磁気記録と10年分の雲量データから計算した、全12か月の確率。`,
    monthTitle: (name, month, oddsPart) => `${month}の${name}のオーロラ：${oddsPart}`,
    monthOddsPart: (odds) => `夜の${odds}%`,
    monthOddsFallback: '本当の確率',
    monthDescription: (name, month, kpFrom, kpTo) =>
      `${month}の${name}でオーロラは見える？${kpFrom}〜${kpTo}年の地磁気記録と10年分の現地雲量データに基づく正直な確率：暗い時間、晴天の見込み、そしてその月の本当の制約。`,
    destinationsTitle: '全オーロラ地点：今夜の予報',
    destinationsDescription:
      'このサイトが扱う全地点——トロムソ、アビスコ、レヴィ、ロフォーテン、ロヴァニエミ、レイキャビク、フェアバンクス、イエローナイフ——を、それぞれ今夜のオーロラ視認性スコアとともに。',
  },
  notFound: {
    title: 'このページは真っ暗です',
    body: { pre: 'このアドレスには何もありません。', link: '今夜のボード', post: 'をどうぞ——このサイトが扱う全地点が並んでいます。' },
  },
  maps: {
    ovalHeading: 'いまオーロラが出ている場所',
    ovalCredit: (t) => `NOAAのリアルタイム・オーロラ予報、${t} UTC時点。`,
    ovalAria: '北極の真上から見た北極圏の地図。現在のオーロラ・オーバルと各目的地を示しています。',
    skyHeading: (name) => `今夜の${name}周辺の雲マップ`,
    skyIntro: '暗い部分は晴れ、白いもやは雲です。スライダーで今夜の暗い時間帯を動かして雲の切れ間の移動を確認し、番号付きの各観測スポットの雲量をチェックしましょう。スコアと同じ雲の指標を使っているので、薄い上層雲は低い雲より影響が小さく数えられます。',
    sliderLabel: '時刻（現地時間）',
    legendClear: '晴れ',
    legendOvercast: '曇り',
    skyAria: (name) => `${name}周辺の雲予報マップ（番号付き観測スポット）`,
    spotTonight: (pct, hhmm) => `今夜：平均雲量${pct}%、最も晴れるのは${hhmm}ごろ`,
    skyCredit: '雲：Open-Meteo予報モデル · 海岸線：Natural Earth',
    ovalSubtitle: 'リアルタイムのオーロラ・オーバルと、各目的地の今夜の雲量',
    markerCloud: (name, pct) => `${name}：今夜の雲量${pct}%`,
    regions: {
      northAmerica: '北アメリカ',
      greenland: 'グリーンランド',
      europe: 'ヨーロッパ',
      asia: 'アジア',
      arcticCircle: '北極圏',
    },
  },
  glossary: {
    kp: 'Kpは地球の磁場がどれだけ乱れているかを示す指数で、0（静穏）から9（非常に強い嵐）まであります。値が高いほど、オーロラは極から離れた場所でも見えます。',
    ovalLegend: { aurora: '現在のオーロラ（明るいほど強い）', daylight: '日中', clear: '今夜は晴れ', partly: 'ところにより雲', cloudy: '曇り' },
  },
};
