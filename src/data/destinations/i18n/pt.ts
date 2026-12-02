import type { DestinationL10n } from './index';

/** Prosa dos destinos em português. Nomes de pontos de observação e tempos de deslocamento ficam como estão. */
export const pt: Record<string, DestinationL10n> = {
  tromso: {
    tagline: 'A capital da aurora no Ártico',
    intro:
      'Tromsø fica diretamente sob o oval auroral, 350 km ao norte do Círculo Polar Ártico. Mesmo em noites geomagneticamente quietas, as luzes muitas vezes aparecem no zênite — a verdadeira questão aqui quase sempre são as nuvens, não o Sol.',
    viewspotDescriptions: {
      Telegrafbukta: 'Parque de praia voltado para o sul em Tromsøya, com pouca poluição luminosa, a 10 minutos do centro.',
      'Fjellheisen (Cable Car) upper station': 'Mirante a 421 m acima das luzes da cidade, com vista panorâmica dos fiordes.',
      'Kvaløya (Whale Island)': 'Paisagens de fiorde com céu escuro, longe do brilho da cidade; favorita dos fotógrafos locais.',
      Sommarøy: 'Praias de areia branca e horizonte aberto para o mar — um dos cantos escuros mais fáceis de alcançar.',
    },
    faq: [
      {
        q: 'Eu preciso de uma tempestade solar forte para ver a aurora em Tromsø?',
        a: 'Não. Tromsø fica sob o oval auroral, então até noites de Kp 1–2 produzem com regularidade shows no zênite. As nuvens são o fator limitante com muito mais frequência do que a atividade solar.',
      },
      {
        q: 'Quando é a temporada de aurora em Tromsø?',
        a: 'Aproximadamente de 10 de setembro a 10 de abril. De meados de maio ao final de julho, o sol da meia-noite deixa o céu claro demais para qualquer aurora.',
      },
      {
        q: 'Vale a pena entrar numa caçada guiada em vez de observar da cidade?',
        a: 'Em noites nubladas, sim — os guias dirigem na direção das brechas entre as nuvens, muitas vezes terra adentro rumo à fronteira finlandesa, onde o céu é estatisticamente mais limpo.',
      },
    ],
  },
  yellowknife: {
    tagline: 'As maiores chances de aurora da América do Norte',
    intro:
      'A latitude geomagnética de Yellowknife é a mais alta entre todas as cidades de aurora de fácil acesso — o oval fica sobre a cidade quase toda noite. Some a isso o interior subártico plano e seco dos Territórios do Noroeste do Canadá e o resultado são taxas de avistamento lendárias.',
    viewspotDescriptions: {
      'Aurora Village': 'Acampamento de tipis construído para isso, a nordeste da cidade, com observação em espaços aquecidos.',
      'Prelude Lake Territorial Park': 'Parque escuro à beira do lago na Ingraham Trail, favorito de quem vai por conta própria.',
      'Pilots Monument': 'Afloramento rochoso acima da Old Town para observar da cidade em noites fortes.',
    },
    faq: [
      {
        q: 'Com que frequência a aurora é visível em Yellowknife?',
        a: 'Os operadores locais citam avistamentos em mais de 90% das noites limpas de inverno numa estadia de 3 noites — o oval fica praticamente no zênite, então até Kp 0–1 produz shows.',
      },
      {
        q: 'Por que Yellowknife supera lugares mais ao norte?',
        a: 'O oval auroral é um anel em torno do polo geomagnético, não do geográfico — Yellowknife fica quase diretamente embaixo dele, enquanto boa parte do Alto Ártico está, na verdade, ao norte demais.',
      },
      {
        q: 'Outono ou inverno?',
        a: 'Duas temporadas: do final de agosto a setembro (mais ameno, lagos descongelados) e de meados de novembro ao início de abril (frio, o céu mais seco). Outubro é mais nublado durante o congelamento dos lagos.',
      },
    ],
  },
  abisko: {
    tagline: 'Estatisticamente, o céu mais limpo da zona auroral',
    intro:
      'Abisko fica na sombra de chuva das montanhas escandinavas, num microclima famoso pelo seu "buraco azul" de céu limpo. Combinado com a posição sob o oval auroral, isso lhe dá uma das maiores taxas de sucesso com auroras em todo o planeta.',
    viewspotDescriptions: {
      'Aurora Sky Station, Mount Nuolja': 'Mirante a 900 m servido por teleférico de cadeiras, acima da maior parte das nuvens e luzes restantes.',
      'Torneträsk lakeshore': 'Horizonte imenso e aberto sobre o sexto maior lago da Suécia, bem ao lado do vilarejo.',
      'Abisko canyon': 'Cânion de rio dramático como primeiro plano, a dois minutos da entrada do parque nacional.',
    },
    faq: [
      {
        q: 'Por que Abisko é considerado o melhor lugar da Europa para ver a aurora?',
        a: 'A sombra de chuva das montanhas mantém o céu limpo quando toda a costa norueguesa está encoberta, e Abisko fica sob o oval auroral, então até noites quietas (Kp 1–2) entregam.',
      },
      {
        q: 'Como eu chego lá?',
        a: 'De trem ou de carro, 1,5 h a oeste de Kiruna; o trem noturno de Estocolmo também para na Abisko Turiststation.',
      },
      {
        q: 'Eu preciso do ingresso da Sky Station para ver alguma coisa?',
        a: 'Não — a margem do lago e o cânion são excelentes e gratuitos. A Sky Station compra altitude acima das nuvens baixas e um café aquecido.',
      },
    ],
  },
  fairbanks: {
    tagline: 'O acampamento-base da aurora na América do Norte',
    intro:
      'Fairbanks fica sob o oval auroral, no interior seco do Alasca — longe das nuvens costeiras, com noites de inverno longas, frias e limpas. A Universidade do Alasca estuda a aurora aqui há mais de um século.',
    viewspotDescriptions: {
      'Cleary Summit': 'Acostamentos no alto da crista da Steese Highway, acima da névoa de gelo — o ponto de observação clássico.',
      'Murphy Dome': 'Domo de 880 m com horizonte de 360° a oeste da cidade.',
      'Chena Lakes Recreation Area': 'Vistas escuras à beira dos lagos, 25 km a sudeste; boa opção quando as colinas estão enevoadas.',
    },
    faq: [
      {
        q: 'Por que Fairbanks e não Anchorage?',
        a: 'Fairbanks está 6° de latitude mais perto do oval e fica no interior seco — mais aurora e muito menos nuvens do que na costa sul do Alasca.',
      },
      {
        q: 'Quanto frio faz na temporada de aurora?',
        a: 'As noites de janeiro têm média em torno de −25 °C e podem chegar a −40. Tours com cabanas aquecidas existem por um motivo; vista-se de acordo.',
      },
      {
        q: 'Quando é a melhor época?',
        a: 'Do final de agosto a meados de abril. Março é o favorito local — noites mais longas e amenas, céu estatisticamente mais limpo e o salto de atividade do equinócio.',
      },
    ],
  },
  lofoten: {
    tagline: 'Aurora sobre vilarejos de pescadores e picos de granito',
    intro:
      'O arquipélago de Lofoten (centrado em Svolvær) oferece os primeiros planos de aurora mais fotogênicos da Europa — cabanas rorbu vermelhas, fiordes e picos recortados. A Corrente do Golfo mantém os invernos amenos, mas também traz nuvens do Atlântico, então o momento certo importa.',
    viewspotDescriptions: {
      'Hauklandstranda beach': 'Praia ártica de areia branca com poluição luminosa zero, lugar de peregrinação para fotógrafos.',
      'Henningsvær': 'Vilarejo de pescadores icônico sobre as próprias ilhotas; passe a pé do estádio para encontrar céu escuro.',
      'Gimsøya': 'Ilha plana e aberta com horizonte de 360°, preferida para panorâmicas de aurora.',
    },
    faq: [
      {
        q: 'Lofoten é mais nublado que Tromsø?',
        a: 'Os dois são costeiros e propensos a nuvens, mas a geografia de Lofoten permite trocar de microclima dirigindo pouco — um reposicionamento de 30 minutos muitas vezes encontra uma brecha.',
      },
      {
        q: 'Por que visitar Lofoten especificamente para a aurora?',
        a: 'Pelos cenários. Nenhum outro lugar combina praias, picos alpinos e vilarejos de pescadores sob o oval — se o objetivo é fotografia, Lofoten é a escolha.',
      },
    ],
  },
  reykjavik: {
    tagline: 'Aurora sobre a terra do fogo e do gelo',
    intro:
      'Reykjavík fica logo ao sul do oval auroral, então os shows precisam de um pouco mais de atividade geomagnética do que na Noruega ártica — mas a Islândia recompensa você com cenários vulcânicos e fugas fáceis de carro para longe da luz da cidade.',
    viewspotDescriptions: {
      'Grótta lighthouse': 'O clássico dentro da cidade, na ponta da península de Seltjarnarnes, escuro na direção do mar.',
      'Þingvellir National Park': 'Vale de rifte declarado Patrimônio Mundial pela UNESCO, com poluição luminosa quase nula e cenários dramáticos.',
      'Kleifarvatn lake': 'Margens de areia negra na península de Reykjanes, muitas vezes mais limpas que a cidade.',
    },
    faq: [
      {
        q: 'Dá para ver a aurora boreal da própria Reykjavík?',
        a: 'Sim, em noites ativas (Kp 3+) — vá até Grótta ou um parque escuro. Com atividade moderada, você vai querer dirigir 30–45 minutos para sair do brilho da cidade.',
      },
      {
        q: 'Quais meses funcionam melhor na Islândia?',
        a: 'Do final de agosto a meados de abril. Setembro e março combinam estatisticamente céus escuros, clima mais ameno e o pico de atividade dos equinócios.',
      },
      {
        q: 'Por que as previsões aqui mudam tão rápido?',
        a: 'A Islândia fica bem na rota das tempestades do Atlântico Norte — os sistemas de nuvens passam rápido, e é também por isso que uma caçada flexível de carro costuma vencer a espera num ponto fixo.',
      },
    ],
  },
  rovaniemi: {
    tagline: 'A cidade do Papai Noel sob as luzes',
    intro:
      'Rovaniemi fica bem sobre o Círculo Polar Ártico, um pouco ao sul da faixa habitual do oval auroral — os shows precisam de atividade moderada (Kp 2–3), mas o clima continental da Lapônia traz noites de inverno mais limpas e calmas do que a costa norueguesa.',
    viewspotDescriptions: {
      'Arktikum beach': 'Ponto à beira do rio atrás do museu Arktikum, olhando para o norte sobre o Ounasjoki.',
      'Ounasvaara hill': 'Colina arborizada acima da cidade, com vistas abertas para o norte a partir das pistas de esqui.',
      'Vikaköngäs rapids': 'Área selvagem e escura à beira do rio, na margem da E75; favorita dos guias.',
    },
    faq: [
      {
        q: 'Rovaniemi fica ao sul demais para a aurora?',
        a: 'Não — na temporada, a média é de aurora visível mais ou menos a cada duas noites limpas, embora você precise de atividade um pouco maior (Kp 2–3) do que em Tromsø ou Abisko.',
      },
      {
        q: 'Quando eu deveria ir?',
        a: 'De setembro a março. O pleno inverno oferece noites longas e cenários nevados; setembro oferece aurora refletida em lagos ainda descongelados.',
      },
      {
        q: 'Dá para combinar com a Santa Claus Village?',
        a: 'Sim — o vilarejo fica 8 km ao norte da cidade e os arredores ficam escuros o bastante para ver aurora em noites ativas.',
      },
    ],
  },
  saariselka: {
    tagline: 'Estação de montanha perto de Ivalo, no coração da Lapônia finlandesa',
    intro:
      'Saariselkä é uma pequena estação na orla do Parque Nacional Urho Kekkonen, a 25 minutos do aeroporto de Ivalo. Fica quase tão ao norte quanto Abisko, no interior e às escuras, por isso a aurora aparece na maioria das noites limpas. As cabanas com teto de vidro permitem vê-la da cama.',
    viewspotDescriptions: {
      'Kaunispää fell': 'Cume sem árvores a 438 m com horizonte de 360°, acessível por estrada.',
      'Lake Inari shore (Ivalo)': 'Lago gelado com horizonte norte aberto, longe das luzes da cidade.',
      'Urho Kekkonen National Park trails': 'De raquetes de neve ou esquis, umas centenas de metros floresta adentro bastam para escuridão total.',
    },
    faq: [
      { q: 'Saariselkä ou Ivalo: onde ficar?', a: 'Ivalo é a vila do aeroporto; Saariselkä, 25 minutos ao sul, tem os hotéis, iglus de vidro e montanhas. Para a aurora, fique em Saariselkä ou numa cabana fora de ambas.' },
      { q: 'Saariselkä é melhor do que Rovaniemi para a aurora?', a: 'Sim, por duas razões: fica cerca de 200 km mais ao norte, por isso precisa de um Kp mais baixo, e é muito mais escura do que uma cidade de 65 000 habitantes.' },
      { q: 'Quando é a época?', a: 'Do fim de agosto a meados de abril. O auge do inverno tem as noites mais longas, mas o fim do inverno (fevereiro-março) costuma ter mais tempo limpo.' },
    ],
  },
  levi: {
    tagline: 'A maior estação de esqui da Finlândia, com aurora sobre as pistas',
    intro:
      'Levi é uma estação de esqui a 15 minutos do aeroporto de Kittilä, à latitude de Kiruna. Combina uma estação completa (esqui, huskies, restaurantes) a montanhas escuras e turfeiras abertas a poucos minutos de carro, por isso de fim de agosto a abril a maioria das noites limpas traz aurora.',
    viewspotDescriptions: {
      'Levi fell summit': 'O cume de 531 m ergue-se acima das luzes da estação, com vista em todas as direções.',
      'Immeljärvi lake': 'Pequeno lago gelado logo ao sul da estação, escuro e aberto ao norte.',
      'Aakenus fell road': 'Estrada tranquila por floresta e turfeira, com acostamentos longe de qualquer luz.',
    },
    faq: [
      { q: 'Vê-se a aurora a partir da cidade de Levi?', a: 'Em noites fortes sim, mas a iluminação das pistas apaga as auroras fracas. A 5-10 minutos do centro o contraste é muito melhor.' },
      { q: 'Levi ou Rovaniemi?', a: 'Levi fica cerca de 150 km mais ao norte e é muito mais escura, por isso as probabilidades são melhores. Rovaniemi ganha nas atrações do Papai Noel e no trem.' },
      { q: 'De que Kp preciso em Levi?', a: 'Cerca de Kp 2 põe a aurora no zênite ou alta no céu ao norte; a partir de Kp 3 pode encher o céu todo.' },
    ],
  },
  whitehorse: {
    tagline: 'Aurora na natureza selvagem do Yukon, a um voo de Vancouver',
    intro:
      'Whitehorse é a capital do Yukon canadiano, uma pequena cidade rodeada de montanhas, lagos e natureza quase vazia. Fica logo ao sul do oval auroral, por isso uma atividade moderada põe as luzes altas no céu ao norte. O clima seco do interior mantém os céus de inverno bastante limpos.',
    viewspotDescriptions: {
      'Fish Lake Road': 'Sobe da cidade até um lago gelado rodeado de montanhas, o favorito dos locais.',
      'Long Lake': 'Lago escuro e acessível na orla da cidade, com vista para o norte.',
      'Takhini Hot Springs': 'Veja a partir das piscinas quentes em noites limpas, longe das luzes da cidade.',
    },
    faq: [
      { q: 'Whitehorse ou Yellowknife?', a: 'Yellowknife está mesmo sob o oval e é mais plana e limpa, por isso as probabilidades são maiores. Whitehorse tem melhor paisagem (montanhas, águas termais) e precisa de um Kp um pouco mais alto, cerca de 2-3.' },
      { q: 'Faz muito frio?', a: 'As noites de janeiro andam muitas vezes entre -20 °C e -30 °C. Do fim de agosto a setembro e em março é mais ameno e ainda suficientemente escuro.' },
      { q: 'Preciso de carro?', a: 'Ajuda muito. Os melhores locais ficam a 10-30 minutos da cidade; caso contrário, reserve um passeio guiado com cabanas aquecidas.' },
    ],
  },
};
