import type { ScoreGuideCopy } from '../guideBands';

export const id: ScoreGuideCopy = {
  heading: 'Apa yang harus dilakukan dengan skornya',
  intro: 'Angkanya menunjukkan seberapa besar peluangnya. Ini yang sebaiknya Anda lakukan.',
  bands: {
    go: {
      range: '8–10',
      title: 'Berangkat sekarang',
      body: 'Keluarlah dalam satu jam ini. Jauhi lampu kota, beri mata Anda 15 menit untuk menyesuaikan diri, lalu lihat ke utara. Pakai mode malam di ponsel, eksposur sekitar 3 detik.',
    },
    'head-out': {
      range: '6–8',
      title: 'Bersiap berangkat',
      body: 'Peluangnya bagus. Tiba di tempat gelap sebelum waktu terbaik dimulai, dan berpakaianlah untuk menunggu lama.',
    },
    ready: {
      range: '4–6',
      title: 'Tetap siaga',
      body: 'Mungkin saja. Taruh sepatu bot di dekat pintu dan cek lagi satu jam lagi. Aktivitasnya datang bergelombang.',
    },
    glance: {
      range: '2–4',
      title: 'Lirik ke luar',
      body: 'Peluangnya tipis. Layak dilirik dari jendela saat waktu terbaik, tapi tidak sepadan dengan perjalanan jauh.',
    },
    rest: {
      range: '0–2',
      title: 'Istirahat dulu',
      body: 'Bukan malam ini. Cek tujuh malam ke depan untuk malam yang lebih baik.',
    },
  },
  reasonsHeading: 'Saat ada yang menghambat malam ini',
  reasons: {
    sky: {
      title: 'Awan',
      body: 'Kejar celah di antara awan. Buka peta awan dan berkendaralah ke area yang paling cerah. Lima puluh kilometer bisa mengubah malam Anda.',
    },
    darkness: {
      title: 'Kurang gelap',
      body: 'Terlalu dekat dengan musim terang, atau waktu gelapnya pendek. Tidak ada yang bisa diubah malam ini. Incar bagian musim yang lebih gelap.',
    },
    geomagnetic: {
      title: 'Matahari tenang',
      body: 'Tunggu saja. Aktivitas bisa meningkat dalam hitungan jam, dan peluang terbaik biasanya datang sekitar tengah malam waktu setempat.',
    },
    moon: {
      title: 'Bulan terang',
      body: 'Aurora yang kuat tetap terlihat. Berdirilah membelakangi bulan, dan biarkan cahayanya menerangi lanskap di foto Anda.',
    },
  },
  tonightChip: 'Malam ini',
};
