import { TOURS_VISIBLE } from '@/lib/config';

export const META_TR = {
  title: 'Kullanım Koşulları',
  description: 'Aurora Visible’ı kullanırken geçerli olan koşullar.',
};

export function TermsTr() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">Kullanım koşulları</h1>
      <p>
        <em>12 Ekim 2026 tarihinden itibaren geçerlidir.</em> auroravisible.com’u kullanarak bu
        koşulları kabul etmiş olursunuz. Koşullar kısa, çünkü site basit: seyahat destinasyonları
        için kutup ışıkları görünürlük tahminleri gösterir.
      </p>

      <h2>Tahminler birer kestirimdir, söz değil</h2>
      <p>
        Bu sitedeki her puan, karar ve grafik; halka açık uzay havası ve hava durumu verilerinden
        hesaplanan olasılıksal bir kestirimdir. Kutup ışıkları doğası gereği öngörülemez: yüksek
        bir puan onları göreceğinizi garanti etmez, düşük bir puan da görmeyeceğinizi. Puanların
        nasıl hesaplandığı <a href="/tr/methodology">metodoloji sayfasında</a> açıkça
        belgelenmiştir.
      </p>
      <p>
        Tahminleri profesyonel tavsiye olarak görmeyin. Bunlara dayanarak aldığınız kararlar —
        gezi veya tur rezervasyonu ya da riski size ait seyahatler — yalnızca size aittir;
        bunlardan doğan masraf, kayıp veya hayal kırıklığı için hiçbir sorumluluk kabul
        etmiyoruz. Site ve içeriği &quot;olduğu gibi&quot;, hiçbir garanti verilmeksizin sunulur
        ve her an hatalı, gecikmeli veya erişilemez olabilir.
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>Satış ortaklığı bağlantıları</h2>
          <p>
            Tur operatörlerine verilen bazı bağlantılar, size ek bir maliyet getirmeden bu siteye
            komisyon kazandırabilir. Turlar yorumlara ve işe yararlığa göre seçilir; komisyonlar
            hiçbir zaman bir puanı veya kararı etkilemez. Rezervasyonlar tamamen operatörün
            platformunda, onların kendi koşullarına göre yapılır.
          </p>
        </>
      )}

      <h2>Veri kaynakları</h2>
      <p>
        Uzay havası verileri NOAA SWPC ve GFZ Potsdam’dan, hava durumu verileri Open-Meteo’dan
        gelir. Bu site bunların hiçbiriyle bağlantılı değildir ve onlar tarafından
        onaylanmamıştır; verileri kendi koşullarına tabi kalır.
      </p>

      <h2>İçerik</h2>
      <p>
        Sitenin metinleri, tasarımı ve puan sunumu site işletmecisine aittir. Herhangi bir
        sayfaya bağlantı verebilir ve kaynak göstererek makul alıntılar yapabilirsiniz; lütfen
        sayfaları bütünüyle yeniden yayımlamayın ve siteyi aksatacak bir hızda kazımayın.
      </p>

      <h2>Değişiklikler ve iletişim</h2>
      <p>
        Bu koşullar güncellenebilir; güncel sürüm her zaman bu adrestedir. Sorularınız için:{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>. Ayrıca{' '}
        <a href="/tr/privacy">gizlilik politikasına</a> bakın.
      </p>
    </section>
  );
}
