import type { ScoreGuideCopy } from '../guideBands';

export const it: ScoreGuideCopy = {
  heading: 'Cosa fare con il punteggio',
  intro: 'Il numero ti dice quanto è probabile. Ecco cosa farne.',
  bands: {
    go: {
      range: '8–10',
      title: 'Esci ora',
      body: 'Esci entro un’ora. Lasciati alle spalle le luci del paese, dai agli occhi 15 minuti per abituarsi e guarda a nord. Telefono in modalità notte, esposizione di circa 3 secondi.',
    },
    'head-out': {
      range: '6–8',
      title: 'Mettiti in marcia',
      body: 'Buone probabilità. Raggiungi un posto buio prima che inizi il momento migliore e vestiti per una lunga attesa.',
    },
    ready: {
      range: '4–6',
      title: 'Tieniti pronto',
      body: 'Possibile. Tieni gli scarponi vicino alla porta e ricontrolla tra un’ora. L’attività arriva a ondate.',
    },
    glance: {
      range: '2–4',
      title: 'Dai un’occhiata',
      body: 'Poco probabile. Nel momento migliore vale un’occhiata dalla finestra, non un lungo viaggio in auto.',
    },
    rest: {
      range: '0–2',
      title: 'Riposati',
      body: 'Non stanotte. Controlla le prossime sette notti per trovarne una migliore.',
    },
  },
  reasonsHeading: 'Quando qualcosa frena la notte',
  reasons: {
    sky: {
      title: 'Nuvole',
      body: 'Cerca uno squarcio. Guarda una mappa delle nuvole e guida verso la zona più serena. 50 km possono cambiare la notte.',
    },
    darkness: {
      title: 'Non abbastanza buio',
      body: 'Troppo vicino alla stagione chiara, oppure la finestra di buio è breve. Stanotte non c’è niente da fare. Punta a un periodo più buio della stagione.',
    },
    geomagnetic: {
      title: 'Sole tranquillo',
      body: 'Aspetta. L’attività può risvegliarsi nel giro di poche ore, e le probabilità migliori arrivano di solito intorno alla mezzanotte locale.',
    },
    moon: {
      title: 'Luna luminosa',
      body: 'Un’aurora forte si vede comunque. Volta le spalle alla luna e lascia che la sua luce illumini il paesaggio nelle tue foto.',
    },
  },
  tonightChip: 'Stanotte',
};
