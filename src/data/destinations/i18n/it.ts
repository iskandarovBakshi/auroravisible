import type { DestinationL10n } from './index';

/** Italian destination prose. Viewspot names and travel times stay as-is. */
export const it: Record<string, DestinationL10n> = {
  tromso: {
    tagline: "La capitale artica dell'aurora",
    intro:
      "Tromsø si trova esattamente sotto l'ovale aurorale, 350 km a nord del Circolo Polare Artico. Anche nelle notti geomagneticamente tranquille le luci compaiono spesso allo zenit — la vera incognita qui sono quasi sempre le nuvole, non il Sole.",
    viewspotDescriptions: {
      Telegrafbukta: 'Parco sulla spiaggia esposto a sud sulla Tromsøya, con poco inquinamento luminoso, a 10 minuti dal centro.',
      'Fjellheisen (Cable Car) upper station': 'Punto panoramico a 421 m sopra le luci della città, con vista sui fiordi.',
      'Kvaløya (Whale Island)': 'Paesaggi di fiordo dal cielo buio, lontani dal bagliore urbano; il preferito dei fotografi locali.',
      Sommarøy: "Spiagge di sabbia bianca e orizzonte aperto sul mare: uno dei punti bui più facili da raggiungere.",
    },
    faq: [
      { q: "Mi serve una forte tempesta solare per vedere l'aurora a Tromsø?", a: "No. Tromsø si trova sotto l'ovale aurorale, quindi anche le notti di Kp 1-2 producono regolarmente spettacoli allo zenit. Le nuvole sono il fattore limitante molto più spesso dell'attività solare." },
      { q: "Quando va in scena la stagione dell'aurora a Tromsø?", a: 'Più o meno dal 10 settembre al 10 aprile. Da metà maggio a fine luglio il sole di mezzanotte rende il cielo troppo luminoso per qualsiasi aurora.' },
      { q: 'Vale la pena unirsi a una caccia guidata invece di guardare dalla città?', a: "Nelle notti nuvolose sì — le guide guidano verso gli squarci tra le nuvole, spesso verso l'entroterra in direzione del confine finlandese, dove il cielo è statisticamente più sereno." },
    ],
  },
  yellowknife: {
    tagline: 'Le probabilità di aurora più alte del Nordamerica',
    intro:
      "La latitudine geomagnetica di Yellowknife è la più alta tra tutte le città dell'aurora facili da raggiungere — l'ovale sta sopra la testa quasi ogni notte. Aggiungi l'interno subartico piatto e secco dei Territori del Nord-Ovest canadesi e ottieni tassi di avvistamento leggendari.",
    viewspotDescriptions: {
      'Aurora Village': 'Campo di tepee costruito apposta a nord-est della città, con osservazione in spazi riscaldati.',
      'Prelude Lake Territorial Park': "Parco buio in riva al lago lungo l'Ingraham Trail, un classico per chi va in autonomia.",
      'Pilots Monument': 'Sperone roccioso sopra Old Town per osservare dalla città nelle notti forti.',
    },
    faq: [
      { q: "Con che frequenza si vede l'aurora a Yellowknife?", a: "Gli operatori locali citano avvistamenti in oltre il 90% delle notti invernali serene su un soggiorno di tre notti — l'ovale è praticamente allo zenit, quindi anche Kp 0-1 produce spettacoli." },
      { q: 'Perché Yellowknife batte luoghi più a nord?', a: "L'ovale aurorale è un anello attorno al polo geomagnetico, non a quello geografico — Yellowknife si trova quasi esattamente sotto di esso, mentre buona parte dell'Alto Artico è in realtà troppo a nord." },
      { q: 'Autunno o inverno?', a: 'Due stagioni: da fine agosto a settembre (più mite, laghi non ghiacciati) e da metà novembre a inizio aprile (freddo, il cielo più secco). Ottobre è più nuvoloso mentre i laghi ghiacciano.' },
    ],
  },
  abisko: {
    tagline: 'Statisticamente, il cielo più sereno della zona aurorale',
    intro:
      "Abisko si trova sottovento rispetto alle montagne scandinave, in un microclima famoso per il suo \"buco blu\" di cielo sereno. Combinato con la posizione sotto l'ovale aurorale, le regala uno dei tassi di successo più alti del pianeta.",
    viewspotDescriptions: {
      'Aurora Sky Station, Mount Nuolja': 'Punto panoramico a 900 m servito da seggiovia, sopra quasi tutte le nuvole e le luci rimaste.',
      'Torneträsk lakeshore': 'Orizzonte immenso e aperto sul sesto lago più grande della Svezia, proprio accanto al villaggio.',
      'Abisko canyon': "Spettacolare canyon fluviale a due minuti dall'ingresso del parco nazionale.",
    },
    faq: [
      { q: "Perché Abisko è considerato il miglior posto d'Europa per l'aurora?", a: "La sua ombra pluviometrica dietro le montagne tiene il cielo sereno quando tutta la costa norvegese è coperta, e si trova sotto l'ovale aurorale, quindi anche le notti tranquille (Kp 1-2) mantengono la promessa." },
      { q: 'Come ci si arriva?', a: 'In treno o in auto, 1,5 h a ovest di Kiruna; anche il treno notturno da Stoccolma ferma ad Abisko Turiststation.' },
      { q: 'Mi serve il biglietto della Sky Station per vedere qualcosa?', a: 'No — la riva del lago e il canyon sono eccellenti e gratuiti. La Sky Station ti compra quota sopra le nuvole basse e un caffè riscaldato.' },
    ],
  },
  fairbanks: {
    tagline: "Il campo base dell'aurora in Nordamerica",
    intro:
      "Fairbanks si trova sotto l'ovale aurorale, nell'interno secco dell'Alaska — lontano dalle nuvole costiere, con notti invernali lunghe, fredde e serene. L'Università dell'Alaska studia qui l'aurora da oltre un secolo.",
    viewspotDescriptions: {
      'Cleary Summit': 'Piazzole in cresta lungo la Steese Highway, sopra la nebbia ghiacciata: il punto di osservazione classico.',
      'Murphy Dome': 'Cupola di 880 m con orizzonte a 360° a ovest della città.',
      'Chena Lakes Recreation Area': 'Viste buie in riva ai laghi 25 km a sud-est, una buona scelta quando le colline sono in foschia.',
    },
    faq: [
      { q: 'Perché Fairbanks e non Anchorage?', a: "Fairbanks è 6° di latitudine più vicina all'ovale e si trova nell'interno secco: più aurore e molte meno nuvole rispetto alla costa meridionale dell'Alaska." },
      { q: 'Quanto fa freddo in stagione aurorale?', a: 'Le notti di gennaio hanno una media di circa −25 °C e possono toccare i −40. I tour con capanne riscaldate esistono per un motivo; vestiti di conseguenza.' },
      { q: 'Qual è il periodo migliore?', a: "Da fine agosto a metà aprile. Marzo è il preferito dei locali — notti più lunghe e miti, cieli statisticamente più sereni e il rimbalzo di attività dell'equinozio." },
    ],
  },
  lofoten: {
    tagline: 'Aurore su villaggi di pescatori e cime di granito',
    intro:
      "L'arcipelago delle Lofoten (con Svolvær al centro) offre gli scenari aurorali più fotogenici d'Europa — capanne rorbu rosse, fiordi e picchi frastagliati. La Corrente del Golfo addolcisce gli inverni ma porta anche le nuvole atlantiche, quindi il tempismo conta.",
    viewspotDescriptions: {
      'Hauklandstranda beach': 'Spiaggia artica di sabbia bianca senza alcun inquinamento luminoso, meta di pellegrinaggio per i fotografi.',
      'Henningsvær': 'Iconico villaggio di pescatori sui suoi isolotti; supera lo stadio a piedi e trovi cielo buio.',
      'Gimsøya': 'Isola piatta e aperta con orizzonte a 360°, prediletta per i panorami aurorali.',
    },
    faq: [
      { q: 'Le Lofoten sono più nuvolose di Tromsø?', a: 'Entrambe sono costiere e soggette alle nuvole, ma la geografia delle Lofoten ti permette di cambiare microclima in fretta — uno spostamento di 30 minuti in auto trova spesso uno squarcio.' },
      { q: 'Perché andare proprio alle Lofoten per le aurore?', a: "Per gli scenari. Nessun altro posto combina spiagge, cime alpine e villaggi di pescatori sotto l'ovale — se l'obiettivo è la fotografia, le Lofoten sono la scelta giusta." },
    ],
  },
  reykjavik: {
    tagline: 'Aurore sulla terra del fuoco e del ghiaccio',
    intro:
      "Reykjavík si trova appena a sud dell'ovale aurorale, quindi gli spettacoli richiedono un po' più di attività geomagnetica rispetto alla Norvegia artica — ma l'Islanda ti ripaga con scenari vulcanici e facili fughe in auto lontano dalla luce urbana.",
    viewspotDescriptions: {
      'Grótta lighthouse': 'Il classico punto in città, sulla punta della penisola di Seltjarnarnes, buio verso il mare.',
      'Þingvellir National Park': 'Valle di rift patrimonio UNESCO, con inquinamento luminoso quasi nullo e scenari spettacolari.',
      'Kleifarvatn lake': 'Rive di sabbia nera sulla penisola di Reykjanes, spesso più serene della città.',
    },
    faq: [
      { q: "Posso vedere l'aurora boreale da Reykjavík stessa?", a: 'Sì, nelle notti attive (Kp 3+) — vai a Grótta o in un parco buio. Con attività moderata conviene guidare 30-45 minuti fuori dal bagliore urbano.' },
      { q: 'Quali mesi funzionano meglio in Islanda?', a: "Da fine agosto a metà aprile. Settembre e marzo combinano statisticamente cieli bui, clima più mite e il picco di attività dell'equinozio." },
      { q: 'Perché qui le previsioni cambiano così in fretta?', a: "L'Islanda è in piena traiettoria delle perturbazioni nordatlantiche — i sistemi nuvolosi transitano rapidamente, ed è anche per questo che una caccia flessibile in auto batte spesso l'attesa in un punto fisso." },
    ],
  },
  rovaniemi: {
    tagline: 'La città di Babbo Natale sotto le luci',
    intro:
      "Rovaniemi si trova esattamente sul Circolo Polare Artico, un po' a sud della fascia abituale dell'ovale aurorale — gli spettacoli richiedono attività moderata (Kp 2-3), ma il clima continentale della Lapponia porta notti invernali più serene e calme della costa norvegese.",
    viewspotDescriptions: {
      'Arktikum beach': "Angolo in riva al fiume dietro il museo Arktikum, con vista a nord sull'Ounasjoki.",
      'Ounasvaara hill': 'Collina boscosa sopra la città, con viste aperte a nord dalle piste da sci.',
      'Vikaköngäs rapids': 'Zona selvaggia e buia in riva al fiume lungo la E75, una favorita delle guide.',
    },
    faq: [
      { q: "Rovaniemi è troppo a sud per l'aurora?", a: "No — in stagione offre in media un'aurora visibile più o meno una notte serena su due, anche se serve un'attività un po' più alta (Kp 2-3) che a Tromsø o Abisko." },
      { q: 'Quando dovrei andare?', a: "Da settembre a marzo. Il pieno inverno offre notti lunghe e scenari innevati; settembre, aurore riflesse nei laghi non ancora ghiacciati." },
      { q: 'Posso combinarla con il Santa Claus Village?', a: 'Sì — il villaggio è 8 km a nord della città e i suoi dintorni diventano abbastanza bui da mostrare aurore nelle notti attive.' },
    ],
  },
  saariselka: {
    tagline: 'Località sui fjell vicino a Ivalo, nel cuore della Lapponia finlandese',
    intro:
      'Saariselkä è una piccola località ai margini del Parco Nazionale Urho Kekkonen, a 25 minuti dall’aeroporto di Ivalo. È a nord quasi quanto Abisko, nell’entroterra e al buio, quindi l’aurora compare nella maggior parte delle notti serene. Le baite con tetto di vetro permettono di guardarla dal letto.',
    viewspotDescriptions: {
      'Kaunispää fell': 'Cima senza alberi a 438 m con orizzonte a 360°, raggiungibile in auto.',
      'Lake Inari shore (Ivalo)': 'Lago ghiacciato con orizzonte nord aperto, lontano dalle luci del paese.',
      'Urho Kekkonen National Park trails': 'Con racchette o sci, poche centinaia di metri nel bosco bastano per il buio totale.',
    },
    faq: [
      { q: 'Saariselkä o Ivalo: dove dormire?', a: 'Ivalo è il paese dell’aeroporto; Saariselkä, 25 minuti a sud, ha gli hotel, gli igloo di vetro e i fjell. Per l’aurora, dormi a Saariselkä o in una baita fuori da entrambi.' },
      { q: 'Saariselkä è meglio di Rovaniemi per l’aurora?', a: 'Sì, per due motivi: è circa 200 km più a nord, quindi serve un Kp più basso, ed è molto più buia di una città di 65.000 abitanti.' },
      { q: 'Quando è la stagione?', a: 'Da fine agosto a metà aprile. Il cuore dell’inverno ha le notti più lunghe, ma il tardo inverno (febbraio-marzo) di solito è più sereno.' },
    ],
  },
  levi: {
    tagline: 'La più grande stazione sciistica della Finlandia, con l’aurora sopra le piste',
    intro:
      'Levi è una stazione sciistica a 15 minuti dall’aeroporto di Kittilä, alla latitudine di Kiruna. Unisce una località completa (sci, husky, ristoranti) a fjell bui e torbiere aperte a pochi minuti d’auto: da fine agosto ad aprile, la maggior parte delle notti serene porta un po’ di aurora.',
    viewspotDescriptions: {
      'Levi fell summit': 'La cima di 531 m domina le luci della località, con vista in ogni direzione.',
      'Immeljärvi lake': 'Piccolo lago ghiacciato appena a sud della località, buio e aperto a nord.',
      'Aakenus fell road': 'Strada tranquilla tra bosco e torbiera, con piazzole lontane da ogni luce.',
    },
    faq: [
      { q: 'Si vede l’aurora dal paese di Levi?', a: 'Nelle notti forti sì, ma l’illuminazione delle piste cancella le aurore deboli. A 5-10 minuti dal centro il contrasto è molto migliore.' },
      { q: 'Levi o Rovaniemi?', a: 'Levi è circa 150 km più a nord e molto più buia, quindi le probabilità sono migliori. Rovaniemi vince per le attrazioni di Babbo Natale e il treno.' },
      { q: 'Che Kp serve a Levi?', a: 'Circa Kp 2 porta l’aurora allo zenit o alta nel cielo a nord; da Kp 3 può riempire tutto il cielo.' },
    ],
  },
  whitehorse: {
    tagline: 'Aurora nella natura selvaggia dello Yukon, a un volo da Vancouver',
    intro:
      'Whitehorse è la capitale dello Yukon canadese, una piccola città circondata da montagne, laghi e natura quasi deserta. Si trova appena a sud dell’ovale aurorale, quindi un’attività moderata porta le luci in alto nel cielo a nord. Il clima secco dell’interno mantiene il cielo invernale piuttosto sereno.',
    viewspotDescriptions: {
      'Fish Lake Road': 'Sale dalla città fino a un lago ghiacciato circondato da montagne, il preferito della gente del posto.',
      'Long Lake': 'Lago buio e accessibile ai margini della città, con vista a nord.',
      'Takhini Hot Springs': 'Guarda dalle vasche calde nelle notti serene, lontano dalle luci della città.',
    },
    faq: [
      { q: 'Whitehorse o Yellowknife?', a: 'Yellowknife è proprio sotto l’ovale ed è più piatta e serena, quindi le probabilità sono più alte. Whitehorse ha paesaggi migliori (montagne, sorgenti calde) e serve un Kp un po’ più alto, circa 2-3.' },
      { q: 'Quanto fa freddo?', a: 'Le notti di gennaio sono spesso tra -20 °C e -30 °C. Da fine agosto a settembre e a marzo è più mite e comunque abbastanza buio.' },
      { q: 'Serve un’auto?', a: 'Aiuta molto. I posti migliori sono a 10-30 minuti dalla città; altrimenti prenota un tour guidato con baite riscaldate.' },
    ],
  },
};
