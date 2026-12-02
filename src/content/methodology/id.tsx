export const META_ID = {
  title: 'Cara Kerja Skor',
  description:
    'Formula lengkap di balik setiap skor visibilitas aurora di situs ini: kegelapan, aktivitas geomagnetik, tutupan awan, dan cahaya bulan — dengan sumber data dan batasan yang jujur.',
};

export function MethodologyId() {
  return (
    <>
      <section aria-labelledby="method-heading">
        <h1 id="method-heading">Cara kerja skor</h1>
        <p>
          Setiap skor di situs ini berasal dari satu formula yang transparan — tanpa machine
          learning, tanpa bobot tersembunyi, tidak ada yang tidak bisa Anda hitung ulang sendiri.
          Empat kondisi harus bekerja sama agar Anda bisa melihat aurora, jadi skornya mengalikan
          empat faktor, masing-masing berskala 0 sampai 1:
        </p>
        <h2>Langit gelap</h2>
        <p>
          Nilai penuh ketika matahari berada 10° atau lebih di bawah horizon, nol ketika posisinya
          lebih tinggi dari 4° di bawahnya. Selama bulan-bulan matahari tengah malam faktor ini nol
          sepanjang malam — itulah mengapa bulan-bulan musim panas utuh mendapat skor 0%, apa pun
          yang dilakukan matahari.
        </p>
        <h2>Aktivitas matahari</h2>
        <p>
          Prakiraan indeks Kp dari NOAA dibandingkan dengan ambang setiap destinasi — nilai Kp saat
          oval aurora biasanya menjangkau lintang tersebut (Yellowknife butuh sekitar 0,5,
          Reykjavík sekitar 2). Kurvanya landai: sedikit di bawah ambang masih bisa berarti cahaya
          rendah di horizon utara.
        </p>
        <h2>Langit cerah</h2>
        <p>
          Prakiraan awan per jam, dengan awan rendah memblokir sepenuhnya, awan menengah 70%, dan
          sirus tipis 30%. Faktor inilah yang menggagalkan lebih banyak malam aurora daripada
          apa pun.
        </p>
        <h2>Cahaya bulan</h2>
        <p>
          Bulan purnama di atas horizon meredupkan skor hingga maksimal seperempat. Ia tidak pernah
          menolkan sebuah malam — pertunjukan yang kuat menembus cahaya bulan begitu saja.
        </p>
        <h2>Skor malam</h2>
        <p>
          Setiap blok 3 jam sepanjang malam mendapat skornya sendiri; angka utama malam itu adalah
          blok terbaiknya, karena satu jendela yang bagus sudah cukup. Faktor terlemah menjadi
          alasan dalam bahasa sehari-hari — &quot;awan adalah masalahnya&quot; mengalahkan angka
          yang misterius.
        </p>
      </section>
      <section aria-labelledby="monthly-heading">
        <h2 id="monthly-heading">Peluang bulanan</h2>
        <p>
          Halaman waktu-terbaik mengalikan dua probabilitas independen yang spesifik per destinasi:
          persentase hari setiap bulan kalender dengan aktivitas geomagnetik di atas ambang lokal
          (dari arsip Kp GFZ Potsdam, 1996–2025 — sekitar 2,7 siklus matahari, sehingga tidak ada
          satu fase siklus pun yang mendistorsi sebuah bulan), dan persentase malam yang menawarkan
          setidaknya satu jam gelap dengan awan di bawah 40% (reanalisis per jam, 2015–2024).
          Bulan tanpa kegelapan astronomis bernilai nol menurut definisinya.
        </p>
      </section>
      <section aria-labelledby="limits-heading">
        <h2 id="limits-heading">Batasan yang jujur</h2>
        <p>
          Prakiraan Kp hanya terperinci sekitar tiga hari ke depan; malam keempat sampai ketujuh
          bersandar pada outlook 27 hari NOAA yang kasar dan ditandai sebagaimana mestinya.
          Substorm — letupan yang benar-benar melukis langit — tidak bisa diprediksi beberapa jam
          sebelumnya oleh siapa pun. Anggap skor tinggi sebagai &quot;keluarlah dan amati&quot;,
          bukan jaminan, dan skor rendah sebagai &quot;tidurlah yang nyenyak&quot;, bukan larangan.
        </p>
        <h2>Sumber data</h2>
        <p>
          Prakiraan Kp dan outlook 27 hari:{' '}
          <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">
            NOAA Space Weather Prediction Center
          </a>
          . Kp historis:{' '}
          <a href="https://kp.gfz.de/" target="_blank" rel="noopener">
            GFZ German Research Centre for Geosciences
          </a>
          . Awan dan cuaca, terkini maupun historis:{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener">
            Open-Meteo
          </a>
          . Posisi matahari dan bulan dihitung secara astronomis.
        </p>
      </section>
    </>
  );
}
