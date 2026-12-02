import type { FaqItem } from '@/i18n/types';

/** Perguntas gerais do site; as específicas de cada destino vivem no arquivo do destino. */
export const SITE_FAQ_PT: FaqItem[] = [
  {
    q: 'Qual índice Kp eu preciso para ver a aurora boreal?',
    a: 'Depende inteiramente de onde você está. Yellowknife fica quase embaixo do oval auroral e muitas vezes basta Kp 0–1; Tromsø normalmente pede Kp 1; Reykjavík, algo mais perto de Kp 2. É por isso que este site pontua cada destino contra o próprio limiar em vez de citar um número global — uma noite de Kp "baixo" ainda pode ser uma grande noite no lugar certo.',
  },
  {
    q: 'O que realmente arruína a maioria das viagens de aurora?',
    a: 'As nuvens — não um Sol quieto. Um show intenso acima de um céu encoberto não vale nada, e é por isso que o índice daqui multiplica a nebulosidade no veredito e a nomeia sem rodeios quando ela é o problema. Se for para lembrar de uma coisa só: planeje em torno da previsão de nuvens, persiga as aberturas e dê a si mesmo várias noites.',
  },
  {
    q: 'Qual horário da noite é o melhor?',
    a: 'Estatisticamente, a atividade atinge o pico nas horas em torno da meia-noite magnética local — mais ou menos das 21:00 às 02:00 na maioria dos destinos —, mas as subtempestades podem explodir antes ou depois. Cada página de destino divide a noite em blocos de 3 horas para você ver qual janela parece mais forte, em vez de passar a noite inteira do lado de fora.',
  },
  {
    q: 'Dá para ver a aurora com lua cheia?',
    a: 'Sim. Uma lua brilhante ofusca os detalhes fracos e encurta o quanto você enxerga dos shows mais tímidos, mas nunca bloqueia um forte — muitas fotos icônicas foram feitas sob o luar, que ainda por cima ilumina a paisagem. O índice cai no máximo um quarto com lua cheia acima do horizonte.',
  },
  {
    q: 'A câmera do meu celular vai captar a aurora?',
    a: 'Os celulares modernos se saem surpreendentemente bem: modo noturno, exposição de 3–10 segundos, aparelho bem apoiado ou num tripé pequeno. A câmera capta mais luz do que o seu olho, então muitas vezes mostra verde onde você vê cinza — útil como detector em noites duvidosas. Para cortinas em movimento, exposições mais curtas preservam a estrutura.',
  },
  {
    q: 'Com quanta antecedência dá para prever a aurora honestamente?',
    a: 'As previsões Kp detalhadas valem por cerca de três dias — o tempo que o vento solar leva para chegar depois de o Sol mostrar as cartas. Além disso, o panorama de 27 dias só reflete a rotação do Sol e é uma tendência, não uma promessa; este site rotula essas noites como "estimativa aproximada" em vez de fingir precisão. Ninguém na Terra consegue prever subtempestades individuais com horas de antecedência.',
  },
  {
    q: 'Este é um bom ano para ir?',
    a: 'Sim — o ciclo solar atual passou do máximo há pouco, e a fase de declínio que vem a seguir produz historicamente algumas das tempestades mais fortes, com atividade elevada que costuma durar alguns anos além do pico. Dentro de qualquer ano, as semanas em torno dos equinócios (março e setembro) são as geomagneticamente mais quentes; os registros por trás das nossas probabilidades mensais mostram isso com clareza.',
  },
  {
    q: 'Eu preciso de um tour guiado?',
    a: 'Para a aurora em si, não — um lugar escuro e paciência funcionam. Onde os guias ganham o dinheiro deles é na caça às aberturas: em noites duvidosas, eles dirigem na direção de qualquer brecha que a previsão mostre, às vezes horas terra adentro, e conhecem os pontos escuros e as estradas no inverno. Se a previsão é de céu limpo, economize; se está instável, uma caçada vence ficar parado.',
  },
  {
    q: 'Por que a aurora é verde — e às vezes vermelha ou roxa?',
    a: 'As cores vêm de qual gás é atingido e em que altitude. O oxigênio entre 100 e 300 km brilha no verde dominante; o mesmo oxigênio muito mais alto produz vermelho profundo durante tempestades fortes; o nitrogênio mais abaixo acrescenta franjas rosa-arroxeadas aos shows ativos. As câmeras exageram tudo isso — espere ver a olho nu cores mais suaves do que nas fotos.',
  },
  {
    q: 'Como os índices deste site são calculados?',
    a: 'Quatro fatores multiplicados — escuridão, atividade geomagnética contra o limiar local, nebulosidade e luar — por bloco de 3 horas da noite, com dados da NOAA, do GFZ Potsdam e do Open-Meteo. Sem aprendizado de máquina, sem pesos ocultos; a fórmula completa está na página de metodologia, porque uma previsão que você não pode inspecionar é só achismo.',
  },
];
