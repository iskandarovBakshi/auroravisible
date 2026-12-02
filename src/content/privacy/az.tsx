import { TOURS_VISIBLE } from '@/lib/config';

export const META_AZ = {
  title: 'Məxfilik Siyasəti',
  description: 'Aurora Visible hansı məlumatları toplayır (çox az) və onlardan necə istifadə edir.',
};

export function PrivacyAz() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">Məxfilik siyasəti</h1>
      <p>
        <em>16 oktyabr 2026-cı il tarixindən qüvvədədir.</em> Bu sayt məlumatlarınıza mümkün
        qədər az ehtiyac duyacaq şəkildə qurulub: burada hesab yoxdur, qeydiyyat formaları yoxdur
        və saytın özü heç bir kuki yerləşdirmir.
      </p>

      <h2>Nə toplayırıq</h2>
      <p>
        <strong>Anonim istifadə statistikası.</strong> Kukisiz, məxfiliyə yönəlmiş xidmət olan
        Plausible Analytics-dən istifadə edirik. O, səhifə baxışlarını və keçid mənbələrini
        ümumiləşdirilmiş şəkildə qeydə alır — kukisiz, daimi identifikatorlar olmadan və sizi
        saytlar arasında izləmədən. Bu məlumatlardan kimliyinizi müəyyən etmək mümkün deyil.
      </p>
      <p>
        <strong>Server qeydləri.</strong> Sayt Cloudflare vasitəsilə təqdim olunur; Cloudflare,
        hər hosting xidməti kimi, səhifələri çatdırmaq və sui-istifadədən qorumaq üçün IP
        ünvanlarını və sorğu metaməlumatlarını emal edir.
      </p>

      <h2>Üçüncü tərəf kontenti</h2>
      <p>
        Bəzi istiqamət səhifələrində YouTube-un məxfiliyi gücləndirilmiş pleyeri
        (youtube-nocookie.com) vasitəsilə canlı veb-kameralar yerləşdirilib. Yerləşdirilmiş
        yayımı işə salsanız, YouTube məlumatları{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          Google-un məxfilik siyasətinə
        </a>{' '}
        uyğun emal edə bilər.
      </p>
      {TOURS_VISIBLE && (
        <p>
          Tur operatorlarına (məsələn, Viator və ya GetYourGuide) verilən keçidlər partnyor etiketi
          daşıyır ki, həmin platformalar ziyarətin bu saytdan gəldiyini bilsin. Saytı tərk
          etdikdən sonra onların öz məxfilik siyasətləri qüvvədə olur. Partnyor keçidlərinin necə
          işlədiyi barədə <a href="/az/terms">istifadə şərtlərinə</a> də baxın.
        </p>
      )}

      <h2>Nə etmirik</h2>
      <p>
        Şəxsi məlumatları satmırıq və paylaşmırıq, reklam izləyiciləri işlətmirik, kuki
        yerləşdirmirik, ziyarətçilərin profilini çıxarmırıq və yuxarıda təsvir olunandan artıq
        heç bir məlumat toplamırıq.
      </p>

      <h2>Əlaqə</h2>
      <p>
        Bu siyasətlə bağlı suallar üçün: <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>.
      </p>
      <p>
        Siyasət dəyişərsə, yeni versiya yenilənmiş qüvvəyə minmə tarixi ilə burada dərc
        olunacaq.
      </p>
    </section>
  );
}
