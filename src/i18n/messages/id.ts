import type { Messages } from '@/i18n/types';
import { SITE_FAQ_ID } from './faq-id';

export const id: Messages = {
  ui: {
    navHome: 'Beranda',    navStorm: 'Pelacak badai',
    navMethodology: 'Cara kerja skor',
    navFaq: 'FAQ',
    navAbout: 'Tentang',
    navPrivacy: 'Privasi',
    navTerms: 'Ketentuan',
    footerCredits: {
      spaceWeatherFrom: 'Cuaca antariksa dari',
      and: 'dan',
      weatherBy: 'Cuaca oleh',
      tail: 'Skor adalah estimasi jujur, bukan janji — langit berbuat sesukanya.',
    },
    footerCommission:
      'Sebagian tautan tur dapat memberi kami komisi tanpa biaya tambahan bagi Anda; komisi itu tidak pernah memengaruhi skor.',
    trustpilot: 'Beri ulasan di Trustpilot',
    languageSwitcher: 'Bahasa',
    footerBestTimeHeading: 'Waktu terbaik berkunjung',
    footerAllDestinations: 'Semua destinasi',
    navDestinations: 'Destinasi',
    tabs: { home: 'Beranda', destinations: 'Tempat', storm: 'Badai', methodology: 'Skor', faq: 'FAQ' },
  },
  limiting: {
    darkness: 'Langit tidak pernah benar-benar gelap',
    geomagnetic: 'Matahari sedang tenang — aktivitas geomagnetik tidak cukup',
    sky: 'Awan adalah masalahnya',
    moon: 'Bulan yang terang memudarkan detail yang samar',
    none: 'Kondisi berpihak pada Anda',
  },
  factors: {
    names: {
      darkness: 'Langit gelap',
      geomagnetic: 'Aktivitas matahari',
      sky: 'Langit cerah',
      moon: 'Langit bebas bulan',
    },
    explainers: {
      darkness:
        'Seberapa gelap langit pada momen terbaik malam ini — matahari harus berada jauh di bawah horizon. Matahari tengah malam menyeret nilai ini ke nol, malam kutub menjaganya di 100%.',
      geomagnetic:
        'Prakiraan aktivitas geomagnetik (Kp) dibandingkan dengan kebutuhan lokasi ini agar aurora muncul tepat di atas kepala. Bilah penuh berarti ovalnya seharusnya menjangkau Anda.',
      sky: 'Seberapa luas langit yang dibiarkan terbuka oleh awan. Awan rendah menutup pandangan sepenuhnya; sirus tipis di ketinggian hanya melembutkannya.',
      moon: 'Seberapa sedikit bulan mengganggu. 100% berarti bulan sudah terbenam atau redup. Bulan terang di atas horizon memudarkan detail yang samar, tetapi tidak pernah menyembunyikan pertunjukan yang kuat.',
    },
    weakSpot: '— titik lemah malam ini',
  },
  verdict: {
    headline: (name, label) => `${name} malam ini: ${label}`,
    hourByHour: 'Malam ini, jam demi jam (waktu setempat)',
    bestWindow: (window) => `Waktu terbaik: ${window}`,
    factorsAt: (hhmm) => `Pukul ${hhmm}, momen terbaik malam ini`,
    updated: (hhmm) => `Prakiraan disusun pukul ${hhmm}. Diperbarui setiap 30 menit.`,
    blockTitle: (hhmm, score, kp) => `${hhmm} waktu setempat — skor ${score}, Kp ${kp}`,
  },
  board: {
    bestWindowTonight: (window) => `Terbaik sekitar pukul ${window} malam ini`,
    bestWindowOvernight: (window, date) => `Terbaik sekitar pukul ${window} dini hari menjelang ${date}`,
    unavailable: 'Prakiraan tidak tersedia',
    mostVisited: 'Paling banyak dikunjungi',
    prev: 'Destinasi sebelumnya',
    next: 'Destinasi berikutnya',
  },
  strip: { tonight: 'Malam ini', roughEstimate: 'estimasi kasar' },
  weather: {
    temp: 'Suhu udara',
    wind: 'Angin',
    cloudNow: 'Tutupan awan saat ini',
    clearingAt: (hhmm) => `Berawan sekarang, diperkirakan cerah sekitar pukul ${hhmm}.`,
  },
  banner: {
    kpDown:
      'Feed cuaca antariksa NOAA sedang tidak merespons, jadi skor belum bisa dihitung saat ini. Coba lagi sebentar lagi.',
    cloudDown:
      'Prakiraan awan sementara tidak tersedia — skor mengasumsikan langit cerah sampai datanya kembali.',
  },
  home: {
    title: 'Di mana langit sedang bersahabat malam ini',
    intro:
      'Peluang aurora malam ini di Tromsø, Abisko, Rovaniemi, Reykjavík, Fairbanks, dan lainnya, dihitung dari kegelapan, aktivitas matahari, awan, dan cahaya bulan. Diperbarui setiap 30 menit.',
    allDestinations: (n) => `Semua ${n} destinasi`,
    bookHeading: 'Kapan sebaiknya Anda memesan?',
    bookIntro:
      'Prakiraan malam ini baru berarti setelah Anda berada di sana. Untuk memilih waktu berangkat, inilah bulan terbaik setiap destinasi — persentase malam yang menawarkan jendela pengamatan sungguhan, dihitung dari 30 tahun catatan geomagnetik dan 10 tahun riwayat awan lokal.',
    compareLine: {
      pre: 'Bimbang antara dua tempat? Bandingkan keduanya langsung — ',
      mid: ', ',
      post: ', atau pasangan mana pun dari halaman destinasi.',
    },
    outlookHeading: 'Aktivitas matahari: 4 minggu ke depan',
    faqHeading: 'Sebelum Anda merencanakan',
    faqMore: {
      pre: 'Lebih banyak lagi — cahaya bulan, kamera ponsel, apakah tur sepadan — ada di ',
      link: 'FAQ lengkap',
    },
    fullYear: 'setahun penuh',
  },
  dest: {
    weekHeading: 'Tujuh malam ke depan',
    weekNote: (name) => ({
      pre: 'Tiga malam pertama memakai prakiraan Kp terperinci dari NOAA. Setelah itu, skor bersandar pada outlook 27 hari yang lebih kasar — anggap sebagai kecenderungan, bukan janji. Merencanakan lebih jauh? Lihat ',
      link: `waktu terbaik dalam setahun untuk ${name}`,
      post: '.',
    }),
    conditionsHeading: 'Kondisi saat ini',
    spotsHeading: 'Dari mana sebaiknya mengamati',
    webcamsHeading: 'Periksa langitnya sendiri',
    webcamsIntro: (name) => `Kamera langsung di sekitar ${name}:`,
    toursHeading: 'Perburuan berpemandu',
    toursIntro:
      'Di malam yang meragukan, pemandu lokal yang bisa menyetir menuju langit cerah mengalahkan berdiri diam. Berikut opsi-opsi dengan ulasan bagus:',
    compareHeading: (name) => `Bagaimana ${name} dibandingkan yang lain?`,
    faqHeading: 'Pertanyaan umum',
    noForecastTitle: (name) => `${name}: belum ada prakiraan saat ini`,
    noForecastBody:
      'Feed cuaca antariksa tidak merespons, jadi skor malam ini belum bisa dihitung. Bagian lain halaman ini tetap berfungsi.',
    vs: 'vs',
    compareHintTail: (ownName, ownPct, month, monthPct) =>
      `vs ${ownName} ${ownPct}% malam musim — puncaknya ${month} (${monthPct}%)`,
  },
  destinations: {
    monthMatrixHeading: 'Rencanakan per bulan',
    monthMatrixIntro: 'Setiap bulan dengan gelap sungguhan, beserta porsi malam yang menawarkan peluang melihat.',
    title: 'Semua destinasi, malam ini',
    intro: (n) =>
      `Papan lengkapnya — semua ${n} tempat yang dicakup situs ini, yang paling banyak dikunjungi lebih dulu, masing-masing dengan skor visibilitas malam ini. Masing-masing tertaut ke prakiraan langsung, titik pengamatan, webcam, dan peluang bulan demi bulan.`,
  },
  bestTime: {
    title: (name) => `Waktu terbaik melihat aurora di ${name}`,
    intro: (name, kpFrom, kpTo, cloudFrom, cloudTo) =>
      `Setiap batang adalah persentase malam yang menawarkan jendela pengamatan sungguhan — aktivitas geomagnetik di atas ambang lokal, plus setidaknya satu jam gelap dengan langit yang sebagian besar cerah. Dihitung dari catatan Kp ${kpFrom}–${kpTo} (GFZ Potsdam) dan riwayat awan per jam ${cloudFrom}–${cloudTo} untuk ${name} sendiri — bukan rata-rata Arktik yang generik.`,
    howToRead: 'Cara membacanya',
    topMonthsHeading: 'Tiga bulan yang patut diincar',
    monthItem: (odds) => `${odds}% malam.`,
    describe: (dark, kpPct, clearPct) =>
      `Dengan sekitar ${dark} jam gelap per malam, aktivitas geomagnetik mencapai level pengamatan pada ${kpPct}% hari, dan ${clearPct}% malam menawarkan jendela langit cerah.`,
    midnightSunNote:
      'Matahari tengah malam membuat langit terang sepanjang malam — tidak ada aurora yang terlihat, apa pun yang dilakukan matahari.',
    equinoxPara:
      'Dua pola muncul di setiap destinasi aurora: bulan-bulan sekitar ekuinoks (Maret dan September) lebih panas secara geomagnetik — efek Russell-McPherron — dan pertengahan musim dingin menukar lebih banyak jam gelap dengan lebih banyak awan. Iklim lokal yang menentukan pemenangnya, dan karena itulah grafik setiap destinasi terlihat berbeda.',
    backLine: {
      pre: 'Siap memeriksa kondisi? Kembali ke ',
      link: (name) => `prakiraan ${name} malam ini`,
      post: '.',
    },
    monthsShortNote: 'matahari tengah malam',
  },
  monthPage: {
    h1: (name, month) => `Aurora di ${name} pada bulan ${month}`,
    statWindow: 'malam menawarkan jendela',
    statDark: 'kegelapan per malam',
    statKp: 'hari dengan aktivitas matahari yang cukup',
    statClear: 'malam dengan satu jam cerah',
    yearHeading: (month) => `${month} dibandingkan bulan-bulan lain`,
    elsewhereHeading: (month) => `${month} di destinasi aurora lainnya`,
    midnightSun: 'matahari tengah malam',
    pctOfNights: (odds) => `${odds}% malam`,
    sourcesLine: (kpFrom, kpTo, cloudFrom, cloudTo, name) => ({
      pre: `Angka-angka berasal dari catatan Kp ${kpFrom}–${kpTo} (GFZ Potsdam) dan riwayat awan per jam ${cloudFrom}–${cloudTo} untuk ${name} sendiri — metode lengkapnya ada di `,
      methodologyLink: 'halaman metodologi',
      mid: '. Segera berangkat? Cek ',
      forecastLink: (n) => `prakiraan langsung ${n} malam ini`,
      post: '.',
    }),
    prevNext: (month, name) => `${month} di ${name}`,
    fullYearOverview: 'ikhtisar setahun penuh',
  },
  monthCopy: {
    headlineImpossible: (name, month) =>
      `Tidak — matahari tengah malam membuat langit ${name} terang sepanjang bulan ${month}.`,
    headlineExcellent: (name, month, odds) =>
      `${name} pada bulan ${month} adalah salah satu pilihan terbaiknya: jendela pengamatan sungguhan pada ${odds}% malam.`,
    headlineGood: (name, month, odds) =>
      `${name} pada bulan ${month} adalah pilihan solid: jendela pengamatan sungguhan pada ${odds}% malam.`,
    headlineFair: (name, month, odds) =>
      `${name} pada bulan ${month} menawarkan jendela pengamatan pada ${odds}% malam — mungkin, dengan kesabaran.`,
    headlinePoor: (name, month, odds) =>
      `${name} pada bulan ${month} adalah taruhan berat: jendela hanya pada ${odds}% malam.`,
    impossiblePara1: (name, month) =>
      `Di lintang ${name}, matahari tidak pernah turun cukup jauh di bawah horizon pada bulan ${month} sehingga langit tidak pernah benar-benar gelap. Aurora bisa saja sedang menari tepat di atas kepala — Anda hanya tidak bisa melihatnya di langit yang terang.`,
    impossiblePara2: (month) =>
      `Jika jadwal Anda terkunci di bulan ${month}, tidak ada titik pengamatan atau tur yang bisa mengakali fisika. Geser perjalanan ke tepi musim — paling awal akhir Agustus, atau musim semi sebelum terang kembali.`,
    numbersPara: (month, name, dark, kpPct, clearPct) =>
      `Angka di baliknya: malam bulan ${month} di ${name} rata-rata punya sekitar ${dark} jam gelap, aktivitas geomagnetik mencapai level pengamatan lokal pada ${kpPct}% hari, dan ${clearPct}% malam menawarkan setidaknya satu jam yang cukup cerah setelah gelap.`,
    cloudsLimiter: (month) =>
      `Langit itu sendiri adalah hambatan utama di bulan ${month} — awan merusak lebih banyak malam daripada aktivitas matahari yang tenang. Sediakan malam cadangan, dan bersiaplah menyetir menuju celah mana pun yang ditunjukkan prakiraan awan.`,
    kpLimiter: (month) =>
      `Aktivitas geomagnetik adalah pembatasnya di sini: pada banyak hari di bulan ${month}, matahari terlalu tenang untuk lintang ini. Pantau prakiraan Kp 3 hari dan rencanakan malam-malam yang fleksibel di sekitar hari-hari aktif.`,
    luckLimiter: (month) =>
      `Baik awan maupun aktivitas matahari tidak mendominasi — kegagalan di bulan ${month} biasanya sekadar nasib buruk satu malam. Beberapa malam berturut-turut adalah asuransi yang jujur.`,
    equinoxPara: (month) =>
      `Bulan ${month} juga diuntungkan efek ekuinoks: di sekitar ekuinoks, medan magnet Bumi berpasangan lebih efisien dengan angin matahari (efek Russell-McPherron), dan 30 tahun catatan menunjukkan hari aktif yang terukur lebih banyak daripada pertengahan musim dingin.`,
  },
  compare: {
    title: (a, b) => `${a} vs ${b} untuk Aurora: Mana yang Sebaiknya Anda Pesan?`,
    h1: (a, b) => `${a} vs ${b} untuk aurora`,
    verdictTie: (a, aPct, b, bPct) =>
      `Dari peluang mentah, keduanya nyaris seri — ${a} rata-rata ${aPct}% malam sepanjang musimnya, ${b} ${bPct}%. Putuskan berdasarkan logistik, pemandangan, dan harga, bukan statistik.`,
    verdictWinner: (winner, wPct, loser, lPct, month, monthPct) =>
      `${winner} menang dari sisi angka: jendela pengamatan pada ${wPct}% malam musim dibandingkan ${lPct}% untuk ${loser}, dengan puncak di bulan ${month} sebesar ${monthPct}%.`,
    monthByMonth: 'Bulan demi bulan',
    twoTrips: 'Dua perjalanan yang berbeda',
    tonightLink: 'Prakiraan malam ini',
    bestTimeLink: 'waktu terbaik berangkat',
    moreHeading: 'Perbandingan lainnya',
    table: {
      country: 'Negara',
      kpNeeded: 'Aktivitas matahari yang dibutuhkan (ambang Kp — makin rendah makin baik)',
      seasonLength: 'Panjang musim (bulan dengan langit gelap)',
      bestMonth: 'Bulan terbaik',
      seasonAvg: 'Rata-rata malam pengamatan per musim',
      clearShare: 'Persentase malam cerah sepanjang musim',
    },
  },
  storm: {
    title: 'Pelacak Badai Geomagnetik: Adakah Badai Aurora Malam Ini?',
    description:
      'Indeks Kp langsung dan level badai skala G NOAA saat ini, prakiraan geomagnetik tiga hari ke depan, dan hari-hari aktif mendatang dari outlook 27 hari — dengan batasan yang jujur.',
    navLabel: 'Pelacak badai',
    kpNow: (kind) => `${kind} · indeks planeter saat ini`,
    feedDown: 'feed cuaca antariksa tidak tersedia',
    yesHeadline: (level, name) => ({
      pre: 'Ya — ',
      levelText: `${name.toLowerCase()} ${level}`,
      post: ' sedang berlangsung',
    }),
    noHeadline: 'Tidak ada badai geomagnetik saat ini',
    unknownHeadline: 'Status badai belum diketahui saat ini',
    yesPara:
      'Malam ini aurora tampil lebih terang dan menjangkau lebih jauh dari kutub daripada biasanya. Awan dan kegelapan tetap menentukan apa yang benar-benar Anda lihat — periksa destinasi Anda di bawah.',
    noPara:
      'Kondisi tenang hingga sedikit terganggu. Destinasi Arktik di bawah oval aurora tetap bisa mendapat pertunjukan bagus — badai adalah bonus, bukan syarat.',
    allScoresLink: (count) => `Skor malam ini untuk semua ${count} destinasi`,
    next3Heading: 'Tiga hari ke depan',
    outlookHeading: 'Indeks Kp: outlook 27 hari',
    scaleHeading: 'Skala G, diterjemahkan',
    scaleCols: { level: 'Level', kp: 'Kp', meaning: 'Artinya bagi pemburu aurora' },
    gNames: {
      G0: 'Tanpa badai',
      G1: 'Badai minor',
      G2: 'Badai moderat',
      G3: 'Badai kuat',
      G4: 'Badai parah',
      G5: 'Badai ekstrem',
    },
    gMeanings: {
      G0: 'Tenang hingga sedikit terganggu. Destinasi di bawah oval aurora tetap bisa mendapat pertunjukan bagus.',
      G1: 'Pertunjukan Arktik lebih terang; semburat di horizon dari Skotlandia dan AS bagian utara.',
      G2: 'Pertunjukan kuat tepat di atas kepala di Arktik; terlihat di seluruh Skandinavia dan Kanada.',
      G3: 'Aurora menjangkau Eropa tengah dan AS bagian tengah pada malam cerah.',
      G4: 'Langka — pertunjukan jauh ke lintang menengah; langit Arktik bisa membuat kamera kewalahan.',
      G5: 'Peristiwa bersejarah (Carrington, Mei 2024): aurora di lintang tropis.',
    },
    faqHeading: 'Pertanyaan seputar badai',
    faq: [
      {
        q: 'Apakah badai geomagnetik menjamin saya akan melihat aurora?',
        a: 'Tidak. Badai membuat aurora lebih terang dan mendorongnya lebih jauh dari kutub, tetapi awan, siang hari, dan matahari tengah malam memveto segalanya. Periksa halaman destinasi Anda — skornya sudah menggabungkan badai dengan kondisi langit lokal.',
      },
      {
        q: 'Seberapa jauh ke selatan badai bisa membuat aurora terlihat?',
        a: 'Kira-kira: G1 menjangkau AS paling utara dan Skotlandia di horizon; G3 bisa mencapai AS bagian tengah dan Jerman; G4–G5 yang langka pernah menerangi langit hingga Spanyol dan Texas. Pertunjukan tepat di atas kepala tetap milik destinasi Arktik.',
      },
      {
        q: 'Seberapa jauh ke depan badai bisa diprediksi?',
        a: 'Sekitar tiga hari dengan akurasi sungguhan — waktu yang dibutuhkan angin matahari untuk tiba setelah letusan. Outlook 27 hari hanya memproyeksikan rotasi matahari; anggap hari-hari aktifnya sebagai sinyal awal, jangan pernah sebagai janji.',
      },
    ],
    methodologyLine: {
      pre: 'Cara kerja bagian prakiraan lainnya — kegelapan, awan, cahaya bulan — ada di ',
      link: 'halaman metodologi',
      post: '.',
    },
    bandLegend: {
      storm: 'Kp 5+ Peluang tinggi',
      active: 'Kp 3-4 Peluang bagus',
      quiet: 'Kp 1-2 Peluang rendah',
    },
    bandMeaning: {
      storm:
        'Siaga badai: aurora kemungkinan lebih kuat dan lebih jauh ke selatan. Periksa ulang prakiraan 3 hari saat tanggalnya mendekat.',
      active: 'Aktivitas lumayan — pertunjukan bagus di bawah oval aurora jika langit mendukung.',
      quiet: 'Matahari tenang. Destinasi Arktik di bawah oval tetap bisa unjuk gigi.',
    },
    barTooltip: (date, kp, level) => `${date}: Kp maks ${kp} (${level})`,
    dayAria: (date, kp, explain) => `${date}: Kp maks ${kp}. ${explain}`,
    dayExplain: (level, name, meaning) => `${level} — ${name}: ${meaning}`,
  },
  faqPage: {
    title: 'Pertanyaan Seputar Aurora, Dijawab dengan Jujur',
    description:
      'Berapa Kp yang sebenarnya Anda butuhkan? Apakah bulan purnama merusaknya? Bisakah ponsel Anda menangkapnya? Jawaban lugas untuk pertanyaan yang muncul di setiap perjalanan berburu aurora.',
    h1: 'Pertanyaan aurora, dijawab dengan jujur',
    intro: {
      pre: 'Pertanyaan umum yang muncul di setiap perjalanan berburu aurora. Untuk pertanyaan tentang tempat tertentu — ambang, musim, lokasi berdiri — setiap ',
      link: 'halaman destinasi',
      post: ' punya bagiannya sendiri.',
    },
    items: SITE_FAQ_ID,
  },
  stormNight: {
    title: (kp, date) => `Kp ${kp} pada ${date}: dari mana aurora borealis terlihat?`,
    description: (kp, level, date) => `Aktivitas geomagnetik pada ${date} memuncak di Kp ${kp} (${level}). Lihat destinasi mana yang mendapat aurora di atas kepala, rendah di cakrawala, atau di luar jangkauan.`,
    h1Past: (kp, date) => `Kp ${kp} pada ${date}: dari mana terlihat?`,
    h1Today: (kp) => `Kp ${kp} malam ini: dari mana terlihat?`,
    h1Upcoming: (kp, date) => `Prakiraan Kp ${kp} untuk ${date}: dari mana bisa terlihat?`,
    leadMeasured: 'Kp terukur dari GFZ Potsdam, dalam blok 3 jam (UTC).',
    leadForecast: 'Sebagian merupakan prakiraan NOAA SWPC: badai sering datang lebih awal, lebih lambat, atau lebih lemah dari perkiraan, jadi periksa lagi pada malam itu.',
    quietLead: 'Tidak ada badai geomagnetik pada tanggal ini: Kp tetap di bawah 5.',
    timelineHeading: 'Kp sepanjang hari (UTC)',
    forecastTag: 'prakiraan',
    reachHeading: 'Seberapa jauh aurora menjangkau',
    reach: { visible: 'Terlihat', horizon: 'Rendah di cakrawala', none: 'Di luar jangkauan' },
    needsKp: (kp) => `Perlu Kp ${kp}`,
    reachNote: 'Di sini Kp tertinggi hari itu dibandingkan dengan ambang tiap destinasi. Awan, cahaya siang, dan waktu puncak tetap menentukan apa yang benar-benar terlihat.',
    liveLink: 'Pemantau badai langsung dan prakiraan 27 hari',
    archiveHeading: 'Malam badai terbaru',
    archiveNote: 'Hari-hari dalam setahun terakhir ketika Kp mencapai 5 (badai G1) atau lebih.',
    tonightLink: (kp) => `Kp ${kp} hari ini: dari mana terlihat? →`,
  },
  pageFaq: {
    monthOddsQ: (name, month) => `Seberapa besar peluang melihat aurora borealis di ${name} pada bulan ${month}?`,
    monthElsewhereQ: (month) => `Di mana peluang terbaik melihat aurora pada bulan ${month}?`,
    monthElsewhereA: (month, list) => `Di antara destinasi lain yang kami pantau, peluang terbaik pada bulan ${month} ada di ${list} (porsi malam dengan jendela pengamatan nyata).`,
    bestTimeQ: (name) => `Kapan waktu terbaik melihat aurora borealis di ${name}?`,
    bestTimeA: (name, month, odds) => `${month} adalah bulan terbaik di ${name}: rata-rata ${odds}% malam memberi jendela pengamatan nyata, berdasarkan data geomagnetik puluhan tahun dan sepuluh tahun riwayat awan.`,
    seasonQ: (name) => `Pada bulan apa saja aurora bisa terlihat di ${name}?`,
    seasonA: (name, from, to, months) => `Musim aurora di ${name} berlangsung dari ${from} hingga ${to}, sekitar ${months} bulan dengan kegelapan yang cukup. Di luar itu, langit tidak pernah cukup gelap.`,
    seasonAllYearA: (name) => `${name} cukup gelap untuk aurora di setiap bulan sepanjang tahun, meski peluangnya sangat berubah menurut musim.`,
    compareQ: (a, b) => `${a} atau ${b}: mana yang lebih baik untuk aurora borealis?`,
  },
  meta: {
    siteTitle: 'Apakah Aurora Terlihat? Prakiraan Aurora Malam Ini',
    siteDescription:
      'Jawaban lugas untuk satu pertanyaan: akankah Anda melihat aurora malam ini? Skor visibilitas langsung dan peluang bulan demi bulan untuk destinasi aurora terbaik di dunia.',
    destTitle: (name) => `Apakah Aurora Terlihat di ${name} Malam Ini? Prakiraan Langsung`,
    destDescription: (name, country) =>
      `Skor visibilitas aurora langsung untuk ${name}, ${country}: kegelapan, aktivitas matahari, tutupan awan, dan cahaya bulan digabungkan menjadi jawaban malam ini, plus outlook 7 malam.`,
    bestTimeTitle: (name, year) =>
      `Waktu Terbaik Melihat Aurora di ${name} (Peluang Bulan demi Bulan ${year})`,
    bestTimeDescription: (name, kpFrom, kpTo) =>
      `Bulan apa yang memberi Anda peluang aurora terbaik di ${name}? Peluang untuk semua 12 bulan, dihitung dari catatan geomagnetik ${kpFrom}-${kpTo} dan sepuluh tahun riwayat awan.`,
    monthTitle: (name, month, oddsPart) => `Aurora di ${name} pada Bulan ${month}: ${oddsPart}`,
    monthOddsPart: (odds) => `${odds}% Malam`,
    monthOddsFallback: 'Peluang Nyata',
    monthDescription: (name, month, kpFrom, kpTo) =>
      `Bisakah Anda melihat aurora di ${name} pada bulan ${month}? Peluang jujur dari catatan geomagnetik ${kpFrom}–${kpTo} dan sepuluh tahun riwayat awan lokal: jam gelap, peluang langit cerah, dan apa yang sebenarnya membatasi bulan itu.`,
    destinationsTitle: 'Semua Destinasi Aurora: Prakiraan Malam Ini',
    destinationsDescription:
      'Semua destinasi yang dicakup situs ini — Tromsø, Abisko, Levi, Lofoten, Rovaniemi, Reykjavík, Fairbanks, dan Yellowknife — masing-masing dengan skor visibilitas aurora malam ini.',
  },
  notFound: {
    title: 'Halaman ini gelap gulita',
    body: {
      pre: 'Tidak ada apa-apa di alamat ini. Coba ',
      link: 'papan malam ini',
      post: ' — di sana tercantum semua destinasi yang dicakup situs ini.',
    },
  },
  maps: {
    ovalHeading: 'Di mana aurora saat ini',
    ovalCredit: (t) => `Prakiraan aurora langsung dari NOAA, berlaku untuk ${t} UTC.`,
    ovalAria: 'Peta Arktik dilihat dari atas Kutub Utara, menampilkan oval aurora terkini dan destinasi.',
    skyHeading: (name) => `Peta awan malam ini di sekitar ${name}`,
    skyIntro: 'Gelap berarti langit cerah; kabut putih berarti awan. Geser melalui jam-jam gelap malam ini untuk melihat ke mana celah awan bergerak, dan periksa awan di setiap titik pengamatan bernomor. Ukurannya sama dengan skor: awan tinggi yang tipis dihitung lebih kecil daripada awan rendah.',
    sliderLabel: 'Jam, waktu setempat',
    legendClear: 'Cerah',
    legendOvercast: 'Mendung',
    skyAria: (name) => `Peta prakiraan awan di sekitar ${name} dengan titik pengamatan bernomor`,
    spotTonight: (pct, hhmm) => `Malam ini: rata-rata ${pct}% awan, paling cerah sekitar ${hhmm}`,
    skyCredit: 'Awan: model prakiraan Open-Meteo · Garis pantai: Natural Earth',
    ovalSubtitle: 'Oval aurora langsung, dengan awan malam ini di setiap destinasi',
    markerCloud: (name, pct) => `${name}: ${pct}% awan malam ini`,
    regions: {
      northAmerica: 'Amerika Utara',
      greenland: 'Greenland',
      europe: 'Eropa',
      asia: 'Asia',
      arcticCircle: 'Lingkar Arktik',
    },
  },
  glossary: {
    kp: 'Kp mengukur seberapa bergejolak medan magnet Bumi, dari 0 (tenang) hingga 9 (badai hebat). Makin tinggi nilainya, makin jauh dari kutub aurora bisa terlihat.',
    ovalLegend: { aurora: 'Aurora sekarang (lebih terang = lebih kuat)', daylight: 'Siang hari', clear: 'Cerah malam ini', partly: 'Sedikit berawan', cloudy: 'Berawan' },
  },
};
