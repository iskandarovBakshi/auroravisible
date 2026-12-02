import { TOURS_VISIBLE } from '@/lib/config';

export const META_AZ = {
  title: 'Haqqımızda',
  description: '"Avrora görünür?" saytının arxasında kim dayanır və sayt niyə mövcuddur.',
};

export function AboutAz() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">Bu sayt haqqında</h1>
      <p>
        Avrora tətbiqləri kosmik hava həvəskarları üçün qurulub: Kp indeksləri, günəş küləyinin
        sürətləri, maqnitometr qrafikləri. Səyahətçilər isə daha sadə sual verir —{' '}
        <em>mən onu həqiqətən görəcəyəm?</em> — və dürüst cavab Günəşdən olduğu qədər buludlardan,
        qaranlıqdan və Aydan da asılıdır. Bu sayt məhz həmin bir suala aydın cavab vermək üçün
        var — insanların həqiqətən uçub getdiyi yerlər üçün.
      </p>
      <p>
        Saytı bir nəfər qurub və idarə edir. Göstəricilər NOAA, GFZ və Open-Meteo-nun açıq
        məlumatlarından, <a href="/az/methodology">metodologiya səhifəsində</a> tam
        sənədləşdirilmiş düsturla hesablanır.
        {TOURS_VISIBLE &&
          ' Bəzi tur keçidləri komissiya qazandıra bilər; onlar rəylərə və faydaya görə seçilir və heç vaxt göstəricini tərpətmir.'}
      </p>
      <p>
        Göstərici ilə səmanın uyğun gəlmədiyi bir gecə yaşamısınız? Məhz bu geri bildiriş
        kalibrləməni həqiqətən yaxşılaşdırır — düsturun sabitləri açıqdır və real gecələrə görə
        tənzimlənir.
      </p>
    </section>
  );
}
