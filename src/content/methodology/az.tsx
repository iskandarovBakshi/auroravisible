export const META_AZ = {
  title: 'Göstəricilər necə hesablanır',
  description:
    'Bu saytdakı hər avrora görünürlük göstəricisinin arxasındakı tam düstur: qaranlıq, geomaqnit aktivlik, buludluluq və ay işığı — məlumat mənbələri və dürüst sərhədlərlə.',
};

export function MethodologyAz() {
  return (
    <>
      <section aria-labelledby="method-heading">
        <h1 id="method-heading">Göstəricilər necə hesablanır</h1>
        <p>
          Bu saytdakı hər göstərici bir şəffaf düsturdan gəlir — maşın öyrənməsi yox, gizli
          çəkilər yox, özünüzün yenidən hesablaya bilməyəcəyiniz heç nə yox. Avroranı görməyiniz
          üçün dörd şərt birlikdə işləməlidir; ona görə göstərici hər biri 0-dan 1-ə qədər
          miqyaslanmış dörd amili bir-birinə vurur:
        </p>
        <h2>Qaranlıq səma</h2>
        <p>
          Günəş üfüqün 10° və ya daha çox altında olanda tam dəyər; 4°-dən az altında olanda
          sıfır. Gecəyarısı günəşi aylarında bu amil bütün gecə sıfırdır — buna görə bütöv yay
          ayları, Günəş nə edirsə etsin, 0% alır.
        </p>
        <h2>Günəş aktivliyi</h2>
        <p>
          NOAA-nın proqnoz Kp indeksi hər istiqamətin həddi ilə müqayisə olunur — avrora ovalının
          həmin enliyə adətən çatdığı Kp ilə (Yellowknife-a təxminən 0,5, Reykyavikə təxminən 2
          lazımdır). Keçid yumşaqdır: həddən bir az aşağı dəyər yenə də şimal üfüqündə alçaqdan
          görünən işıqlar demək ola bilər.
        </p>
        <h2>Açıq səma</h2>
        <p>
          Saatlıq bulud proqnozları: alçaq bulud görüntünü tam bağlayır, orta qat 70%, nazik
          lələkvari buludlar 30% hesablanır. Bu amil avrora gecələrini hər şeydən çox məhv edir.
        </p>
        <h2>Ay işığı</h2>
        <p>
          Üfüqün üstündəki bədirlənmiş ay göstəricini ən çoxu dörddə bir azaldır. Gecəni heç vaxt
          sıfırlamır — güclü şoular ay işığının içindən keçib parlayır.
        </p>
        <h2>Gecə göstəricisi</h2>
        <p>
          Gecənin hər 3 saatlıq bloku öz göstəricisini alır; gecənin əsas rəqəmi ən yaxşı
          blokdur, çünki sizə bir yaxşı pəncərə bəs edir. Ən zəif amil sadə dildə yazılmış səbəbə
          çevrilir — &quot;problem buludlardadır&quot; istənilən sirli rəqəmdən yaxşıdır.
        </p>
      </section>
      <section aria-labelledby="monthly-heading">
        <h2 id="monthly-heading">Aylıq şanslar</h2>
        <p>
          Ən yaxşı vaxt səhifələri iki müstəqil, istiqamətə özgü ehtimalı bir-birinə vurur: hər
          təqvim ayında geomaqnit aktivliyin yerli həddi aşdığı günlərin payını (GFZ Potsdam-ın
          Kp qeydlərindən, 1996–2025 — təxminən 2,7 günəş dövrü, yəni heç bir dövr fazası ayı əyə
          bilmir) və ən azı bir qaranlıq saatı 40%-dən az buludla verən gecələrin payını (saatlıq
          reanaliz, 2015–2024). Astronomik qaranlığı olmayan aylar tərifinə görə sıfırdır.
        </p>
      </section>
      <section aria-labelledby="limits-heading">
        <h2 id="limits-heading">Dürüst sərhədlər</h2>
        <p>
          Kp proqnozları yalnız təxminən üç gün irəliyə dəqiqdir; dördüncüdən yeddinciyə qədər
          gecələr NOAA-nın kobud 27 günlük baxışına söykənir və müvafiq şəkildə işarələnir.
          Alt-tufanları — səmanı həqiqətən boyayan püskürmələri — saatlar öncədən heç kim
          proqnozlaşdıra bilmir. Yüksək göstəricini zəmanət yox, &quot;çöldə olun və baxın&quot;
          kimi, aşağı göstəricini isə qadağa yox, &quot;rahat yatın&quot; kimi qəbul edin.
        </p>
        <h2>Məlumat mənbələri</h2>
        <p>
          Kp proqnozu və 27 günlük baxış: <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">NOAA Space Weather
          Prediction Center</a>. Tarixi Kp: <a href="https://kp.gfz.de/" target="_blank" rel="noopener">GFZ German Research
          Centre for Geosciences</a>. Bulud və hava məlumatı, cari və tarixi:{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>. Günəşin və Ayın mövqeləri
          astronomik üsulla hesablanır.
        </p>
      </section>
    </>
  );
}
