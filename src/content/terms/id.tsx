import { TOURS_VISIBLE } from '@/lib/config';

export const META_ID = {
  title: 'Ketentuan Penggunaan',
  description: 'Ketentuan yang berlaku saat Anda menggunakan Aurora Visible.',
};

export function TermsId() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">Ketentuan penggunaan</h1>
      <p>
        <em>Berlaku sejak 12 Oktober 2026.</em> Dengan menggunakan auroravisible.com, Anda
        menyetujui ketentuan ini. Ketentuannya singkat, karena situsnya sederhana: situs ini
        menampilkan perkiraan visibilitas aurora untuk berbagai destinasi perjalanan.
      </p>

      <h2>Prakiraan adalah perkiraan, bukan janji</h2>
      <p>
        Setiap skor, kesimpulan, dan grafik di situs ini adalah perkiraan probabilistik yang
        dihitung dari data cuaca antariksa dan cuaca publik. Aurora pada dasarnya tidak dapat
        diprediksi: skor tinggi tidak menjamin Anda akan melihatnya, dan skor rendah tidak
        menjamin Anda tidak akan melihatnya. Cara skor dihitung didokumentasikan secara terbuka
        di <a href="/id/methodology">halaman metodologi</a>.
      </p>
      <p>
        Jangan memperlakukan prakiraan ini sebagai nasihat profesional. Keputusan yang Anda
        ambil berdasarkan prakiraan tersebut — memesan perjalanan, tur, atau bepergian atas
        risiko Anda sendiri — sepenuhnya menjadi tanggung jawab Anda, dan kami tidak menerima
        tanggung jawab atas biaya, kerugian, atau kekecewaan yang timbul darinya. Situs beserta
        kontennya disediakan &quot;sebagaimana adanya&quot;, tanpa jaminan apa pun, dan dapat
        tidak akurat, terlambat, atau tidak tersedia kapan saja.
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>Tautan afiliasi</h2>
          <p>
            Beberapa tautan ke operator tur dapat memberikan komisi kepada situs ini tanpa biaya
            tambahan bagi Anda. Tur dipilih berdasarkan ulasan dan kegunaannya, dan komisi tidak
            pernah memengaruhi skor atau kesimpulan. Pemesanan sepenuhnya berlangsung di platform
            operator berdasarkan ketentuan mereka sendiri.
          </p>
        </>
      )}

      <h2>Sumber data</h2>
      <p>
        Data cuaca antariksa berasal dari NOAA SWPC dan GFZ Potsdam; data cuaca dari Open-Meteo.
        Situs ini tidak berafiliasi dengan maupun didukung oleh pihak-pihak tersebut, dan data
        mereka tetap tunduk pada ketentuan masing-masing.
      </p>

      <h2>Konten</h2>
      <p>
        Teks, desain, dan penyajian skor situs ini adalah milik pengelola situs. Anda boleh
        menautkan ke halaman mana pun dan mengutip bagian sewajarnya dengan mencantumkan
        sumber; mohon jangan menerbitkan ulang halaman secara utuh atau melakukan scraping situs
        dengan laju yang mengganggu.
      </p>

      <h2>Perubahan dan kontak</h2>
      <p>
        Ketentuan ini dapat diperbarui; versi terkini selalu berada di alamat ini. Pertanyaan:{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>. Lihat juga{' '}
        <a href="/id/privacy">kebijakan privasi</a>.
      </p>
    </section>
  );
}
