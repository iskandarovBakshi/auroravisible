import { TOURS_VISIBLE } from '@/lib/config';

export const META_ID = {
  title: 'Tentang',
  description: 'Siapa di balik Aurora Visible, dan mengapa situs ini ada.',
};

export function AboutId() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">Tentang situs ini</h1>
      <p>
        Aplikasi aurora dibuat untuk penggemar cuaca antariksa: indeks Kp, kecepatan angin
        matahari, grafik magnetometer. Pelancong mengajukan pertanyaan yang lebih sederhana —{' '}
        <em>apakah saya benar-benar akan melihatnya?</em> — dan jawaban jujurnya sama bergantungnya
        pada awan, kegelapan, dan bulan seperti pada matahari. Situs ini ada untuk menjawab satu
        pertanyaan itu secara lugas, untuk tempat-tempat yang benar-benar dituju orang.
      </p>
      <p>
        Situs ini dibangun dan dikelola oleh satu orang. Skornya dihitung dari data publik NOAA,
        GFZ, dan Open-Meteo dengan formula yang didokumentasikan lengkap di{' '}
        <a href="/id/methodology">halaman metodologi</a>.
        {TOURS_VISIBLE &&
          ' Sebagian tautan tur dapat memberi komisi; tautan itu dipilih berdasarkan ulasan dan kegunaannya, dan tidak pernah menggeser skor.'}
      </p>
      <p>
        Menemukan malam ketika skor dan langit tidak sepakat? Masukan seperti itu sungguh
        memperbaiki kalibrasi — konstanta formulanya terbuka untuk umum dan terus disetel
        berdasarkan malam-malam nyata.
      </p>
    </section>
  );
}
