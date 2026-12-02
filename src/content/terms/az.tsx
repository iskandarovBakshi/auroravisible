import { TOURS_VISIBLE } from '@/lib/config';

export const META_AZ = {
  title: 'İstifadə Şərtləri',
  description: 'Aurora Visible-dan istifadə edərkən qüvvədə olan şərtlər.',
};

export function TermsAz() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">İstifadə şərtləri</h1>
      <p>
        <em>12 oktyabr 2026-cı il tarixindən qüvvədədir.</em> auroravisible.com-dan istifadə
        etməklə bu şərtləri qəbul etmiş olursunuz. Şərtlər qısadır, çünki sayt sadədir: o,
        səyahət istiqamətləri üçün şimal parıltısının görünmə ehtimalını qiymətləndirir.
      </p>

      <h2>Proqnozlar vəd deyil, təxmindir</h2>
      <p>
        Bu saytdakı hər bal, qənaət və qrafik açıq kosmik hava və hava proqnozu məlumatlarından
        hesablanan ehtimal əsaslı təxmindir. Şimal parıltısı təbiəti etibarilə gözlənilməzdir:
        yüksək bal onu görəcəyinizə, aşağı bal isə görməyəcəyinizə zəmanət vermir. Balların necə
        hesablandığı <a href="/az/methodology">metodologiya səhifəsində</a> açıq şəkildə
        sənədləşdirilib.
      </p>
      <p>
        Proqnozları peşəkar məsləhət kimi qəbul etməyin. Onlara əsaslanaraq verdiyiniz qərarlar —
        səfər və ya tur sifarişi, yaxud riski öz üzərinizə götürərək etdiyiniz səyahətlər —
        yalnız sizə aiddir; bunlardan yaranan xərclər, itkilər və ya məyusluq üçün heç bir
        məsuliyyət daşımırıq. Sayt və onun kontenti heç bir zəmanət verilmədən &quot;olduğu
        kimi&quot; təqdim olunur və istənilən vaxt qeyri-dəqiq, gecikmiş və ya əlçatmaz ola
        bilər.
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>Partnyor keçidləri</h2>
          <p>
            Tur operatorlarına verilən bəzi keçidlər sizə əlavə xərc yaratmadan bu sayta komissiya
            qazandıra bilər. Turlar rəylərə və faydalılığa görə seçilir; komissiyalar heç vaxt bala
            və ya qənaətə təsir etmir. Sifarişlər tamamilə operatorun platformasında, onların öz
            şərtləri əsasında aparılır.
          </p>
        </>
      )}

      <h2>Məlumat mənbələri</h2>
      <p>
        Kosmik hava məlumatları NOAA SWPC və GFZ Potsdam-dan, hava proqnozu məlumatları isə
        Open-Meteo-dan gəlir. Bu sayt onların heç biri ilə bağlı deyil və onlar tərəfindən
        təsdiqlənməyib; məlumatları isə onların öz şərtlərinə tabe qalır.
      </p>

      <h2>Kontent</h2>
      <p>
        Saytın mətnləri, dizaynı və balların təqdimatı sayt operatoruna məxsusdur. İstənilən
        səhifəyə keçid verə və mənbə göstərməklə məqbul həcmdə sitat gətirə bilərsiniz; xahiş
        edirik, səhifələri bütövlükdə yenidən dərc etməyin və saytın işinə mane olacaq sürətlə
        onu skan etməyin.
      </p>

      <h2>Dəyişikliklər və əlaqə</h2>
      <p>
        Bu şərtlər yenilənə bilər; cari versiya həmişə bu ünvandadır. Suallar üçün:{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>. Həmçinin{' '}
        <a href="/az/privacy">məxfilik siyasətinə</a> baxın.
      </p>
    </section>
  );
}
