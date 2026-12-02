import { TOURS_VISIBLE } from '@/lib/config';

export const META_TR = {
  title: 'Hakkında',
  description: 'Aurora Visible’ın arkasında kim var ve bu site neden var.',
};

export function AboutTr() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">Bu site hakkında</h1>
      <p>
        Aurora uygulamaları uzay havası meraklıları için yapılır: Kp indeksleri, güneş rüzgârı
        hızları, manyetometre grafikleri. Gezginlerin sorusu daha basittir —{' '}
        <em>gerçekten görecek miyim?</em> — ve dürüst yanıt, Güneş kadar bulutlara, karanlığa ve
        Ay&apos;a da bağlıdır. Bu site, işte o tek soruyu açıkça yanıtlamak için var — insanların
        gerçekten uçtuğu yerler için.
      </p>
      <p>
        Bu siteyi tek bir kişi yapıyor ve yürütüyor. Puanlar, NOAA, GFZ ve Open-Meteo&apos;nun
        açık verilerinden, <a href="/tr/methodology">yöntem sayfasında</a> eksiksiz belgelenen bir
        formülle hesaplanır.
        {TOURS_VISIBLE &&
          ' Bazı tur bağlantıları komisyon kazandırabilir; değerlendirmelere ve faydaya göre seçilirler ve hiçbir puanı asla oynatmazlar.'}
      </p>
      <p>
        Puanla göğün anlaşamadığı bir geceye mi denk geldin? Bu geri bildirim kalibrasyonu
        gerçekten iyileştirir — formülün sabitleri açıktır ve gerçek gecelere göre ince ayarlanır.
      </p>
    </section>
  );
}
