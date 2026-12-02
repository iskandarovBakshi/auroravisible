export const META_TR = {
  title: 'Puanlar Nasıl Hesaplanır',
  description:
    'Bu sitedeki her aurora görünürlük puanının arkasındaki tam formül: karanlık, jeomanyetik aktivite, bulutluluk ve ay ışığı — veri kaynakları ve dürüst sınırlarla.',
};

export function MethodologyTr() {
  return (
    <>
      <section aria-labelledby="method-heading">
        <h1 id="method-heading">Puanlar nasıl hesaplanır</h1>
        <p>
          Bu sitedeki her puan tek bir şeffaf formülden çıkar — makine öğrenmesi yok, gizli
          ağırlık yok, kendi başına yeniden hesaplayamayacağın hiçbir şey yok. Aurorayı
          görebilmen için dört koşulun birden iş birliği yapması gerekir; puan bu yüzden her biri
          0 ile 1 arasına ölçeklenen dört çarpanı çarpar:
        </p>
        <h2>Karanlık gök</h2>
        <p>
          Güneş ufkun 10° ya da daha fazla altındayken tam değer; ufkun 4° altından daha
          yukarıdaysa sıfır. Gece yarısı güneşi aylarında bu çarpan bütün gece sıfırdır — koca yaz
          aylarının, Güneş ne yaparsa yapsın %0 almasının nedeni bu.
        </p>
        <h2>Güneş aktivitesi</h2>
        <p>
          NOAA&apos;nın tahmini Kp indeksi, her destinasyonun eşiğiyle karşılaştırılır — yani
          auroral ovalin o enleme tipik olarak ulaştığı Kp değeriyle (Yellowknife yaklaşık 0,5
          ister, Reykjavík yaklaşık 2). Rampa yumuşaktır: eşiğin biraz altı, kuzey ufkunda
          alçakta ışıklar anlamına yine de gelebilir.
        </p>
        <h2>Açık gök</h2>
        <p>
          Saatlik bulut tahminleri; alçak bulut görüşü tamamen kapatır, orta seviye bulut %70,
          ince sirrus %30 sayılır. Bu çarpan, aurora gecelerini her şeyden daha çok bitirir.
        </p>
        <h2>Ay ışığı</h2>
        <p>
          Ufkun üzerindeki dolunay puanı en fazla dörtte bir kısar. Bir geceyi asla sıfırlamaz —
          güçlü gösteriler ay ışığının içinden geçip parlar.
        </p>
        <h2>Gece puanı</h2>
        <p>
          Gecenin her 3 saatlik bloğu kendi puanını alır; gecenin manşet rakamı en iyi bloğudur,
          çünkü tek bir iyi pencere yeter. En zayıf çarpan, düz dille yazılmış gerekçeye dönüşür —
          &quot;sorun bulutlarda&quot; demek, gizemli bir sayıdan iyidir.
        </p>
      </section>
      <section aria-labelledby="monthly-heading">
        <h2 id="monthly-heading">Aylık oranlar</h2>
        <p>
          En-iyi-zaman sayfaları, birbirinden bağımsız, destinasyona özgü iki olasılığı çarpar:
          her takvim ayında jeomanyetik aktivitenin yerel eşiğin üzerine çıktığı günlerin payı
          (GFZ Potsdam&apos;ın Kp kayıtlarından, 1996–2025 — yaklaşık 2,7 güneş döngüsü; böylece
          tek bir döngü evresi hiçbir ayı çarpıtmaz) ve %40&apos;ın altında bulutlulukla en az bir
          karanlık saat sunan gecelerin payı (saatlik reanaliz, 2015–2024). Astronomik karanlığı
          olmayan aylar tanım gereği sıfırdır.
        </p>
      </section>
      <section aria-labelledby="limits-heading">
        <h2 id="limits-heading">Dürüst sınırlar</h2>
        <p>
          Kp tahminleri yalnızca yaklaşık üç gün ilerisi için ayrıntılıdır; dördüncüden yedinciye
          kadarki geceler NOAA&apos;nın kaba 27 günlük görünümüne yaslanır ve buna göre
          etiketlenir. Alt fırtınaları — göğü gerçekten boyayan patlamaları — saatler öncesinden
          kimse öngöremez. Yüksek puanı &quot;dışarı çık ve gözle&quot; say, garanti değil;
          düşük puanı &quot;rahat uyu&quot; say, yasak değil.
        </p>
        <h2>Veri kaynakları</h2>
        <p>
          Kp tahmini ve 27 günlük görünüm:{' '}
          <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">
            NOAA Space Weather Prediction Center
          </a>
          . Geçmiş Kp:{' '}
          <a href="https://kp.gfz.de/" target="_blank" rel="noopener">
            GFZ Alman Yer Bilimleri Araştırma Merkezi
          </a>
          . Bulut ve hava durumu, güncel ve geçmiş:{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener">
            Open-Meteo
          </a>
          . Güneş ve Ay konumları astronomik olarak hesaplanır.
        </p>
      </section>
    </>
  );
}
