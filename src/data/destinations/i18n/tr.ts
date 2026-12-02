import type { DestinationL10n } from './index';

/** Turkish destination prose. Viewspot names and travel times stay as-is. */
export const tr: Record<string, DestinationL10n> = {
  tromso: {
    tagline: 'Arktik’in kuzey ışıkları başkenti',
    intro:
      'Tromsø, Kutup Dairesi’nin 350 km kuzeyinde, auroral ovalin tam altında yer alır. Jeomanyetik olarak sakin gecelerde bile ışıklar burada sık sık tam tepede belirir — asıl soru neredeyse her zaman Güneş değil, bulutlardır.',
    viewspotDescriptions: {
      Telegrafbukta: 'Tromsøya’nın güneye bakan, ışık kirliliği düşük plaj parkı; merkeze 10 dakika.',
      'Fjellheisen (Cable Car) upper station': 'Şehir ışıklarının üzerinde, 421 m’de, fiyortlara panoramik bakan seyir noktası.',
      'Kvaløya (Whale Island)': 'Şehir aydınlığından uzak, karanlık fiyort manzaraları; yerel fotoğrafçıların gözdesi.',
      Sommarøy: 'Beyaz kumsallar ve açık deniz ufku — kolay ulaşılan en karanlık noktalardan biri.',
    },
    faq: [
      { q: 'Tromsø’de aurora görmek için güçlü bir güneş fırtınası gerekir mi?', a: 'Hayır. Tromsø auroral ovalin altında yer alır; Kp 1–2 geceleri bile düzenli olarak tam tepede gösteriler üretir. Sınırlayıcı etken, güneş aktivitesinden çok daha sık bulutlardır.' },
      { q: 'Tromsø’de aurora sezonu ne zaman?', a: 'Kabaca 10 Eylül – 10 Nisan arası. Mayıs ortasından temmuz sonuna dek gece yarısı güneşi göğü her tür aurora için fazla aydınlık tutar.' },
      { q: 'Şehirden izlemek yerine kovalamaca turuna katılmaya değer mi?', a: 'Bulutlu gecelerde evet — rehberler bulut açıklıklarına doğru sürer; çoğu zaman da göğün istatistiksel olarak daha açık olduğu iç kesimlere, Finlandiya sınırına doğru.' },
    ],
  },
  yellowknife: {
    tagline: 'Kuzey Amerika’nın en yüksek aurora oranları',
    intro:
      'Yellowknife’ın jeomanyetik enlemi, kolay ulaşılan tüm aurora şehirleri arasında en yüksek olanı — oval neredeyse her gece tam tepede durur. Buna Kanada’nın Kuzeybatı Toprakları’nın düz, kuru subarktik iç iklimi de eklenince ortaya efsanevi gözlem oranları çıkar.',
    viewspotDescriptions: {
      'Aurora Village': 'Şehrin kuzeydoğusunda, bu iş için kurulmuş tipi çadırı kampı; ısıtmalı izleme alanlarıyla.',
      'Prelude Lake Territorial Park': 'Ingraham Trail üzerinde karanlık bir göl kenarı parkı; kendi aracıyla gelenlerin gözdesi.',
      'Pilots Monument': 'Old Town’un üzerinde kaya çıkıntısı; güçlü gecelerde şehir içinden izlemek için.',
    },
    faq: [
      { q: 'Yellowknife’ta aurora ne sıklıkla görülür?', a: 'Yerel operatörler, 3 gecelik konaklamada açık kış gecelerinin %90’ından fazlasında gözlem bildirir — oval fiilen tam tepede olduğundan Kp 0–1 bile gösteri üretir.' },
      { q: 'Yellowknife neden daha kuzeydeki yerleri geçiyor?', a: 'Auroral oval, coğrafi kutbun değil jeomanyetik kutbun çevresinde bir halkadır — Yellowknife neredeyse tam altında yer alırken Yüksek Arktik’in büyük bölümü aslında fazla kuzeyde kalır.' },
      { q: 'Sonbahar mı kış mı?', a: 'İki sezon var: ağustos sonu–eylül (daha ılıman, göller donmamış) ve kasım ortası–nisan başı (soğuk, en kuru gökler). Ekim, göller donarken daha bulutludur.' },
    ],
  },
  abisko: {
    tagline: 'İstatistiksel olarak aurora kuşağının en açık göğü',
    intro:
      'Abisko, İskandinav dağlarının yağmur gölgesinde, açık gökten oluşan "mavi deliğiyle" ünlü bir mikroklimada yer alır. Auroral ovalin altındaki konumuyla birleşince, dünyanın en yüksek aurora başarı oranlarından birine sahiptir.',
    viewspotDescriptions: {
      'Aurora Sky Station, Mount Nuolja': 'Telesiyejle çıkılan 900 m’lik seyir noktası; kalan bulutların ve ışığın çoğunun üzerinde.',
      'Torneträsk lakeshore': 'İsveç’in altıncı büyük gölü üzerinde dev bir açık ufuk, köyün hemen yanında.',
      'Abisko canyon': 'Milli park girişine iki dakika mesafede dramatik nehir kanyonu manzaraları.',
    },
    faq: [
      { q: 'Abisko neden Avrupa’nın en iyi aurora noktası sayılıyor?', a: 'Dağların yağmur gölgesi, tüm Norveç kıyısı kapalıyken bile göğü açık tutar; üstelik auroral ovalin altında yer alır — sakin geceler (Kp 1–2) bile sonuç verir.' },
      { q: 'Oraya nasıl giderim?', a: 'Kiruna’dan trenle ya da arabayla 1,5 saat batıya; Stockholm’den kalkan gece treni de Abisko Turiststation’da durur.' },
      { q: 'Bir şey görmek için Sky Station bileti gerekir mi?', a: 'Hayır — göl kıyısı ve kanyon hem mükemmel hem ücretsiz. Sky Station sana alçak bulutların üzerinde yükseklik ve ısıtmalı bir kafe kazandırır.' },
    ],
  },
  fairbanks: {
    tagline: 'Kuzey Amerika’nın aurora ana kampı',
    intro:
      'Fairbanks, Alaska’nın kuru iç bölgesinde, auroral ovalin altında yer alır — kıyı bulutlarından uzakta; uzun, soğuk ve açık kış geceleriyle. Alaska Üniversitesi burada aurorayı bir asırdan uzun süredir araştırıyor.',
    viewspotDescriptions: {
      'Cleary Summit': 'Steese Highway üzerinde, buz sisinin üzerindeki sırt cepleri — klasik gözlem noktası.',
      'Murphy Dome': 'Şehrin batısında, 360° ufuklu 880 m’lik tepe.',
      'Chena Lakes Recreation Area': '25 km güneydoğuda karanlık göl manzaraları; tepeler puslu olduğunda iyi bir seçenek.',
    },
    faq: [
      { q: 'Neden Anchorage değil de Fairbanks?', a: 'Fairbanks ovale 6 enlem derecesi daha yakın ve kuru iç bölgede yer alır — Alaska’nın güney kıyısına göre daha çok aurora, çok daha az bulut.' },
      { q: 'Aurora sezonu ne kadar soğuk olur?', a: 'Ocak geceleri ortalama −25 °C civarındadır, −40’a dek inebilir. Isıtmalı kulübeli turların bir nedeni var; ona göre giyin.' },
      { q: 'En iyi zaman ne zaman?', a: 'Ağustos sonundan nisan ortasına. Mart yerel favoridir — daha uzun, daha ılıman geceler, istatistiksel olarak daha açık gökler ve ekinoks aktivite artışı.' },
    ],
  },
  lofoten: {
    tagline: 'Balıkçı köyleri ve granit zirveler üzerinde aurora',
    intro:
      'Lofoten takımadaları (merkezi Svolvær) Avrupa’nın en fotojenik aurora ön planlarını sunar — kırmızı rorbu kulübeleri, fiyortlar ve sivri zirveler. Gulf Stream kışları ılıman tutar ama Atlantik bulutunu da getirir; zamanlama önemlidir.',
    viewspotDescriptions: {
      'Hauklandstranda beach': 'Işık kirliliği sıfır, beyaz kumlu Arktik plajı; fotoğrafçıların hac noktası.',
      'Henningsvær': 'Kendi adacıkları üzerine kurulu ikonik balıkçı köyü; karanlık gök için stadyumu geçip yürü.',
      'Gimsøya': '360° ufuklu, düz ve açık ada; aurora panoramaları için tercih edilir.',
    },
    faq: [
      { q: 'Lofoten, Tromsø’den daha mı bulutlu?', a: 'İkisi de kıyıda ve buluta açık; ama Lofoten’in coğrafyası mikroklimalar arasında hızla geçmene izin verir — 30 dakikalık bir yer değişikliği çoğu zaman bir açıklık bulur.' },
      { q: 'Aurora için neden özellikle Lofoten?', a: 'Ön planlar. Plajları, alpin zirveleri ve balıkçı köylerini ovalin altında bir araya getiren başka bir yer yok — amaç fotoğrafsa tercih Lofoten.' },
    ],
  },
  reykjavik: {
    tagline: 'Ateş ve buz diyarı üzerinde aurora',
    intro:
      'Reykjavík auroral ovalin hemen güneyinde kalır; gösteriler Arktik Norveç’e göre bir tık daha fazla jeomanyetik aktivite ister — ama İzlanda seni volkanik ön planlarla ve şehir ışığından kendi arabanla kolayca kaçma imkânıyla ödüllendirir.',
    viewspotDescriptions: {
      'Grótta lighthouse': 'Seltjarnarnes yarımadasının ucundaki klasik şehir içi nokta; denize doğru karanlık.',
      'Þingvellir National Park': 'Işık kirliliği sıfıra yakın, dramatik ön planlı UNESCO yarık vadisi.',
      'Kleifarvatn lake': 'Reykjanes yarımadasında siyah kumlu kıyılar; çoğu zaman şehirden daha açık.',
    },
    faq: [
      { q: 'Kuzey ışıklarını Reykjavík’in içinden görebilir miyim?', a: 'Evet, aktif gecelerde (Kp 3+) — Grótta’ya ya da karanlık bir parka git. Orta düzey aktivitede şehir aydınlığından 30–45 dakika uzağa sürmek istersin.' },
      { q: 'İzlanda’da hangi aylar en iyi?', a: 'Ağustos sonundan nisan ortasına. Eylül ve mart, karanlık gökleri daha ılıman havayla ve ekinoks aktivite zirvesiyle istatistiksel olarak birleştirir.' },
      { q: 'Buradaki tahminler neden bu kadar hızlı değişiyor?', a: 'İzlanda, Kuzey Atlantik fırtına koridorunda yer alır — bulut sistemleri hızla gelip geçer; esnek bir araba kovalamacasının sabit noktada beklemeyi çoğu zaman yenmesi de bu yüzden.' },
    ],
  },
  rovaniemi: {
    tagline: 'Noel Baba’nın memleketi, ışıkların altında',
    intro:
      'Rovaniemi tam Kutup Dairesi üzerinde, auroral ovalin olağan bandının biraz güneyinde yer alır — gösteriler orta düzey aktivite (Kp 2–3) ister; ama Laponya’nın karasal iklimi, Norveç kıyısına göre daha açık ve daha durgun kış geceleri getirir.',
    viewspotDescriptions: {
      'Arktikum beach': 'Arktikum müzesinin arkasında, Ounasjoki üzerinden kuzeye bakan nehir kıyısı.',
      'Ounasvaara hill': 'Şehrin üzerinde ormanlık tepe; kayak pistlerinden açık kuzey manzarası.',
      'Vikaköngäs rapids': 'E75 boyunca karanlık, el değmemiş nehir kıyısı; rehberlerin gözdesi.',
    },
    faq: [
      { q: 'Rovaniemi aurora için fazla mı güneyde?', a: 'Hayır — sezonda ortalama her iki açık geceden birinde görünür aurora vardır; yine de Tromsø ya da Abisko’ya göre biraz daha yüksek aktivite (Kp 2–3) gerekir.' },
      { q: 'Ne zaman gelmeliyim?', a: 'Eylülden marta. Derin kış uzun geceler ve karlı ön planlar sunar; eylül ise donmamış göllere yansıyan aurora.' },
      { q: 'Santa Claus Village ile birleştirebilir miyim?', a: 'Evet — köy şehrin 8 km kuzeyinde ve çevresi aktif gecelerde aurora için yeterince kararır.' },
    ],
  },
  saariselka: {
    tagline: 'Ivalo yakınında, karanlık Fin Laponyası’nın derinlerinde bir tepe tatil köyü',
    intro:
      'Saariselkä, Urho Kekkonen Milli Parkı’nın kenarında, Ivalo havalimanına 25 dakika uzaklıkta küçük bir tatil yeridir. Neredeyse Abisko kadar kuzeydedir, iç kesimde ve karanlıktır; bu yüzden aurora açık gecelerin çoğunda görünür. Cam çatılı kulübelerde yataktan izleyebilirsiniz.',
    viewspotDescriptions: {
      'Kaunispää fell': '438 m’de ağaçsız zirve, 360° ufuk; yolla ulaşılabilir.',
      'Lake Inari shore (Ivalo)': 'Köy ışıklarından uzakta, kuzeye açık ufkuyla donmuş göl.',
      'Urho Kekkonen National Park trails': 'Kar ayakkabısı ya da kayakla ormana birkaç yüz metre girin: tam karanlık.',
    },
    faq: [
      { q: 'Saariselkä mı Ivalo mu: nerede kalmalı?', a: 'Ivalo havalimanı kasabasıdır; 25 dakika güneydeki Saariselkä’de oteller, cam igloolar ve tepeler var. Aurora için Saariselkä’de ya da ikisinin de dışındaki bir kulübede kalın.' },
      { q: 'Saariselkä aurora için Rovaniemi’den daha mı iyi?', a: 'Evet, iki nedenle: yaklaşık 200 km daha kuzeyde, yani daha düşük Kp yeter; ve 65.000 nüfuslu bir şehirden çok daha karanlık.' },
      { q: 'Sezon ne zaman?', a: 'Ağustos sonundan nisan ortasına kadar. Kış ortasında geceler en uzun, ama kış sonu (şubat–mart) genelde daha açık havalıdır.' },
    ],
  },
  levi: {
    tagline: 'Finlandiya’nın en büyük kayak merkezi, pistlerin üstünde aurora',
    intro:
      'Levi, Kittilä havalimanına 15 dakika uzaklıkta, Kiruna enleminde bir kayak merkezidir. Tam donanımlı bir tatil yerini (kayak, husky, restoranlar) kısa bir sürüş mesafesindeki karanlık tepeler ve açık bataklıklarla birleştirir; ağustos sonundan nisana kadar açık gecelerin çoğunda aurora görülür.',
    viewspotDescriptions: {
      'Levi fell summit': '531 m’lik zirve tatil köyünün ışıklarının üzerinde yükselir, her yöne manzara sunar.',
      'Immeljärvi lake': 'Tatil köyünün hemen güneyinde küçük donmuş göl, karanlık ve kuzeye açık.',
      'Aakenus fell road': 'Orman ve bataklık arasından geçen sakin yol; her türlü ışıktan uzak cepler.',
    },
    faq: [
      { q: 'Levi köyünden kuzey ışıkları görülür mü?', a: 'Güçlü gecelerde evet, ama pist aydınlatması zayıf gösterileri bastırır. Merkezden 5–10 dakika uzaklaşınca kontrast çok daha iyi olur.' },
      { q: 'Levi mi Rovaniemi mi?', a: 'Levi yaklaşık 150 km daha kuzeyde ve çok daha karanlık, bu yüzden şansı daha yüksek. Rovaniemi Noel Baba temalı yerler ve tren erişimiyle öne çıkar.' },
      { q: 'Levi’de hangi Kp gerekir?', a: 'Yaklaşık Kp 2 aurorayı tepeye ya da kuzey göğünde yükseğe taşır; Kp 3 ve üstü tüm gökyüzünü doldurabilir.' },
    ],
  },
  whitehorse: {
    tagline: 'Vancouver’dan tek uçuşla Yukon vahşi doğasında aurora',
    intro:
      'Whitehorse, Kanada’nın Yukon bölgesinin başkenti; dağlar, göller ve neredeyse boş bir vahşi doğayla çevrili küçük bir şehir. Auroral ovalin hemen güneyindedir; orta düzey etkinlik bile ışıkları kuzey göğünde yükseğe taşır. Kuru iç kesim iklimi kış göğünü oldukça açık tutar.',
    viewspotDescriptions: {
      'Fish Lake Road': 'Şehirden dağlarla çevrili donmuş bir göle tırmanan yol; yerel halkın favorisi.',
      'Long Lake': 'Şehrin kenarında, kuzeye bakan, karanlık ve kolay ulaşılan göl.',
      'Takhini Hot Springs': 'Açık gecelerde, şehir ışıklarından uzakta sıcak havuzlardan izleyin.',
    },
    faq: [
      { q: 'Whitehorse mu Yellowknife mu?', a: 'Yellowknife tam ovalin altında, daha düz ve daha açık; ham şansı daha yüksek. Whitehorse’un manzarası daha iyi (dağlar, kaplıcalar) ve biraz daha yüksek Kp ister, yaklaşık 2–3.' },
      { q: 'Ne kadar soğuk?', a: 'Ocak geceleri sıklıkla −20 °C ile −30 °C arasıdır. Ağustos sonu–eylül ve mart daha ılımandır ve yine yeterince karanlıktır.' },
      { q: 'Araba gerekir mi?', a: 'Çok işe yarar. En iyi noktalar şehirden 10–30 dakika uzakta; yoksa ısıtmalı kulübeli rehberli bir tur ayırtın.' },
    ],
  },
};
