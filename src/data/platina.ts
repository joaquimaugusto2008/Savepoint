import type { TrophyGuide } from "@/lib/types";

// Guias de platina escritos pela equipe do Save Point.
// RASCUNHOS: revise cada guia antes de publicar.
export const GUIAS: Record<string, TrophyGuide> = {
  "elden-ring": {
    "difficulty": 6,
    "time": "90 a 120 h",
    "playthroughs": "3 jornadas (menos com backup do save)",
    "missable": "Só os finais",
    "online": "Não",
    "requiredDifficulty": "Não há seletor de dificuldade",
    "steps": [
      "Na primeira jornada, explore com calma e colete armas, feitiços e talismãs lendários: cada grupo completo vale um troféu.",
      "Avance nas missões dos personagens que liberam finais diferentes, como a de Ranni e a de Fia.",
      "Antes do chefe final, guarde uma cópia do save (na nuvem do PS Plus ou em backup no PC) para ver outro final depois.",
      "Use o Novo Jogo+ ou o backup para os finais que faltam."
    ],
    "tips": [
      "Marque no mapa os itens lendários que já pegou para não se perder.",
      "Para chefes difíceis, use Cinzas Espirituais ou chame outros jogadores no cooperativo.",
      "Subir Vigor cedo evita muitas mortes com um golpe só."
    ]
  },
  "ghost-of-tsushima": {
    "difficulty": 3,
    "time": "40 a 50 h",
    "playthroughs": "1",
    "missable": "Nenhum",
    "online": "Não",
    "requiredDifficulty": "Qualquer",
    "steps": [
      "Termine a história principal.",
      "Complete os contos míticos, que liberam técnicas e armaduras especiais.",
      "Pegue os coletáveis: santuários, fontes termais, haicais e treinos de bambu.",
      "Vença todos os duelos e libere os acampamentos mongóis."
    ],
    "tips": [
      "Siga o vento e os pássaros dourados: eles levam a segredos.",
      "As fontes termais aumentam sua vida máxima, e o bambu aumenta a Determinação.",
      "No pós-jogo nada é perdido, então foque na história primeiro."
    ]
  },
  "marvels-spider-man-2": {
    "difficulty": 2,
    "time": "25 a 30 h",
    "playthroughs": "1",
    "missable": "Nenhum",
    "online": "Não",
    "requiredDifficulty": "Qualquer",
    "steps": [
      "Termine a história.",
      "Complete as atividades de cada bairro no mapa.",
      "Recolha os coletáveis e conclua as missões secundárias.",
      "Compre as melhorias de habilidades e trajes que faltarem."
    ],
    "tips": [
      "Use as asas de teia nos túneis de vento para atravessar a cidade bem rápido.",
      "Troque entre Peter e Miles para fazer as atividades exclusivas de cada um.",
      "Tudo continua disponível depois do final."
    ]
  },
  "resident-evil-4": {
    "difficulty": 6,
    "time": "40 a 60 h",
    "playthroughs": "Várias",
    "missable": "Nenhum",
    "online": "Não",
    "requiredDifficulty": "Profissional (a mais alta)",
    "steps": [
      "Termine a primeira vez no Padrão para conhecer o mapa e os chefes.",
      "Cumpra os pedidos do Mercador e colete tesouros para comprar melhorias.",
      "Libere e compre armas de munição infinita.",
      "Faça a jogada no Profissional e os desafios restantes."
    ],
    "tips": [
      "O lança-foguetes de munição infinita, comprado do Mercador, facilita muito o Profissional.",
      "Use o Novo Jogo+ para manter armas e melhorias.",
      "Aprenda a aparar golpes com a faca: ele salva em lutas difíceis."
    ]
  },
  "god-of-war-ragnarok": {
    "difficulty": 3,
    "time": "45 a 60 h",
    "playthroughs": "1",
    "missable": "Nenhum",
    "online": "Não",
    "requiredDifficulty": "Qualquer",
    "steps": [
      "Termine a história principal.",
      "Explore os nove reinos e complete os Favores.",
      "Pegue os coletáveis de cada reino.",
      "Enfrente os chefes opcionais do pós-jogo."
    ],
    "tips": [
      "Deixe os chefes opcionais para o pós-jogo, quando seu equipamento estiver melhor.",
      "A dificuldade não afeta os troféus: jogue na que for mais divertida.",
      "Use o mapa para ver os coletáveis que faltam em cada área."
    ]
  },
  "cyberpunk-2077": {
    "difficulty": 3,
    "time": "60 a 80 h",
    "playthroughs": "1, com saves antes do final",
    "missable": "Os finais",
    "online": "Não",
    "requiredDifficulty": "Qualquer",
    "steps": [
      "Faça as missões principais e as dos personagens próximos de V.",
      "Complete os contratos e trabalhos de Night City.",
      "Antes do ponto sem volta, crie um save manual.",
      "Volte a esse save para ver os outros finais."
    ],
    "tips": [
      "O jogo avisa quando você chega ao ponto sem volta: salve ali.",
      "Missões de personagens liberam finais extras, então não as pule.",
      "Foque em uma build (atributos) para ficar forte mais rápido."
    ]
  },
  "hogwarts-legacy": {
    "difficulty": 2,
    "time": "50 a 60 h",
    "playthroughs": "1",
    "missable": "Nenhum",
    "online": "Não",
    "requiredDifficulty": "Qualquer",
    "steps": [
      "Termine a história.",
      "Complete as missões secundárias e as de relacionamento com os colegas.",
      "Colete as páginas do Guia de Campo pelo castelo e pelo mapa.",
      "Faça os desafios de Merlin e as provas de exploração."
    ],
    "tips": [
      "Use Revelio sempre: ele mostra páginas e segredos próximos.",
      "Os desafios de Merlin aumentam seu inventário.",
      "Nada é perdido depois do final."
    ]
  },
  "hollow-knight": {
    "difficulty": 9,
    "time": "60 a 100 h",
    "playthroughs": "3 ou mais",
    "missable": "Nenhum",
    "online": "Não",
    "requiredDifficulty": "Modo Alma de Aço (morte permanente)",
    "steps": [
      "Na primeira jornada, busque 100% de conclusão e os finais.",
      "Em outro save, termine o jogo em menos de 5 horas.",
      "Faça o modo Alma de Aço, em que morrer apaga o save.",
      "Complete os desafios do Panteão."
    ],
    "tips": [
      "Treine a rota rápida antes de tentar a speedrun.",
      "No Alma de Aço, use os amuletos mais seguros e evite riscos desnecessários.",
      "Os desafios mais difíceis exigem muita prática: vá com calma."
    ]
  }
};
