import type { ScoreGuideCopy } from '../guideBands';

export const tr: ScoreGuideCopy = {
  heading: 'Puanla ne yapmalı',
  intro: 'Sayı ihtimali gösterir. Ne yapman gerektiği ise burada.',
  bands: {
    go: {
      range: '8–10',
      title: 'Hemen çık',
      body: 'Bir saat içinde dışarıda ol. Şehir ışıklarından uzaklaş, gözlerine alışmaları için 15 dakika ver ve kuzeye bak. Telefonu gece moduna al, yaklaşık 3 saniyelik pozlama yeterli.',
    },
    'head-out': {
      range: '6–8',
      title: 'Yola koyul',
      body: 'Şans iyi. En iyi saatler başlamadan karanlık bir yere geç ve uzun bir bekleyişe göre giyin.',
    },
    ready: {
      range: '4–6',
      title: 'Hazır bekle',
      body: 'Mümkün. Botların kapının yanında dursun, bir saat sonra yeniden bak. Aktivite dalga dalga gelir.',
    },
    glance: {
      range: '2–4',
      title: 'Dışarı göz at',
      body: 'Zayıf ihtimal. En iyi saatlerde pencereden bakmaya değer, uzun bir yolculuğa değmez.',
    },
    rest: {
      range: '0–2',
      title: 'Dinlen',
      body: 'Bu gece olmaz. Önümüzdeki yedi geceye bak, daha iyisi çıkabilir.',
    },
  },
  reasonsHeading: 'Geceyi bir şey engelliyorsa',
  reasons: {
    sky: {
      title: 'Bulutlar',
      body: 'Bir açıklık kovala. Bulut haritasına bak ve en açık bölgeye doğru sür. Elli kilometre geceyi değiştirebilir.',
    },
    darkness: {
      title: 'Yeterince karanlık değil',
      body: 'Aydınlık mevsim çok yakın ya da karanlık süre çok kısa. Bu gece yapılacak bir şey yok. Sezonun daha karanlık bir dönemini hedefle.',
    },
    geomagnetic: {
      title: 'Sakin Güneş',
      body: 'Bekle. Aktivite birkaç saat içinde artabilir; en iyi şans genelde yerel gece yarısı civarındadır.',
    },
    moon: {
      title: 'Parlak ay',
      body: 'Güçlü bir aurora yine de görünür. Sırtını aya dön, ışığı fotoğraflarındaki manzarayı aydınlatsın.',
    },
  },
  tonightChip: 'Bu gece',
};
