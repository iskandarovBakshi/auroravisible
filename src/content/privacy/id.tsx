import { TOURS_VISIBLE } from '@/lib/config';

export const META_ID = {
  title: 'Kebijakan Privasi',
  description: 'Data apa yang dikumpulkan Aurora Visible (sangat sedikit), dan bagaimana penggunaannya.',
};

export function PrivacyId() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">Kebijakan privasi</h1>
      <p>
        <em>Berlaku sejak 16 Oktober 2026.</em> Situs ini dibangun agar membutuhkan data Anda
        sesedikit mungkin: tidak ada akun, tidak ada formulir pendaftaran, dan situs ini sendiri
        tidak memasang cookie apa pun.
      </p>

      <h2>Apa yang kami kumpulkan</h2>
      <p>
        <strong>Statistik penggunaan anonim.</strong> Kami menggunakan Plausible Analytics,
        layanan tanpa cookie yang mengutamakan privasi. Layanan ini mencatat jumlah tayangan
        halaman dan sumber rujukan secara agregat — tanpa cookie, tanpa pengenal permanen, dan
        tanpa melacak Anda lintas situs. Kami tidak dapat mengenali identitas Anda darinya.
      </p>
      <p>
        <strong>Log server.</strong> Situs ini dilayani oleh Cloudflare, yang memproses alamat
        IP dan metadata permintaan untuk menyajikan halaman dan melindungi dari penyalahgunaan,
        sebagaimana dilakukan setiap penyedia hosting.
      </p>

      <h2>Konten pihak ketiga</h2>
      <p>
        Beberapa halaman destinasi menyematkan webcam langsung melalui pemutar YouTube dengan
        mode privasi yang ditingkatkan (youtube-nocookie.com). Jika Anda memutar siaran yang
        disematkan, YouTube dapat memproses data berdasarkan{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          kebijakan privasi Google
        </a>
        .
      </p>
      {TOURS_VISIBLE && (
        <p>
          Tautan ke operator tur (seperti Viator atau GetYourGuide) membawa tag mitra agar
          platform tersebut mengetahui bahwa kunjungan berasal dari situs ini. Begitu Anda
          meninggalkan situs, kebijakan privasi mereka sendiri yang berlaku. Lihat juga{' '}
          <a href="/id/terms">ketentuan penggunaan</a> untuk cara kerja tautan afiliasi.
        </p>
      )}

      <h2>Apa yang tidak kami lakukan</h2>
      <p>
        Kami tidak menjual atau membagikan data pribadi, tidak menjalankan pelacak iklan, tidak
        memasang cookie, tidak membuat profil pengunjung, dan tidak mengumpulkan informasi apa
        pun di luar yang dijelaskan di atas.
      </p>

      <h2>Kontak</h2>
      <p>
        Pertanyaan tentang kebijakan ini:{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>.
      </p>
      <p>
        Jika kebijakan ini berubah, versi baru akan dipublikasikan di halaman ini dengan tanggal
        berlaku yang diperbarui.
      </p>
    </section>
  );
}
