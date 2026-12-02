import type { FaqItem } from '@/i18n/types';

/** Pertanyaan umum seluruh situs; pertanyaan spesifik destinasi ada di file masing-masing destinasi. */
export const SITE_FAQ_ID: FaqItem[] = [
  {
    q: 'Berapa indeks Kp yang saya butuhkan untuk melihat aurora?',
    a: 'Sepenuhnya tergantung di mana Anda berdiri. Yellowknife berada hampir tepat di bawah oval aurora dan sering hanya butuh Kp 0–1; Tromsø biasanya butuh Kp 1; Reykjavík lebih ke arah Kp 2. Itulah mengapa situs ini menilai setiap destinasi terhadap ambangnya sendiri alih-alih mengutip satu angka global — malam dengan Kp "rendah" tetap bisa menjadi malam yang luar biasa di tempat yang tepat.',
  },
  {
    q: 'Apa yang sebenarnya menggagalkan sebagian besar perjalanan berburu aurora?',
    a: 'Awan — bukan aktivitas matahari yang tenang. Pertunjukan aurora sekuat apa pun di atas langit mendung tidak ada artinya. Karena itu skor di sini mengalikan tutupan awan langsung ke dalam penilaian dan menyebutnya terang-terangan ketika awan menjadi masalahnya. Kalau Anda hanya ingat satu hal: rencanakan berdasarkan prakiraan awan, kejar celahnya, dan sediakan beberapa malam.',
  },
  {
    q: 'Jam berapa waktu terbaik di malam hari?',
    a: 'Secara statistik aktivitas memuncak pada jam-jam sekitar tengah malam magnetik lokal — kira-kira pukul 21.00 sampai 02.00 di sebagian besar destinasi — tetapi substorm bisa meledak lebih awal atau lebih larut. Setiap halaman destinasi membagi malam ini menjadi blok 3 jam, jadi Anda bisa melihat jendela mana yang tampak paling kuat alih-alih berdiri di luar semalaman.',
  },
  {
    q: 'Bisakah saya melihat aurora saat bulan purnama?',
    a: 'Bisa. Bulan yang terang memudarkan detail samar dan mempersempit seberapa jauh Anda bisa melihat aurora yang lemah, tetapi tidak pernah menutupi aurora yang kuat — banyak foto ikonis dipotret di bawah cahaya bulan, yang sekaligus menerangi lanskapnya. Skor paling banyak hanya turun seperempat untuk bulan purnama di atas horizon.',
  },
  {
    q: 'Apakah kamera ponsel saya bisa menangkapnya?',
    a: 'Ponsel modern ternyata cukup andal: mode malam, eksposur 3–10 detik, lensa ditopang stabil atau dipasang di tripod kecil. Kamera mengumpulkan lebih banyak cahaya daripada mata Anda, jadi sering menampilkan hijau saat mata hanya melihat abu-abu — berguna sebagai detektor di malam-malam yang meragukan. Untuk tirai aurora yang bergerak, eksposur lebih pendek menjaga strukturnya.',
  },
  {
    q: 'Seberapa jauh ke depan aurora bisa diramalkan secara jujur?',
    a: 'Prakiraan Kp yang detail hanya andal sekitar tiga hari — waktu yang dibutuhkan angin matahari untuk tiba setelah matahari menunjukkan gelagatnya. Lebih jauh dari itu, outlook 27 hari hanya mencerminkan rotasi matahari dan merupakan kecenderungan, bukan janji; situs ini menandai malam-malam tersebut sebagai "estimasi kasar" alih-alih berpura-pura. Tidak ada seorang pun di Bumi yang bisa memprediksi substorm individual beberapa jam sebelumnya.',
  },
  {
    q: 'Apakah tahun ini waktu yang bagus untuk berangkat?',
    a: 'Ya — siklus matahari saat ini baru saja melewati puncaknya, dan fase menurun setelahnya secara historis menghasilkan sebagian badai terkuat, dengan aktivitas tinggi yang biasanya bertahan beberapa tahun setelah maksimum. Dalam satu tahun, minggu-minggu sekitar ekuinoks (Maret dan September) adalah yang paling aktif secara geomagnetik; catatan di balik peluang bulanan kami menunjukkannya dengan jelas.',
  },
  {
    q: 'Apakah saya perlu ikut tur berpemandu?',
    a: 'Untuk auroranya sendiri tidak — tempat yang gelap dan kesabaran sudah cukup. Pemandu benar-benar berjasa dalam urusan menghindari awan: di malam-malam yang meragukan mereka menyetir ke arah celah mana pun yang ditunjukkan prakiraan, kadang berjam-jam ke pedalaman, dan mereka hafal titik-titik gelap serta kondisi jalan di musim dingin. Kalau langit diramalkan cerah, hemat saja uangnya; kalau berawan sebagian, berburu dengan mobil mengalahkan berdiri diam.',
  },
  {
    q: 'Mengapa aurora berwarna hijau — dan kadang merah atau ungu?',
    a: 'Warnanya ditentukan oleh gas mana yang terhantam dan di ketinggian berapa. Oksigen di sekitar 100–300 km memancarkan hijau yang dominan; oksigen yang sama di ketinggian jauh lebih tinggi menghasilkan merah pekat saat badai kuat; nitrogen di lapisan lebih rendah menambahkan pinggiran ungu-merah muda pada pertunjukan yang aktif. Kamera melebih-lebihkan semuanya — mata Anda akan melihat warna yang lebih lembut daripada fotonya.',
  },
  {
    q: 'Bagaimana skor di situs ini dihitung?',
    a: 'Empat faktor dikalikan — kegelapan, aktivitas geomagnetik terhadap ambang lokal, tutupan awan, dan cahaya bulan — per blok 3 jam sepanjang malam, memakai data NOAA, GFZ Potsdam, dan Open-Meteo. Tanpa machine learning, tanpa bobot tersembunyi; formula lengkapnya ada di halaman metodologi, karena prakiraan yang tidak bisa Anda periksa hanyalah tebak-tebakan.',
  },
];
