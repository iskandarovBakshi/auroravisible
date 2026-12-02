import type { ScoreGuideCopy } from '../guideBands';

export const pt: ScoreGuideCopy = {
  heading: 'O que fazer com o índice',
  intro: 'O número mostra a chance. Aqui está o que fazer com ela.',
  bands: {
    go: {
      range: '8–10',
      title: 'Saia agora',
      body: 'Esteja lá fora dentro de uma hora. Afaste-se das luzes da cidade, dê 15 minutos para os olhos se acostumarem e olhe para o norte. Celular no modo noturno, com exposição de uns 3 segundos.',
    },
    'head-out': {
      range: '6–8',
      title: 'Pé na estrada',
      body: 'Boas chances. Chegue a um lugar escuro antes de começar o melhor horário e vista-se para uma longa espera.',
    },
    ready: {
      range: '4–6',
      title: 'Fique a postos',
      body: 'É possível. Deixe as botas perto da porta e confira de novo em uma hora. A atividade vem em surtos.',
    },
    glance: {
      range: '2–4',
      title: 'Dê uma olhada',
      body: 'Chance remota. Vale espiar pela janela no melhor horário, mas não vale uma longa viagem de carro.',
    },
    rest: {
      range: '0–2',
      title: 'Descanse',
      body: 'Hoje não. Confira as próximas sete noites para achar uma melhor.',
    },
  },
  reasonsHeading: 'Quando algo atrapalha a noite',
  reasons: {
    sky: {
      title: 'Nuvens',
      body: 'Corra atrás de uma brecha. Consulte um mapa de nuvens e dirija até o trecho mais limpo. Cinquenta quilômetros podem mudar a noite.',
    },
    darkness: {
      title: 'Falta escuridão',
      body: 'A época clara está perto demais, ou a janela escura é curta. Não há o que fazer esta noite. Mire numa fase mais escura da temporada.',
    },
    geomagnetic: {
      title: 'Sol quieto',
      body: 'Espere. A atividade pode aumentar em poucas horas, e as melhores chances costumam vir perto da meia-noite local.',
    },
    moon: {
      title: 'Lua brilhante',
      body: 'Uma aurora forte aparece mesmo assim. Fique de costas para a lua e deixe a luz dela iluminar a paisagem nas suas fotos.',
    },
  },
  tonightChip: 'Esta noite',
};
