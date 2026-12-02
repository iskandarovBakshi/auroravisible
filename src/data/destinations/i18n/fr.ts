import type { DestinationL10n } from './index';

/** French destination prose. Viewspot names and travel times stay as-is. */
export const fr: Record<string, DestinationL10n> = {
  tromso: {
    tagline: "La capitale arctique des aurores boréales",
    intro:
      "Tromsø se trouve directement sous l'ovale auroral, à 350 km au nord du cercle polaire. Même les nuits géomagnétiquement calmes, les lumières dansent souvent au zénith — la vraie question ici, ce sont presque toujours les nuages, pas le Soleil.",
    viewspotDescriptions: {
      Telegrafbukta: "Parc de plage orienté sud sur l'île de Tromsøya, peu de pollution lumineuse, à 10 minutes du centre.",
      'Fjellheisen (Cable Car) upper station': "Belvédère à 421 m au-dessus des lumières de la ville, avec un panorama sur les fjords.",
      'Kvaløya (Whale Island)': "Paysages de fjords au ciel noir, loin du halo urbain ; le terrain favori des photographes locaux.",
      Sommarøy: "Plages de sable blanc et horizon marin dégagé — l'un des endroits sombres les plus faciles d'accès.",
    },
    faq: [
      { q: "Faut-il une forte tempête solaire pour voir des aurores à Tromsø ?", a: "Non. Tromsø se trouve sous l'ovale auroral : même des nuits à Kp 1–2 produisent régulièrement des spectacles au zénith. Les nuages sont le facteur limitant bien plus souvent que l'activité solaire." },
      { q: "Quand a lieu la saison des aurores à Tromsø ?", a: "Environ du 10 septembre au 10 avril. De la mi-mai à la fin juillet, le soleil de minuit rend le ciel trop clair pour la moindre aurore." },
      { q: "Vaut-il mieux rejoindre une chasse guidée plutôt que d'observer depuis la ville ?", a: "Les nuits nuageuses, oui — les guides roulent vers les trouées, souvent vers l'intérieur des terres en direction de la frontière finlandaise, où le ciel est statistiquement plus dégagé." },
    ],
  },
  yellowknife: {
    tagline: "Les meilleures chances d'aurores d'Amérique du Nord",
    intro:
      "Yellowknife possède la latitude géomagnétique la plus élevée de toutes les villes à aurores facilement accessibles — l'ovale s'y trouve au zénith presque chaque nuit. Ajoutez l'intérieur subarctique plat et sec des Territoires du Nord-Ouest canadiens, et vous obtenez des taux d'observation légendaires.",
    viewspotDescriptions: {
      'Aurora Village': "Camp de tipis construit pour l'observation au nord-est de la ville, avec abris chauffés.",
      'Prelude Lake Territorial Park': "Parc lacustre au ciel noir sur l'Ingraham Trail, un favori des visiteurs en voiture.",
      'Pilots Monument': "Éperon rocheux dominant la vieille ville, pour observer sans quitter la ville les nuits fortes.",
    },
    faq: [
      { q: "À quelle fréquence voit-on des aurores à Yellowknife ?", a: "Les opérateurs locaux annoncent des observations plus de 90 % des nuits d'hiver dégagées sur un séjour de trois nuits — l'ovale est pratiquement au zénith, et même Kp 0–1 produit des spectacles." },
      { q: "Pourquoi Yellowknife bat-elle des lieux plus au nord ?", a: "L'ovale auroral est un anneau centré sur le pôle géomagnétique, pas sur le pôle géographique — Yellowknife se trouve presque directement dessous, alors qu'une grande partie du Haut-Arctique est en réalité trop au nord." },
      { q: "Automne ou hiver ?", a: "Deux saisons : fin août–septembre (plus doux, lacs libres de glace) et mi-novembre–début avril (froid, ciel le plus sec). Octobre est plus nuageux pendant l'englacement." },
    ],
  },
  abisko: {
    tagline: "Statistiquement le ciel le plus dégagé de la zone aurorale",
    intro:
      "Abisko se niche dans l'ombre pluviométrique des montagnes scandinaves, dans un microclimat célèbre pour son « trou bleu » de ciel dégagé. Combiné à sa position sous l'ovale auroral, cela lui vaut l'un des meilleurs taux de réussite au monde.",
    viewspotDescriptions: {
      'Aurora Sky Station, Mount Nuolja': "Belvédère desservi par télésiège à 900 m, au-dessus de l'essentiel des nuages résiduels et de la lumière.",
      'Torneträsk lakeshore': "Immense horizon ouvert sur le sixième plus grand lac de Suède, juste à côté du village.",
      'Abisko canyon': "Gorge spectaculaire offrant de superbes avant-plans, à deux minutes de l'entrée du parc national.",
    },
    faq: [
      { q: "Pourquoi Abisko est-il considéré comme le meilleur site d'Europe ?", a: "Son ombre pluviométrique garde le ciel dégagé quand toute la côte norvégienne est couverte, et il se trouve sous l'ovale auroral — même les nuits calmes (Kp 1–2) tiennent leurs promesses." },
      { q: "Comment s'y rendre ?", a: "En train ou en voiture, à 1 h 30 à l'ouest de Kiruna ; le train de nuit depuis Stockholm s'arrête aussi à Abisko Turiststation." },
      { q: "Le billet pour la Sky Station est-il indispensable ?", a: "Non — la rive du lac et le canyon sont excellents et gratuits. La Sky Station vous achète de l'altitude au-dessus des nuages bas et un café chauffé." },
    ],
  },
  fairbanks: {
    tagline: "Le camp de base des aurores en Amérique du Nord",
    intro:
      "Fairbanks se trouve sous l'ovale auroral, dans l'intérieur sec de l'Alaska — loin des nuages côtiers, avec de longues nuits d'hiver froides et claires. L'université d'Alaska y étudie les aurores depuis plus d'un siècle.",
    viewspotDescriptions: {
      'Cleary Summit': "Aires d'arrêt en crête sur la Steese Highway, au-dessus du brouillard glacé — le spot classique.",
      'Murphy Dome': "Dôme à 880 m avec un horizon à 360° à l'ouest de la ville.",
      'Chena Lakes Recreation Area': "Rives lacustres sombres à 25 km au sud-est, utiles quand les collines sont dans la brume.",
    },
    faq: [
      { q: "Pourquoi Fairbanks plutôt qu'Anchorage ?", a: "Fairbanks est 6° de latitude plus proche de l'ovale et se trouve dans l'intérieur sec — plus d'aurores et bien moins de nuages que sur la côte sud de l'Alaska." },
      { q: "Quel froid fait-il pendant la saison des aurores ?", a: "Les nuits de janvier tournent autour de −25 °C et peuvent descendre à −40. Les excursions avec cabanes chauffées existent pour une bonne raison ; habillez-vous en conséquence." },
      { q: "Quelle est la meilleure période ?", a: "De fin août à mi-avril. Mars est le favori des locaux — nuits plus longues et plus douces, ciel statistiquement plus dégagé et regain d'activité de l'équinoxe." },
    ],
  },
  lofoten: {
    tagline: "Des aurores sur villages de pêcheurs et pics de granit",
    intro:
      "L'archipel des Lofoten (centré sur Svolvær) offre les avant-plans d'aurores les plus photogéniques d'Europe — cabanes rouges de rorbu, fjords et pics déchiquetés. Le Gulf Stream adoucit les hivers mais amène aussi les nuages atlantiques ; le timing compte.",
    viewspotDescriptions: {
      'Hauklandstranda beach': "Plage arctique de sable blanc sans la moindre pollution lumineuse, lieu de pèlerinage des photographes.",
      'Henningsvær': "Village de pêcheurs iconique posé sur ses propres îlots ; dépassez le stade pour trouver le ciel noir.",
      'Gimsøya': "Île plate et ouverte avec un horizon à 360°, prisée pour les panoramas d'aurores.",
    },
    faq: [
      { q: "Les Lofoten sont-elles plus nuageuses que Tromsø ?", a: "Les deux sont côtières et sujettes aux nuages, mais la géographie des Lofoten permet de passer vite d'un microclimat à l'autre — 30 minutes de route suffisent souvent à trouver une trouée." },
      { q: "Pourquoi choisir les Lofoten pour les aurores en particulier ?", a: "Les avant-plans. Nulle part ailleurs plages, pics alpins et villages de pêcheurs ne se rejoignent sous l'ovale — si la photo est l'objectif, les Lofoten s'imposent." },
    ],
  },
  reykjavik: {
    tagline: "Des aurores sur la terre de feu et de glace",
    intro:
      "Reykjavík se trouve juste au sud de l'ovale auroral : les spectacles demandent un peu plus d'activité géomagnétique qu'en Norvège arctique — mais l'Islande vous récompense avec des avant-plans volcaniques et des échappées faciles en voiture hors des lumières de la ville.",
    viewspotDescriptions: {
      'Grótta lighthouse': "Le classique en ville, à la pointe de la péninsule de Seltjarnarnes, sombre côté mer.",
      'Þingvellir National Park': "Vallée du rift classée UNESCO, pollution lumineuse quasi nulle et décors spectaculaires.",
      'Kleifarvatn lake': "Rives de sable noir sur la péninsule de Reykjanes, souvent plus dégagées que la ville.",
    },
    faq: [
      { q: "Peut-on voir des aurores boréales depuis Reykjavík même ?", a: "Oui, les nuits actives (Kp 3+) — allez à Grótta ou dans un parc sombre. Par activité modérée, mieux vaut rouler 30–45 minutes hors du halo urbain." },
      { q: "Quels mois fonctionnent le mieux en Islande ?", a: "De fin août à mi-avril. Septembre et mars combinent statistiquement ciel sombre, météo plus douce et pic d'activité de l'équinoxe." },
      { q: "Pourquoi les prévisions changent-elles si vite ici ?", a: "L'Islande se trouve sur la trajectoire des dépressions nord-atlantiques — les systèmes nuageux défilent rapidement, et c'est aussi pourquoi une chasse flexible en voiture bat souvent l'attente à poste fixe." },
    ],
  },
  rovaniemi: {
    tagline: "La ville du Père Noël sous les lumières",
    intro:
      "Rovaniemi se trouve pile sur le cercle polaire, un peu au sud de la bande habituelle de l'ovale auroral — les spectacles demandent une activité modérée (Kp 2–3), mais le climat continental de la Laponie offre des nuits d'hiver plus claires et plus calmes que la côte norvégienne.",
    viewspotDescriptions: {
      'Arktikum beach': "Berge derrière le musée Arktikum, avec vue vers le nord sur l'Ounasjoki.",
      'Ounasvaara hill': "Colline boisée dominant la ville, horizon nord dégagé depuis les pistes de ski.",
      'Vikaköngäs rapids': "Zone sauvage et sombre en bord de rivière le long de l'E75, un favori des guides.",
    },
    faq: [
      { q: "Rovaniemi est-elle trop au sud pour les aurores ?", a: "Non — en saison, on y voit des aurores en moyenne une nuit dégagée sur deux, même s'il faut un peu plus d'activité (Kp 2–3) qu'à Tromsø ou Abisko." },
      { q: "Quand venir ?", a: "De septembre à mars. Le cœur de l'hiver offre de longues nuits et des décors enneigés ; septembre, des aurores qui se reflètent dans les lacs encore libres de glace." },
      { q: "Peut-on combiner avec le Santa Claus Village ?", a: "Oui — le village est à 8 km au nord de la ville, et ses environs deviennent assez sombres pour les aurores les nuits actives." },
    ],
  },
  saariselka: {
    tagline: 'Station de fjell près d’Ivalo, au cœur de la Laponie finlandaise',
    intro:
      'Saariselkä est une petite station en bordure du parc national d’Urho Kekkonen, à 25 minutes de l’aéroport d’Ivalo. Elle est à peu près aussi au nord qu’Abisko, à l’intérieur des terres et dans le noir, si bien que l’aurore apparaît la plupart des nuits claires. Les cabanes à toit de verre permettent de regarder depuis son lit.',
    viewspotDescriptions: {
      'Kaunispää fell': 'Sommet dégagé à 438 m avec un horizon à 360°, accessible par la route.',
      'Lake Inari shore (Ivalo)': 'Lac gelé avec un horizon nord ouvert, loin des lumières du village.',
      'Urho Kekkonen National Park trails': 'En raquettes ou à ski, quelques centaines de mètres dans la forêt suffisent pour l’obscurité totale.',
    },
    faq: [
      { q: 'Saariselkä ou Ivalo : où loger ?', a: 'Ivalo est la ville de l’aéroport ; Saariselkä, 25 minutes au sud, a les hôtels, les igloos de verre et les fjells. Pour les aurores, logez à Saariselkä ou dans une cabane à l’écart.' },
      { q: 'Saariselkä est-elle meilleure que Rovaniemi ?', a: 'Oui, pour deux raisons : elle est environ 200 km plus au nord, donc il faut un Kp plus bas, et elle est bien plus sombre qu’une ville de 65 000 habitants.' },
      { q: 'Quelle est la saison ?', a: 'De fin août à mi-avril. Le cœur de l’hiver a les nuits les plus longues, mais la fin de l’hiver (février-mars) est en général plus dégagée.' },
    ],
  },
  levi: {
    tagline: 'La plus grande station de ski de Finlande, avec des aurores au-dessus des pistes',
    intro:
      'Levi est une station de ski à 15 minutes de l’aéroport de Kittilä, à la latitude de Kiruna. Elle associe une station complète (ski, huskies, restaurants) à des fjells sombres et des tourbières ouvertes à quelques minutes de route ; de fin août à avril, la plupart des nuits claires apportent des aurores.',
    viewspotDescriptions: {
      'Levi fell summit': 'Le sommet de 531 m domine les lumières de la station, avec une vue dans toutes les directions.',
      'Immeljärvi lake': 'Petit lac gelé juste au sud de la station, sombre et ouvert au nord.',
      'Aakenus fell road': 'Route tranquille à travers forêt et tourbière, avec des aires d’arrêt loin de tout éclairage.',
    },
    faq: [
      { q: 'Peut-on voir les aurores depuis le village de Levi ?', a: 'Les nuits fortes, oui, mais l’éclairage des pistes noie les aurores faibles. À 5-10 minutes du centre, le contraste est bien meilleur.' },
      { q: 'Levi ou Rovaniemi ?', a: 'Levi est environ 150 km plus au nord et bien plus sombre, ses chances sont donc meilleures. Rovaniemi l’emporte pour les attractions du Père Noël et l’accès en train.' },
      { q: 'Quel Kp faut-il à Levi ?', a: 'Environ Kp 2 place l’aurore au zénith ou haut dans le ciel nord ; dès Kp 3, elle peut remplir tout le ciel.' },
    ],
  },
  whitehorse: {
    tagline: 'Aurores dans la nature sauvage du Yukon, à un vol de Vancouver',
    intro:
      'Whitehorse est la capitale du Yukon canadien, une petite ville entourée de montagnes, de lacs et d’une nature presque vide. Elle se trouve juste au sud de l’ovale auroral : une activité modérée place les lumières haut dans le ciel nord. Le climat intérieur sec garde un ciel d’hiver assez dégagé.',
    viewspotDescriptions: {
      'Fish Lake Road': 'Monte hors de la ville jusqu’à un lac gelé encerclé de montagnes, le favori des habitants.',
      'Long Lake': 'Lac sombre et accessible en bordure de ville, avec une vue au nord.',
      'Takhini Hot Springs': 'Regardez depuis les bassins chauds les nuits claires, loin des lumières de la ville.',
    },
    faq: [
      { q: 'Whitehorse ou Yellowknife ?', a: 'Yellowknife est juste sous l’ovale, plus plate et plus dégagée : ses chances brutes sont plus élevées. Whitehorse offre de plus beaux paysages (montagnes, sources chaudes) et demande un Kp un peu plus élevé, autour de 2-3.' },
      { q: 'Fait-il très froid ?', a: 'Les nuits de janvier sont souvent entre -20 °C et -30 °C. Fin août-septembre et mars sont plus doux et restent assez sombres.' },
      { q: 'Faut-il une voiture ?', a: 'C’est très utile. Les meilleurs sites sont à 10-30 minutes de la ville ; sinon, réservez une sortie guidée avec cabanes chauffées.' },
    ],
  },
};
