import type { DestinationL10n } from './index';

/** Azerbaijani destination prose. Viewspot names and travel times stay as-is. */
export const az: Record<string, DestinationL10n> = {
  tromso: {
    tagline: 'Arktikanın avrora paytaxtı',
    intro:
      'Tromsø avrora ovalının düz altında, Şimal qütb dairəsindən 350 km şimalda yerləşir. Hətta geomaqnit baxımdan sakit gecələrdə belə işıqlar burada tez-tez düz başınızın üstündə görünür — əsl sual demək olar ki, həmişə Günəşdə yox, buludlardadır.',
    viewspotDescriptions: {
      Telegrafbukta: 'Tromsøya adasında cənuba baxan, işıq çirklənməsi az olan sahil parkı — mərkəzdən 10 dəqiqə.',
      'Fjellheisen (Cable Car) upper station': 'Şəhər işıqlarının üstündə, 421 m hündürlükdə müşahidə nöqtəsi; fiordlara panoram açılır.',
      'Kvaløya (Whale Island)': 'Şəhər parıltısından uzaq qaranlıq fiord mənzərələri; yerli fotoqrafların sevimlisi.',
      Sommarøy: 'Ağ qumlu çimərliklər və açıq dəniz üfüqü — asan çatıla bilən ən qaranlıq yerlərdən biri.',
    },
    faq: [
      { q: 'Tromsø-da avrora görmək üçün güclü günəş tufanı lazımdır?', a: 'Xeyr. Tromsø avrora ovalının altındadır, ona görə Kp 1–2 gecələri belə müntəzəm olaraq zenit şouları verir. Məhdudlaşdıran amil günəş aktivliyindən qat-qat daha çox buludlardır.' },
      { q: 'Tromsø-da avrora mövsümü nə vaxtdır?', a: 'Təxminən 10 sentyabrdan 10 aprelə qədər. Mayın ortasından iyulun sonuna kimi gecəyarısı günəşi səmanı istənilən avrora üçün həddən artıq işıqlı saxlayır.' },
      { q: 'Şəhərdən izləmək əvəzinə ov turuna qoşulmağa dəyər?', a: 'Buludlu gecələrdə — bəli: bələdçilər bulud açıqlıqlarının dalınca sürürlər, çox vaxt səmanın statistik olaraq daha açıq olduğu Finlandiya sərhədinə doğru içərilərə.' },
    ],
  },
  yellowknife: {
    tagline: 'Şimali Amerikada ən yüksək avrora şansları',
    intro:
      'Yellowknife-ın geomaqnit enliyi rahat çatıla bilən bütün avrora şəhərləri arasında ən yüksəkdir — oval, demək olar, hər gecə düz üstündə dayanır. Buna Kanadanın Şimal-Qərb Ərazilərinin düz, quru subarktik iç bölgəsini də əlavə edin — nəticə əfsanəvi müşahidə tezliyidir.',
    viewspotDescriptions: {
      'Aurora Village': 'Şəhərin şimal-şərqində məqsədli qurulmuş tipi düşərgəsi, isidilən müşahidə imkanı ilə.',
      'Prelude Lake Territorial Park': 'Ingraham Trail üzərində qaranlıq göl kənarı parkı — öz maşını ilə gedənlərin sevimlisi.',
      'Pilots Monument': 'Old Town üzərində qaya çıxıntısı; güclü gecələrdə şəhər daxilində müşahidə üçün.',
    },
    faq: [
      { q: 'Yellowknife-da avrora nə qədər tez-tez görünür?', a: 'Yerli operatorlar 3 gecəlik qalışda açıq qış gecələrinin 90%-dən çoxunda müşahidə olduğunu deyirlər — oval faktiki olaraq zenitdədir, Kp 0–1 belə şou verir.' },
      { q: 'Yellowknife niyə daha şimaldakı yerləri üstələyir?', a: 'Avrora ovalı coğrafi yox, geomaqnit qütbün ətrafında halqadır — Yellowknife demək olar ki, düz onun altındadır; yüksək Arktikanın böyük hissəsi isə əslində həddən artıq şimaldadır.' },
      { q: 'Payız, yoxsa qış?', a: 'İki mövsüm var: avqustun sonu–sentyabr (daha mülayim, göllər donmayıb) və noyabrın ortası–aprelin əvvəli (soyuq, ən quru səma). Oktyabr göllər donarkən daha buludlu keçir.' },
    ],
  },
  abisko: {
    tagline: 'Avrora zonasında statistik olaraq ən açıq səma',
    intro:
      'Abisko Skandinaviya dağlarının yağış kölgəsində, açıq səmadan ibarət "mavi dəliyi" ilə məşhur mikroiqlimdə yerləşir. Avrora ovalının altındakı mövqeyi ilə birlikdə bu, ona dünyada ən yüksək avrora uğur göstəricilərindən birini qazandırır.',
    viewspotDescriptions: {
      'Aurora Sky Station, Mount Nuolja': 'Kreslolu liftlə çatılan, 900 m hündürlükdə müşahidə nöqtəsi — qalan buludların və işığın çoxundan yuxarıda.',
      'Torneträsk lakeshore': 'İsveçin altıncı ən böyük gölü üzərində nəhəng açıq üfüq, düz kəndin yanında.',
      'Abisko canyon': 'Milli parkın girişindən iki dəqiqə məsafədə dramatik çay kanyonu ön planları.',
    },
    faq: [
      { q: 'Abisko niyə Avropada avrora üçün ən yaxşı yer sayılır?', a: 'Dağların yağış kölgəsi bütün Norveç sahili qapalı olanda belə səmanı açıq saxlayır, üstəlik Abisko avrora ovalının altındadır — sakit gecələr (Kp 1–2) belə nəticə verir.' },
      { q: 'Ora necə getmək olar?', a: 'Kirunadan qərbə 1,5 saat qatarla və ya maşınla; Stokholmdan gələn gecə qatarı da Abisko Turiststation-da dayanır.' },
      { q: 'Nəsə görmək üçün Sky Station bileti lazımdır?', a: 'Xeyr — göl sahili və kanyon əladır və pulsuzdur. Sky Station sizə alçaq buludların üstündə hündürlük və isidilən kafe qazandırır.' },
    ],
  },
  fairbanks: {
    tagline: 'Şimali Amerikanın avrora baza düşərgəsi',
    intro:
      'Fairbanks Alyaskanın quru iç bölgəsində, avrora ovalının altında yerləşir — sahil buludlarından uzaq, uzun, soyuq və açıq qış gecələri ilə. Alyaska Universiteti burada avroranı bir əsrdən artıqdır öyrənir.',
    viewspotDescriptions: {
      'Cleary Summit': 'Steese Highway üzərində, buz dumanının üstündəki yal dayanacaqları — klassik müşahidə yeri.',
      'Murphy Dome': 'Şəhərin qərbində 360° üfüqlü, 880 m hündürlükdə günbəzvarı təpə.',
      'Chena Lakes Recreation Area': '25 km cənub-şərqdə qaranlıq göl mənzərələri — təpələr dumanlı olanda yaxşı seçimdir.',
    },
    faq: [
      { q: 'Niyə Anchorage yox, Fairbanks?', a: 'Fairbanks ovala 6° enlik daha yaxındır və quru iç bölgədə yerləşir — Alyaskanın cənub sahilinə nisbətən daha çox avrora və qat-qat az bulud.' },
      { q: 'Avrora mövsümündə hava nə qədər soyuq olur?', a: 'Yanvar gecələri orta hesabla −25 °C civarındadır, −40-a düşə bilər. İsidilən kabinli turların mövcudluğu təsadüfi deyil; geyiminizi buna uyğun seçin.' },
      { q: 'Ən yaxşı vaxt nə vaxtdır?', a: 'Avqustun sonundan aprelin ortasına qədər. Mart yerlilərin sevimlisidir — daha uzun və mülayim gecələr, statistik olaraq daha açıq səma və bərabərlik dövrünün aktivlik artımı.' },
    ],
  },
  lofoten: {
    tagline: 'Balıqçı kəndləri və qranit zirvələr üzərində avrora',
    intro:
      'Lofoten arxipelaqı (mərkəzi Svolvær) Avropanın ən fotogenik avrora ön planlarını təqdim edir — qırmızı rorbu daxmaları, fiordlar və sivri zirvələr. Qolfstrim qışları mülayim saxlayır, amma Atlantik buludlarını da gətirir — ona görə vaxt seçimi önəmlidir.',
    viewspotDescriptions: {
      'Hauklandstranda beach': 'İşıq çirklənməsi sıfır olan ağ qumlu Arktika çimərliyi — fotoqrafların ziyarətgahı.',
      'Henningsvær': 'Öz adacıqları üzərində ikonik balıqçı kəndi; qaranlıq səma üçün stadionun arxasına keçin.',
      'Gimsøya': '360° üfüqlü düz, açıq ada — avrora panoramları üçün sevilən yer.',
    },
    faq: [
      { q: 'Lofoten Tromsø-dan daha buludludur?', a: 'İkisi də sahilyanıdır və buludlara meyillidir, amma Lofotenin coğrafiyası mikroiqlimlər arasında sürətlə hərəkət etməyə imkan verir — 30 dəqiqəlik yerdəyişmə çox vaxt açıqlıq tapır.' },
      { q: 'Avrora üçün niyə məhz Lofoten?', a: 'Ön planlara görə. Çimərlikləri, alp zirvələrini və balıqçı kəndlərini ovalın altında birləşdirən başqa yer yoxdur — məqsəd fotoqrafiyadırsa, seçim Lofotendir.' },
    ],
  },
  reykjavik: {
    tagline: 'Od və buz diyarı üzərində avrora',
    intro:
      'Reykyavik avrora ovalının bir qədər cənubunda yerləşir — şoular Arktika Norveçinə nisbətən bir az daha çox geomaqnit aktivlik istəyir. Əvəzində İslandiya sizi vulkanik ön planlarla və şəhər işığından öz maşınınızla asan qaçış imkanları ilə mükafatlandırır.',
    viewspotDescriptions: {
      'Grótta lighthouse': 'Seltjarnarnes yarımadasının ucunda klassik şəhərdaxili nöqtə — dənizə doğru qaranlıqdır.',
      'Þingvellir National Park': 'İşıq çirklənməsi sıfıra yaxın, dramatik ön planlı UNESCO rift vadisi.',
      'Kleifarvatn lake': 'Reykjanes yarımadasında qara qumlu sahillər — çox vaxt şəhərdən daha açıq olur.',
    },
    faq: [
      { q: 'Şimal parıltısını Reykyavikin özündən görmək olar?', a: 'Bəli, aktiv gecələrdə (Kp 3+) — Grótta-ya və ya qaranlıq bir parka gedin. Orta aktivlikdə isə şəhər parıltısından 30–45 dəqiqə kənara sürmək lazım gələcək.' },
      { q: 'İslandiyada hansı aylar ən yaxşısıdır?', a: 'Avqustun sonundan aprelin ortasına qədər. Sentyabr və mart statistik olaraq qaranlıq səmanı daha mülayim hava və bərabərlik dövrünün aktivlik zirvəsi ilə birləşdirir.' },
      { q: 'Buradakı proqnozlar niyə bu qədər tez dəyişir?', a: 'İslandiya Şimali Atlantik siklonlarının yolu üstündədir — bulud sistemləri sürətlə keçib gedir. Elə buna görə çevik maşınlı ov çox vaxt bir yerdə gözləməkdən yaxşı nəticə verir.' },
    ],
  },
  rovaniemi: {
    tagline: 'Santa Klausun işıqlar altındakı doğma şəhəri',
    intro:
      'Rovaniemi düz Şimal qütb dairəsinin üstündə, avrora ovalının adi zolağından bir qədər cənubda yerləşir — şoular orta səviyyəli aktivlik (Kp 2–3) istəyir, amma Laplandiyanın kontinental iqlimi Norveç sahilinə nisbətən daha açıq və sakit qış gecələri gətirir.',
    viewspotDescriptions: {
      'Arktikum beach': 'Arktikum muzeyinin arxasında çay kənarı nöqtə — Ounasjoki üzərindən şimala baxır.',
      'Ounasvaara hill': 'Şəhərin üstündə meşəli təpə; xizək enişlərindən şimala açıq mənzərə.',
      'Vikaköngäs rapids': 'E75 boyunca qaranlıq çay kənarı təbiət guşəsi — bələdçilərin sevimlisi.',
    },
    faq: [
      { q: 'Rovaniemi avrora üçün həddən artıq cənubdadır?', a: 'Xeyr — mövsümdə orta hesabla təxminən hər iki açıq gecədən birində avrora görünür; sadəcə Tromsø və ya Abiskoya nisbətən bir qədər yüksək aktivlik (Kp 2–3) lazımdır.' },
      { q: 'Nə vaxt gəlməliyəm?', a: 'Sentyabrdan marta qədər. Dərin qış uzun gecələr və qarlı ön planlar verir; sentyabr isə donmamış göllərdə əks olunan avrora.' },
      { q: 'Bunu Santa Claus Village ilə birləşdirmək olar?', a: 'Bəli — kənd şəhərdən 8 km şimaldadır və ətrafı aktiv gecələrdə avrora üçün kifayət qədər qaranlıq olur.' },
    ],
  },
  saariselka: {
    tagline: 'İvalo yaxınlığında, qaranlıq Fin Laplandiyasının dərinliyində təpə kurortu',
    intro:
      'Saariselkä Urho Kekkonen Milli Parkının kənarında, İvalo hava limanından 25 dəqiqəlik məsafədə kiçik kurortdur. Demək olar ki, Abisko qədər şimaldadır, daxili ərazidə və qaranlıqdadır, ona görə də aurora açıq gecələrin çoxunda görünür. Şüşə damlı evciklərdə yataqdan izləmək olar.',
    viewspotDescriptions: {
      'Kaunispää fell': '438 m hündürlükdə ağacsız zirvə, 360° üfüq; yolla çatmaq olur.',
      'Lake Inari shore (Ivalo)': 'Kənd işıqlarından uzaq, şimala açıq üfüqü olan donmuş göl.',
      'Urho Kekkonen National Park trails': 'Qar ayaqqabısı və ya xizəklə meşəyə bir neçə yüz metr girin — tam qaranlıq.',
    },
    faq: [
      { q: 'Saariselkä, yoxsa İvalo: harada qalmalı?', a: 'İvalo hava limanı qəsəbəsidir; 25 dəqiqə cənubdakı Saariselkädə otellər, şüşə iqlular və təpələr var. Aurora üçün Saariselkädə və ya hər ikisindən kənarda evcikdə qalın.' },
      { q: 'Saariselkä aurora üçün Rovaniemidən yaxşıdırmı?', a: 'Bəli, iki səbəbə görə: təxminən 200 km şimaldadır, yəni daha aşağı Kp kifayətdir, həm də 65 000 əhalili şəhərdən qat-qat qaranlıqdır.' },
      { q: 'Mövsüm nə vaxtdır?', a: 'Avqustun sonundan aprelin ortasınadək. Qışın ortasında gecələr ən uzundur, amma qışın sonu (fevral–mart) adətən daha açıq olur.' },
    ],
  },
  levi: {
    tagline: 'Finlandiyanın ən böyük xizək kurortu, yamacların üzərində aurora',
    intro:
      'Levi Kittilä hava limanından 15 dəqiqəlik məsafədə, Kiruna enliyində xizək kurortudur. Burada tam kurort (xizək, haski, restoranlar) qısa məsafədəki qaranlıq təpələr və açıq bataqlıqlarla birləşir; avqustun sonundan aprelədək açıq gecələrin çoxunda aurora görünür.',
    viewspotDescriptions: {
      'Levi fell summit': '531 m-lik zirvə kurortun işıqlarından yuxarı qalxır, hər tərəfə mənzərə açır.',
      'Immeljärvi lake': 'Kurortun düz cənubunda kiçik donmuş göl, qaranlıq və şimala açıq.',
      'Aakenus fell road': 'Meşə və bataqlıqdan keçən sakit yol, hər hansı işıqdan uzaq dayanacaqlar.',
    },
    faq: [
      { q: 'Levi kəndindən şimal parıltısı görünürmü?', a: 'Güclü gecələrdə bəli, amma yamac işıqları zəif auroranı söndürür. Mərkəzdən 5–10 dəqiqə uzaqlaşanda kontrast xeyli yaxşılaşır.' },
      { q: 'Levi, yoxsa Rovaniemi?', a: 'Levi təxminən 150 km şimaldadır və daha qaranlıqdır, ona görə şansı yüksəkdir. Rovaniemi Şaxta baba məkanları və qatarla əlçatanlıqda üstündür.' },
      { q: 'Levidə hansı Kp lazımdır?', a: 'Təxminən Kp 2 auroranı zenitə və ya şimal səmasında yüksəyə qaldırır; Kp 3 və yuxarı bütün səmanı doldura bilər.' },
    ],
  },
  whitehorse: {
    tagline: 'Vankuverdən bir uçuşla Yukonun vəhşi təbiətində aurora',
    intro:
      'Uaythors Kanadanın Yukon ərazisinin paytaxtıdır — dağlar, göllər və demək olar ki, boş vəhşi təbiətlə əhatə olunmuş kiçik şəhər. Auroral ovalın bir az cənubundadır, buna görə orta aktivlik işıqları şimal səmasında yüksəyə qaldırır. Quru daxili iqlim qış səmasını kifayət qədər açıq saxlayır.',
    viewspotDescriptions: {
      'Fish Lake Road': 'Şəhərdən dağlarla əhatə olunmuş donmuş gölə qalxan yol — yerlilərin sevimlisi.',
      'Long Lake': 'Şəhər kənarında şimala baxan qaranlıq və əlçatan göl.',
      'Takhini Hot Springs': 'Açıq gecələrdə şəhər işıqlarından uzaq isti hovuzlardan izləyin.',
    },
    faq: [
      { q: 'Uaythors, yoxsa Yellounayf?', a: 'Yellounayf düz ovalın altındadır, daha düz və açıqdır, şansı daha yüksəkdir. Uaythorsun mənzərəsi daha gözəldir (dağlar, isti bulaqlar) və bir az yüksək Kp tələb edir — təxminən 2–3.' },
      { q: 'Nə qədər soyuqdur?', a: 'Yanvar gecələri tez-tez −20 °C ilə −30 °C arasında olur. Avqustun sonu–sentyabr və mart daha mülayimdir və yenə də kifayət qədər qaranlıqdır.' },
      { q: 'Avtomobil lazımdırmı?', a: 'Çox kömək edir. Ən yaxşı yerlər şəhərdən 10–30 dəqiqəlik məsafədədir; əks halda isidilən evcikləri olan bələdçili tur sifariş edin.' },
    ],
  },
};
