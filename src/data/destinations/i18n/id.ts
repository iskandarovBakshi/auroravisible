import type { DestinationL10n } from './index';

/** Prosa destinasi dalam bahasa Indonesia. Nama titik pengamatan dan waktu tempuh dibiarkan apa adanya. */
export const id: Record<string, DestinationL10n> = {
  tromso: {
    tagline: 'Ibu kota aurora di Arktik',
    intro:
      'Tromsø berada tepat di bawah oval aurora, 350 km di utara Lingkar Arktik. Bahkan pada malam yang tenang secara geomagnetik, cahaya utara sering muncul tepat di atas kepala — pertanyaan sesungguhnya di sini hampir selalu soal awan, bukan matahari.',
    viewspotDescriptions: {
      Telegrafbukta:
        'Taman pantai menghadap selatan di Tromsøya dengan polusi cahaya rendah, 10 menit dari pusat kota.',
      'Fjellheisen (Cable Car) upper station':
        'Titik pandang di ketinggian 421 m di atas lampu kota, dengan panorama fjord.',
      'Kvaløya (Whale Island)':
        'Lanskap fjord berlangit gelap jauh dari cahaya kota; favorit fotografer lokal.',
      Sommarøy:
        'Pantai berpasir putih dan horizon laut terbuka — salah satu tempat tergelap yang mudah dijangkau.',
    },
    faq: [
      {
        q: 'Apakah saya perlu badai matahari kuat untuk melihat aurora di Tromsø?',
        a: 'Tidak. Tromsø berada di bawah oval aurora, jadi malam dengan Kp 1–2 pun rutin menghadirkan pertunjukan tepat di atas kepala. Awan jauh lebih sering menjadi faktor pembatas daripada aktivitas matahari.',
      },
      {
        q: 'Kapan musim aurora di Tromsø?',
        a: 'Kira-kira 10 September sampai 10 April. Dari pertengahan Mei hingga akhir Juli, matahari tengah malam membuat langit terlalu terang untuk aurora apa pun.',
      },
      {
        q: 'Apakah ikut tur perburuan lebih baik daripada mengamati dari kota?',
        a: 'Di malam berawan, ya — pemandu menyetir menuju celah awan, sering ke pedalaman ke arah perbatasan Finlandia yang langitnya secara statistik lebih cerah.',
      },
    ],
  },
  yellowknife: {
    tagline: 'Peluang aurora tertinggi di Amerika Utara',
    intro:
      'Lintang geomagnetik Yellowknife adalah yang tertinggi di antara semua kota aurora yang mudah dijangkau — ovalnya berada tepat di atas kepala hampir setiap malam. Tambahkan pedalaman subarktik Kanada yang datar dan kering, hasilnya adalah tingkat penampakan yang legendaris.',
    viewspotDescriptions: {
      'Aurora Village':
        'Kamp tipi yang dibangun khusus di timur laut kota dengan area pengamatan berpemanas.',
      'Prelude Lake Territorial Park':
        'Taman tepi danau yang gelap di Ingraham Trail, favorit untuk berkendara sendiri.',
      'Pilots Monument':
        'Bukit batu di atas Old Town untuk pengamatan dalam kota di malam-malam yang kuat.',
    },
    faq: [
      {
        q: 'Seberapa sering aurora terlihat di Yellowknife?',
        a: 'Operator lokal menyebut penampakan di lebih dari 90% malam cerah musim dingin dalam masa inap 3 malam — ovalnya praktis berada tepat di atas kepala, sehingga Kp 0–1 pun menghasilkan pertunjukan.',
      },
      {
        q: 'Mengapa Yellowknife mengalahkan tempat-tempat yang lebih utara?',
        a: 'Oval aurora adalah cincin yang mengelilingi kutub geomagnetik, bukan kutub geografis — Yellowknife berada hampir tepat di bawahnya, sementara sebagian besar Arktik tinggi justru terlalu jauh ke utara.',
      },
      {
        q: 'Musim gugur atau musim dingin?',
        a: 'Ada dua musim: akhir Agustus–September (lebih hangat, danau belum membeku) dan pertengahan November–awal April (dingin, langit paling kering). Oktober lebih berawan selama masa pembekuan.',
      },
    ],
  },
  abisko: {
    tagline: 'Langit tercerah di zona aurora secara statistik',
    intro:
      'Abisko terletak di bayangan hujan pegunungan Skandinavia, dalam iklim mikro yang terkenal dengan "lubang biru" langit cerahnya. Dipadukan dengan posisinya di bawah oval aurora, tingkat keberhasilannya termasuk yang tertinggi di dunia.',
    viewspotDescriptions: {
      'Aurora Sky Station, Mount Nuolja':
        'Titik pandang di ketinggian 900 m yang dilayani kursi gantung, di atas sebagian besar sisa awan dan cahaya.',
      'Torneträsk lakeshore':
        'Horizon terbuka yang sangat luas di atas danau terbesar keenam di Swedia, tepat di samping desa.',
      'Abisko canyon':
        'Ngarai sungai yang dramatis, dua menit dari pintu masuk taman nasional.',
    },
    faq: [
      {
        q: 'Mengapa Abisko dianggap tempat terbaik di Eropa untuk aurora?',
        a: 'Bayangan hujan pegunungannya menjaga langit tetap cerah ketika seluruh pesisir Norwegia tertutup awan, dan letaknya di bawah oval aurora — malam yang tenang pun (Kp 1–2) tetap menghasilkan.',
      },
      {
        q: 'Bagaimana cara ke sana?',
        a: 'Naik kereta atau menyetir 1,5 jam ke barat dari Kiruna; kereta malam dari Stockholm juga berhenti di Abisko Turiststation.',
      },
      {
        q: 'Apakah saya perlu tiket Sky Station untuk melihat sesuatu?',
        a: 'Tidak — tepi danau dan ngarainya sangat bagus dan gratis. Sky Station membelikan Anda ketinggian di atas awan rendah dan kafe berpemanas.',
      },
    ],
  },
  fairbanks: {
    tagline: 'Markas besar aurora Amerika Utara',
    intro:
      'Fairbanks berada di bawah oval aurora di pedalaman Alaska yang kering — jauh dari awan pesisir, dengan malam musim dingin yang panjang, dingin, dan cerah. University of Alaska telah meneliti aurora di sini selama lebih dari satu abad.',
    viewspotDescriptions: {
      'Cleary Summit':
        'Pelataran parkir di punggung bukit Steese Highway di atas kabut es — titik pengamatan klasik.',
      'Murphy Dome': 'Kubah di ketinggian 880 m dengan horizon 360° di barat kota.',
      'Chena Lakes Recreation Area':
        'Pemandangan tepi danau yang gelap 25 km di tenggara, cocok saat perbukitan berkabut.',
    },
    faq: [
      {
        q: 'Mengapa Fairbanks dan bukan Anchorage?',
        a: 'Fairbanks 6 derajat lintang lebih dekat ke oval dan berada di pedalaman yang kering — lebih banyak aurora dan jauh lebih sedikit awan dibanding pesisir selatan Alaska.',
      },
      {
        q: 'Seberapa dingin musim aurora di sana?',
        a: 'Malam di bulan Januari rata-rata sekitar −25 °C dan bisa mencapai −40. Tur dengan kabin berpemanas ada bukan tanpa alasan; berpakaianlah yang sesuai.',
      },
      {
        q: 'Kapan waktu terbaiknya?',
        a: 'Akhir Agustus hingga pertengahan April. Maret adalah favorit warga lokal — malam lebih panjang dan lebih hangat, langit secara statistik lebih cerah, plus lonjakan aktivitas ekuinoks.',
      },
    ],
  },
  lofoten: {
    tagline: 'Aurora di atas desa nelayan dan puncak granit',
    intro:
      'Kepulauan Lofoten (berpusat di Svolvær) menawarkan latar depan aurora paling fotogenik di Eropa — kabin rorbu merah, fjord, dan puncak-puncak bergerigi. Arus Teluk menjaga musim dingin tetap hangat, tetapi juga membawa awan Atlantik; jadi waktu sangat menentukan.',
    viewspotDescriptions: {
      'Hauklandstranda beach':
        'Pantai Arktik berpasir putih tanpa polusi cahaya, situs ziarah para fotografer.',
      'Henningsvær':
        'Desa nelayan ikonis di atas pulau-pulau kecilnya sendiri; berjalanlah melewati stadion untuk langit gelap.',
      'Gimsøya': 'Pulau datar dan terbuka dengan horizon 360°, digemari untuk panorama aurora.',
    },
    faq: [
      {
        q: 'Apakah Lofoten lebih berawan daripada Tromsø?',
        a: 'Keduanya pesisir dan rawan awan, tetapi geografi Lofoten memungkinkan Anda berpindah antar-iklim mikro dengan cepat — berpindah posisi 30 menit sering menemukan celah.',
      },
      {
        q: 'Mengapa memilih Lofoten khusus untuk aurora?',
        a: 'Latar depannya. Tidak ada tempat lain yang memadukan pantai, puncak alpen, dan desa nelayan di bawah oval — kalau fotografi tujuannya, Lofoten pilihannya.',
      },
    ],
  },
  reykjavik: {
    tagline: 'Aurora di atas negeri api dan es',
    intro:
      'Reykjavík berada sedikit di selatan oval aurora, jadi pertunjukannya butuh aktivitas geomagnetik sedikit lebih tinggi daripada di Norwegia Arktik — tetapi Islandia membalasnya dengan latar depan vulkanik dan pelarian mudah dari cahaya kota dengan menyetir sendiri.',
    viewspotDescriptions: {
      'Grótta lighthouse':
        'Titik klasik dalam kota di ujung semenanjung Seltjarnarnes, gelap ke arah laut.',
      'Þingvellir National Park':
        'Lembah retakan warisan UNESCO dengan polusi cahaya nyaris nol dan latar yang dramatis.',
      'Kleifarvatn lake':
        'Tepian berpasir hitam di semenanjung Reykjanes, sering lebih cerah daripada kotanya.',
    },
    faq: [
      {
        q: 'Bisakah saya melihat aurora dari Reykjavík sendiri?',
        a: 'Bisa, di malam-malam aktif (Kp 3+) — pergilah ke Grótta atau taman yang gelap. Untuk aktivitas moderat, sebaiknya menyetir 30–45 menit keluar dari cahaya kota.',
      },
      {
        q: 'Bulan apa yang paling bagus di Islandia?',
        a: 'Akhir Agustus sampai pertengahan April. September dan Maret secara statistik memadukan langit gelap, cuaca lebih hangat, dan puncak aktivitas ekuinoks.',
      },
      {
        q: 'Mengapa prakiraan di sini berubah begitu cepat?',
        a: 'Islandia berada di jalur badai Atlantik Utara — sistem awan bergerak cepat, dan itu pula sebabnya perburuan fleksibel dengan mobil sering mengalahkan menunggu di satu lokasi tetap.',
      },
    ],
  },
  rovaniemi: {
    tagline: 'Kampung halaman Sinterklas di bawah cahaya utara',
    intro:
      'Rovaniemi berada tepat di Lingkar Arktik, sedikit di selatan pita oval aurora yang biasa — pertunjukannya butuh aktivitas moderat (Kp 2–3), tetapi iklim kontinental Lapland menghadirkan malam musim dingin yang lebih cerah dan tenang daripada pesisir Norwegia.',
    viewspotDescriptions: {
      'Arktikum beach':
        'Titik di tepi sungai di belakang museum Arktikum, menghadap utara ke arah Ounasjoki.',
      'Ounasvaara hill':
        'Bukit berhutan di atas kota dengan pemandangan utara terbuka dari lereng ski.',
      'Vikaköngäs rapids': 'Kawasan belantara tepi sungai yang gelap di sepanjang E75, favorit para pemandu.',
    },
    faq: [
      {
        q: 'Apakah Rovaniemi terlalu jauh di selatan untuk aurora?',
        a: 'Tidak — rata-rata aurora terlihat kira-kira setiap dua malam cerah sekali selama musimnya, meski Anda butuh aktivitas sedikit lebih tinggi (Kp 2–3) daripada di Tromsø atau Abisko.',
      },
      {
        q: 'Kapan sebaiknya saya berkunjung?',
        a: 'September sampai Maret. Puncak musim dingin menawarkan malam panjang dan latar bersalju; September menawarkan aurora yang terpantul di danau-danau yang belum membeku.',
      },
      {
        q: 'Bisakah digabung dengan kunjungan ke Santa Claus Village?',
        a: 'Bisa — desanya 8 km di utara kota, dan sekelilingnya cukup gelap untuk aurora di malam-malam aktif.',
      },
    ],
  },
  saariselka: {
    tagline: 'Resor perbukitan dekat Ivalo, jauh di dalam Lapland Finlandia yang gelap',
    intro:
      'Saariselkä adalah resor kecil di tepi Taman Nasional Urho Kekkonen, 25 menit dari bandara Ivalo. Letaknya hampir seutara Abisko, di pedalaman dan gelap, sehingga aurora muncul di sebagian besar malam cerah. Di kabin beratap kaca, Anda bisa menonton dari tempat tidur.',
    viewspotDescriptions: {
      'Kaunispää fell': 'Puncak tanpa pohon di ketinggian 438 m dengan cakrawala 360°, bisa dicapai lewat jalan.',
      'Lake Inari shore (Ivalo)': 'Danau beku dengan cakrawala utara terbuka, jauh dari lampu desa.',
      'Urho Kekkonen National Park trails': 'Dengan sepatu salju atau ski, beberapa ratus meter ke dalam hutan sudah gelap total.',
    },
    faq: [
      { q: 'Saariselkä atau Ivalo: menginap di mana?', a: 'Ivalo adalah kota bandara; Saariselkä, 25 menit ke selatan, punya hotel, iglo kaca, dan perbukitan. Untuk aurora, menginaplah di Saariselkä atau di kabin di luar keduanya.' },
      { q: 'Apakah Saariselkä lebih baik dari Rovaniemi untuk aurora?', a: 'Ya, karena dua hal: letaknya sekitar 200 km lebih utara sehingga butuh Kp lebih rendah, dan jauh lebih gelap daripada kota berpenduduk 65.000 jiwa.' },
      { q: 'Kapan musimnya?', a: 'Akhir Agustus hingga pertengahan April. Puncak musim dingin punya malam terpanjang, tetapi akhir musim dingin (Februari–Maret) biasanya lebih cerah.' },
    ],
  },
  levi: {
    tagline: 'Resor ski terbesar di Finlandia, dengan aurora di atas lereng',
    intro:
      'Levi adalah resor ski 15 menit dari bandara Kittilä, selintang dengan Kiruna. Resor lengkap (ski, husky, restoran) berpadu dengan perbukitan gelap dan rawa terbuka yang hanya beberapa menit berkendara, jadi dari akhir Agustus hingga April sebagian besar malam cerah membawa aurora.',
    viewspotDescriptions: {
      'Levi fell summit': 'Puncak 531 m menjulang di atas lampu resor, dengan pemandangan ke segala arah.',
      'Immeljärvi lake': 'Danau beku kecil tepat di selatan resor, gelap dan terbuka ke utara.',
      'Aakenus fell road': 'Jalan sepi melewati hutan dan rawa, dengan tempat berhenti jauh dari lampu.',
    },
    faq: [
      { q: 'Bisakah aurora terlihat dari desa Levi?', a: 'Pada malam yang kuat bisa, tetapi lampu lereng menenggelamkan aurora yang redup. Keluar 5–10 menit dari pusat, kontrasnya jauh lebih baik.' },
      { q: 'Levi atau Rovaniemi?', a: 'Levi sekitar 150 km lebih utara dan jauh lebih gelap, jadi peluangnya lebih baik. Rovaniemi unggul dalam atraksi Sinterklas dan akses kereta.' },
      { q: 'Berapa Kp yang dibutuhkan di Levi?', a: 'Sekitar Kp 2 membawa aurora ke atas kepala atau tinggi di langit utara; Kp 3 ke atas bisa memenuhi seluruh langit.' },
    ],
  },
  whitehorse: {
    tagline: 'Aurora di alam liar Yukon, sekali terbang dari Vancouver',
    intro:
      'Whitehorse adalah ibu kota Yukon di Kanada, kota kecil yang dikelilingi pegunungan, danau, dan alam liar yang hampir kosong. Letaknya tepat di selatan oval aurora, jadi aktivitas sedang sudah membawa cahaya tinggi di langit utara. Iklim pedalaman yang kering menjaga langit musim dingin cukup cerah.',
    viewspotDescriptions: {
      'Fish Lake Road': 'Jalan menanjak dari kota ke danau beku yang dikelilingi gunung, favorit warga lokal.',
      'Long Lake': 'Danau gelap yang mudah dijangkau di tepi kota, menghadap utara.',
      'Takhini Hot Springs': 'Tonton dari kolam air panas di malam cerah, jauh dari lampu kota.',
    },
    faq: [
      { q: 'Whitehorse atau Yellowknife?', a: 'Yellowknife tepat di bawah oval, lebih datar dan cerah, jadi peluang mentahnya lebih tinggi. Whitehorse punya pemandangan lebih indah (gunung, air panas) dan butuh Kp sedikit lebih tinggi, sekitar 2–3.' },
      { q: 'Seberapa dingin?', a: 'Malam Januari sering −20 °C hingga −30 °C. Akhir Agustus–September dan Maret lebih hangat dan tetap cukup gelap.' },
      { q: 'Perlu mobil?', a: 'Sangat membantu. Tempat terbaik 10–30 menit dari kota; kalau tidak, pesan tur berpemandu dengan kabin berpemanas.' },
    ],
  },
};
