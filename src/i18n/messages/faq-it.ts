import type { FaqItem } from '@/i18n/types';

/** Site-wide questions; destination-specific ones live in each destination file. */
export const SITE_FAQ_IT: FaqItem[] = [
  {
    q: "Quale indice Kp mi serve per vedere l'aurora boreale?",
    a: "Dipende interamente da dove ti trovi. Yellowknife è quasi sotto l'ovale aurorale e spesso le basta Kp 0-1; a Tromsø di solito serve Kp 1; a Reykjavík più vicino a Kp 2. Per questo il sito valuta ogni destinazione rispetto alla sua soglia invece di citare un unico numero globale: una notte di Kp \"basso\" può comunque essere una grande notte nel posto giusto.",
  },
  {
    q: 'Cosa rovina davvero la maggior parte dei viaggi a caccia di aurore?',
    a: "Le nuvole — non un Sole tranquillo. Uno spettacolo intenso sopra un cielo coperto non vale nulla, ed è per questo che il punteggio moltiplica la copertura nuvolosa nel verdetto e la nomina senza giri di parole quando è lei il problema. Se devi ricordare una cosa sola: pianifica attorno alla previsione delle nuvole, insegui gli squarci di sereno e concediti più notti.",
  },
  {
    q: 'Qual è il momento migliore della notte?',
    a: "Statisticamente l'attività raggiunge il picco nelle ore attorno alla mezzanotte magnetica locale — più o meno dalle 21:00 alle 02:00 nella maggior parte delle destinazioni — ma le sottotempeste possono scoppiare prima o dopo. Ogni pagina di destinazione divide la notte in blocchi di 3 ore, così vedi quale finestra promette di più invece di restare fuori tutta la notte.",
  },
  {
    q: "Posso vedere l'aurora con la luna piena?",
    a: "Sì. Una luna luminosa sbiadisce i dettagli deboli e riduce quanto riesci a scorgere degli spettacoli più fiochi, ma non ne nasconde mai uno forte — molte foto iconiche sono state scattate al chiaro di luna, che oltretutto illumina il paesaggio. Il punteggio cala al massimo di un quarto con la luna piena sopra l'orizzonte.",
  },
  {
    q: 'La fotocamera del mio telefono riuscirà a catturarla?',
    a: 'I telefoni moderni se la cavano sorprendentemente bene: modalità notturna, esposizione di 3-10 secondi, telefono ben appoggiato o su un piccolo treppiede. La fotocamera raccoglie più luce del tuo occhio, quindi spesso mostra verde dove tu vedi grigio — utile come rilevatore nelle notti incerte. Per i drappeggi in movimento, esposizioni più brevi conservano la struttura.',
  },
  {
    q: "Con quanto anticipo si può prevedere onestamente l'aurora?",
    a: "Le previsioni Kp dettagliate valgono circa tre giorni — il tempo che il vento solare impiega ad arrivare dopo un'eruzione. Oltre, la prospettiva a 27 giorni riflette solo la rotazione del Sole ed è una tendenza, non una promessa; questo sito etichetta quelle notti come \"stima approssimativa\" invece di fingere precisione. Nessuno al mondo può prevedere le singole sottotempeste con ore di anticipo.",
  },
  {
    q: 'È un buon anno per partire?',
    a: "Sì — il ciclo solare attuale ha toccato il massimo di recente, e la fase discendente che segue produce storicamente alcune delle tempeste più forti, con un'attività elevata che di norma dura qualche anno oltre il picco. All'interno dell'anno, le settimane attorno agli equinozi (marzo e settembre) sono le più calde dal punto di vista geomagnetico; i dati dietro le nostre probabilità mensili lo mostrano chiaramente.",
  },
  {
    q: 'Mi serve un tour guidato?',
    a: "Non per l'aurora in sé — bastano un punto buio e un po' di pazienza. Le guide si guadagnano il compenso schivando le nuvole: nelle notti incerte guidano verso qualunque squarcio mostri la previsione, a volte per ore verso l'entroterra, e conoscono i punti bui e le strade d'inverno. Se il cielo è previsto sereno, risparmia; se è variabile, una caccia batte lo stare fermi.",
  },
  {
    q: "Perché l'aurora è verde — e a volte rossa o viola?",
    a: "I colori dipendono da quale gas viene colpito e a quale quota. L'ossigeno tra 100 e 300 km brilla del verde dominante; lo stesso ossigeno molto più in alto produce un rosso profondo durante le tempeste forti; l'azoto più in basso aggiunge frange rosa-viola agli spettacoli attivi. Le fotocamere esagerano tutto: aspettati di vedere a occhio nudo colori più tenui che nelle foto.",
  },
  {
    q: 'Come vengono calcolati i punteggi di questo sito?',
    a: "Quattro fattori moltiplicati tra loro — oscurità, attività geomagnetica rispetto alla soglia locale, copertura nuvolosa e luce lunare — per ogni blocco di 3 ore della notte, con dati di NOAA, GFZ Potsdam e Open-Meteo. Niente machine learning, niente pesi nascosti; la formula completa è sulla pagina della metodologia, perché una previsione che non puoi ispezionare è solo una sensazione.",
  },
];
