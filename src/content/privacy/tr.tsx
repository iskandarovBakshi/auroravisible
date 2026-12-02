import { TOURS_VISIBLE } from '@/lib/config';

export const META_TR = {
  title: 'Gizlilik Politikası',
  description: 'Aurora Visible hangi verileri topluyor (çok az) ve bunları nasıl kullanıyor.',
};

export function PrivacyTr() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">Gizlilik politikası</h1>
      <p>
        <em>16 Ekim 2026 tarihinden itibaren geçerlidir.</em> Bu site, verilerinize olabildiğince
        az ihtiyaç duyacak şekilde tasarlandı: hesap yok, kayıt formu yok ve sitenin kendisi
        hiçbir çerez bırakmıyor.
      </p>

      <h2>Ne topluyoruz</h2>
      <p>
        <strong>Anonim kullanım istatistikleri.</strong> Çerezsiz ve gizlilik odaklı bir hizmet
        olan Plausible Analytics kullanıyoruz. Bu hizmet, sayfa görüntülemelerini ve yönlendiren
        siteleri toplu olarak kaydeder; çerez kullanmaz, kalıcı tanımlayıcı tutmaz ve sizi siteler
        arasında takip etmez. Bu verilerden kimliğinizi belirlememiz mümkün değildir.
      </p>
      <p>
        <strong>Sunucu günlükleri.</strong> Site Cloudflare üzerinden sunulur; Cloudflare, her
        barındırma sağlayıcısının yaptığı gibi, sayfaları iletmek ve kötüye kullanıma karşı
        korumak için IP adreslerini ve istek üstverilerini işler.
      </p>

      <h2>Üçüncü taraf içerik</h2>
      <p>
        Bazı destinasyon sayfalarında, YouTube’un gizliliği artırılmış oynatıcısı
        (youtube-nocookie.com) üzerinden canlı kameralar gömülüdür. Gömülü bir yayını
        oynatırsanız YouTube, verileri{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          Google’ın gizlilik politikası
        </a>{' '}
        kapsamında işleyebilir.
      </p>
      {TOURS_VISIBLE && (
        <p>
          Tur operatörlerine (Viator veya GetYourGuide gibi) verilen bağlantılar, ziyaretin bu
          siteden geldiğini bilmeleri için bir ortaklık etiketi taşır. Siteden ayrıldıktan sonra
          onların kendi gizlilik politikaları geçerli olur. Satış ortaklığı bağlantılarının nasıl
          çalıştığı için <a href="/tr/terms">kullanım koşullarına</a> da bakabilirsiniz.
        </p>
      )}

      <h2>Ne yapmıyoruz</h2>
      <p>
        Kişisel verileri satmıyor veya paylaşmıyoruz, reklam takipçileri çalıştırmıyoruz, çerez
        bırakmıyoruz, ziyaretçi profili çıkarmıyoruz ve yukarıda anlatılanın ötesinde hiçbir bilgi
        toplamıyoruz.
      </p>

      <h2>İletişim</h2>
      <p>
        Bu politikayla ilgili sorularınız için: <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>.
      </p>
      <p>
        Politika değişirse, yeni sürüm güncellenmiş yürürlük tarihiyle birlikte burada
        yayımlanır.
      </p>
    </section>
  );
}
