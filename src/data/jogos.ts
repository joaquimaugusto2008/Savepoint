import type { LocalGame } from "@/lib/types";

// Dados próprios do Save Point, em português.
// Quando a RAWG está configurada, estes textos substituem os da RAWG (que vêm em inglês)
// para os jogos com o mesmo slug. Sem a RAWG, o site usa só esta lista (modo de exemplo).
export const JOGOS: LocalGame[] = [
  {
    "slug": "grand-theft-auto-vi",
    "name": "Grand Theft Auto VI",
    "summary": "A série volta a Vice City, agora no estado fictício de Leonida, inspirado na Flórida. Pela primeira vez a história tem dois protagonistas desde o início: o casal Lucia e Jason, que entra no crime depois que um golpe simples dá errado.",
    "style": "Ação em mundo aberto para um jogador, com dois protagonistas, cidades, pântanos e praias para explorar. Ainda não tem modo online.",
    "year": 2026,
    "genres": [
      "Ação e aventura",
      "Mundo aberto"
    ],
    "platforms": [
      "ps5",
      "xsx"
    ],
    "developer": "Rockstar Games",
    "publisher": "Rockstar Games",
    "characters": [
      {
        "name": "Lucia Caminos",
        "description": "Protagonista recém-saída da prisão"
      },
      {
        "name": "Jason Duval",
        "description": "Parceiro de Lucia no crime"
      },
      {
        "name": "Leonida",
        "description": "Estado fictício onde fica Vice City"
      }
    ],
    "hue": [
      330,
      280
    ],
    "isNew": true,
    "officialSite": "https://www.rockstargames.com/VI"
  },
  {
    "slug": "elden-ring",
    "name": "Elden Ring",
    "summary": "Você explora as Terras Intermédias, um mundo aberto enorme e sombrio, em busca dos fragmentos do Anel Prístino. O combate é difícil e recompensa paciência, e a exploração é livre desde o começo.",
    "style": "RPG de ação desafiador, com chefes marcantes e liberdade total para explorar a cavalo.",
    "year": 2022,
    "genres": [
      "RPG de ação",
      "Mundo aberto"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "xsx",
      "xone",
      "pc"
    ],
    "developer": "FromSoftware",
    "publisher": "Bandai Namco",
    "characters": [
      {
        "name": "Maculado",
        "description": "O protagonista criado por você"
      },
      {
        "name": "Melina",
        "description": "Guia que oferece ajuda na jornada"
      },
      {
        "name": "Ranni",
        "description": "Feiticeira com planos próprios"
      },
      {
        "name": "Malenia",
        "description": "Uma das chefes mais temidas"
      }
    ],
    "hue": [
      18,
      60
    ]
  },
  {
    "slug": "cyberpunk-2077",
    "name": "Cyberpunk 2077",
    "summary": "Em Night City, uma metrópole dominada por corporações, você vive V, um mercenário com um chip no cérebro que guarda a consciência de uma lenda do rock. A história muda conforme suas escolhas.",
    "style": "RPG em primeira pessoa com muitas escolhas, implantes cibernéticos e várias formas de resolver cada missão.",
    "year": 2020,
    "genres": [
      "RPG",
      "Mundo aberto",
      "Ficção científica"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "xsx",
      "xone",
      "pc",
      "switch"
    ],
    "developer": "CD Projekt Red",
    "publisher": "CD Projekt",
    "characters": [
      {
        "name": "V",
        "description": "Mercenário controlado por você"
      },
      {
        "name": "Johnny Silverhand",
        "description": "Roqueiro rebelde que vive na sua cabeça"
      },
      {
        "name": "Judy Álvarez",
        "description": "Especialista em tecnologia de memórias"
      },
      {
        "name": "Panam Palmer",
        "description": "Nômade das terras áridas"
      }
    ],
    "hue": [
      330,
      20
    ]
  },
  {
    "slug": "red-dead-redemption-2",
    "name": "Red Dead Redemption 2",
    "summary": "Em 1899, a gangue de Dutch van der Linde foge pelo interior dos Estados Unidos enquanto o Velho Oeste chega ao fim. Uma história longa sobre lealdade, com um mundo cheio de detalhes.",
    "style": "Aventura em terceira pessoa com ritmo calmo, caça, cavalgadas e tiroteios.",
    "year": 2018,
    "genres": [
      "Ação e aventura",
      "Mundo aberto",
      "Faroeste"
    ],
    "platforms": [
      "ps4",
      "xone",
      "pc"
    ],
    "developer": "Rockstar Games",
    "publisher": "Rockstar Games",
    "characters": [
      {
        "name": "Arthur Morgan",
        "description": "Pistoleiro e protagonista"
      },
      {
        "name": "Dutch van der Linde",
        "description": "Líder carismático da gangue"
      },
      {
        "name": "John Marston",
        "description": "Membro da gangue com família"
      },
      {
        "name": "Sadie Adler",
        "description": "Viúva que se torna caçadora"
      }
    ],
    "hue": [
      10,
      40
    ]
  },
  {
    "slug": "the-witcher-3-wild-hunt",
    "name": "The Witcher 3: Wild Hunt",
    "summary": "Geralt de Rívia, um caçador de monstros, procura sua filha adotiva Ciri, perseguida pela misteriosa Caçada Selvagem. Cada missão secundária tem cara de história principal.",
    "style": "RPG de fantasia sombria com escolhas morais, alquimia e combate com espada e magia.",
    "year": 2015,
    "genres": [
      "RPG",
      "Mundo aberto",
      "Fantasia"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "xsx",
      "xone",
      "pc",
      "switch"
    ],
    "developer": "CD Projekt Red",
    "publisher": "CD Projekt",
    "characters": [
      {
        "name": "Geralt de Rívia",
        "description": "Bruxo caçador de monstros"
      },
      {
        "name": "Ciri",
        "description": "Jovem com poderes raros"
      },
      {
        "name": "Yennefer",
        "description": "Feiticeira poderosa"
      },
      {
        "name": "Triss Merigold",
        "description": "Feiticeira e velha amiga"
      }
    ],
    "hue": [
      0,
      45
    ]
  },
  {
    "slug": "baldurs-gate-3",
    "name": "Baldur's Gate 3",
    "summary": "Uma larva de devorador de mentes foi colocada na sua cabeça, e você precisa encontrar a cura antes de se transformar. Baseado em Dungeons & Dragons, com combates por turnos e liberdade enorme.",
    "style": "RPG com combate tático por turnos, diálogos longos e cooperativo para até 4 pessoas.",
    "year": 2023,
    "genres": [
      "RPG",
      "Estratégia por turnos",
      "Fantasia"
    ],
    "platforms": [
      "ps5",
      "xsx",
      "pc"
    ],
    "developer": "Larian Studios",
    "publisher": "Larian Studios",
    "characters": [
      {
        "name": "Shadowheart",
        "description": "Clériga cheia de segredos"
      },
      {
        "name": "Astarion",
        "description": "Vampiro irônico e imprevisível"
      },
      {
        "name": "Karlach",
        "description": "Guerreira com um coração infernal"
      },
      {
        "name": "Lae'zel",
        "description": "Guerreira githyanki orgulhosa"
      }
    ],
    "hue": [
      270,
      35
    ]
  },
  {
    "slug": "god-of-war-ragnarok",
    "name": "God of War Ragnarök",
    "summary": "Kratos e seu filho Atreus enfrentam o fim do mundo previsto pela mitologia nórdica, viajando pelos nove reinos enquanto deuses como Thor e Odin os caçam.",
    "style": "Ação em terceira pessoa com combate pesado, quebra-cabeças e foco na relação entre pai e filho.",
    "year": 2022,
    "genres": [
      "Ação e aventura",
      "Mitologia nórdica"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "pc"
    ],
    "developer": "Santa Monica Studio",
    "publisher": "Sony",
    "characters": [
      {
        "name": "Kratos",
        "description": "Ex-deus da guerra"
      },
      {
        "name": "Atreus",
        "description": "Filho de Kratos"
      },
      {
        "name": "Freya",
        "description": "Deusa em busca de vingança"
      },
      {
        "name": "Odin",
        "description": "O manipulador pai de todos"
      }
    ],
    "hue": [
      200,
      70
    ]
  },
  {
    "slug": "forza-horizon-5",
    "name": "Forza Horizon 5",
    "summary": "Um festival de corrida em mundo aberto ambientado no México, com vulcões, desertos, praias e cidades. Centenas de carros reais e corridas que mudam de clima e estação.",
    "style": "Corrida arcade acessível, com muitos eventos, multiplayer online e personalização de carros.",
    "year": 2021,
    "genres": [
      "Corrida",
      "Mundo aberto"
    ],
    "platforms": [
      "xsx",
      "xone",
      "pc",
      "ps5"
    ],
    "developer": "Playground Games",
    "publisher": "Xbox Game Studios",
    "characters": [
      {
        "name": "Festival Horizon",
        "description": "O evento que move todo o jogo"
      },
      {
        "name": "México",
        "description": "Mapa com vários biomas"
      },
      {
        "name": "Carros",
        "description": "Centenas de modelos licenciados"
      }
    ],
    "charactersTitle": "Destaques",
    "hue": [
      170,
      85
    ]
  },
  {
    "slug": "black-myth-wukong",
    "name": "Black Myth: Wukong",
    "summary": "Inspirado no clássico chinês Jornada ao Oeste, você controla o Predestinado, um guerreiro macaco que enfrenta criaturas e deuses em cenários impressionantes.",
    "style": "Ação com bastão, transformações e lutas contra chefes enormes e criativos.",
    "year": 2024,
    "genres": [
      "RPG de ação",
      "Mitologia chinesa"
    ],
    "platforms": [
      "ps5",
      "xsx",
      "pc"
    ],
    "developer": "Game Science",
    "publisher": "Game Science",
    "characters": [
      {
        "name": "O Predestinado",
        "description": "Guerreiro macaco controlado por você"
      },
      {
        "name": "Zhu Bajie",
        "description": "Companheiro meio porco"
      },
      {
        "name": "Erlang Shen",
        "description": "Divindade guerreira"
      }
    ],
    "hue": [
      35,
      25
    ]
  },
  {
    "slug": "minecraft",
    "name": "Minecraft",
    "summary": "Um mundo infinito feito de blocos onde você constrói o que quiser, sobrevive à noite e explora cavernas. Funciona tanto como jogo criativo quanto como aventura com amigos.",
    "style": "Sandbox de construção e sobrevivência, ótimo para todas as idades e para jogar em servidores.",
    "year": 2011,
    "genres": [
      "Sandbox",
      "Sobrevivência"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "xsx",
      "xone",
      "pc",
      "switch"
    ],
    "developer": "Mojang Studios",
    "publisher": "Microsoft",
    "characters": [
      {
        "name": "Steve e Alex",
        "description": "Personagens padrão do jogador"
      },
      {
        "name": "Creeper",
        "description": "O monstro explosivo mais famoso"
      },
      {
        "name": "Ender Dragon",
        "description": "O chefe final do jogo"
      }
    ],
    "hue": [
      100,
      55
    ]
  },
  {
    "slug": "hollow-knight",
    "name": "Hollow Knight",
    "summary": "Você explora Hallownest, um reino de insetos em ruínas, desenhado à mão. O mapa é interligado e cheio de segredos, e o desafio é alto.",
    "style": "Plataforma 2D com exploração, chefes difíceis e uma trilha sonora marcante.",
    "year": 2017,
    "genres": [
      "Metroidvania",
      "Plataforma",
      "Indie"
    ],
    "platforms": [
      "ps4",
      "xone",
      "pc",
      "switch"
    ],
    "developer": "Team Cherry",
    "publisher": "Team Cherry",
    "characters": [
      {
        "name": "O Cavaleiro",
        "description": "Pequeno guerreiro silencioso"
      },
      {
        "name": "Hornet",
        "description": "Protetora ágil de Hallownest"
      },
      {
        "name": "Quirrel",
        "description": "Viajante curioso"
      }
    ],
    "hue": [
      230,
      30
    ]
  },
  {
    "slug": "grand-theft-auto-v",
    "name": "Grand Theft Auto V",
    "summary": "Em Los Santos, três criminosos bem diferentes se juntam para uma série de grandes assaltos. Inclui o GTA Online, um modo multiplayer que continua recebendo conteúdo.",
    "style": "Ação em mundo aberto com três protagonistas, direção, tiroteios e muita sátira.",
    "year": 2013,
    "genres": [
      "Ação e aventura",
      "Mundo aberto"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "xsx",
      "xone",
      "pc"
    ],
    "developer": "Rockstar North",
    "publisher": "Rockstar Games",
    "characters": [
      {
        "name": "Michael",
        "description": "Ex-assaltante aposentado"
      },
      {
        "name": "Franklin",
        "description": "Jovem querendo subir na vida"
      },
      {
        "name": "Trevor",
        "description": "Imprevisível e explosivo"
      }
    ],
    "hue": [
      130,
      75
    ]
  },
  {
    "slug": "fortnite",
    "name": "Fortnite",
    "summary": "Cem jogadores caem numa ilha e lutam até sobrar um, construindo estruturas no meio da batalha. Também tem modos sem construção e milhares de mapas criados pela comunidade.",
    "style": "Battle royale gratuito, colorido, com temporadas e eventos ao vivo.",
    "year": 2017,
    "genres": [
      "Battle royale",
      "Gratuito"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "xsx",
      "xone",
      "pc",
      "switch"
    ],
    "developer": "Epic Games",
    "publisher": "Epic Games",
    "characters": [
      {
        "name": "Jonesy",
        "description": "O personagem clássico"
      },
      {
        "name": "Peely",
        "description": "A banana mais famosa do jogo"
      },
      {
        "name": "Skins",
        "description": "Centenas de visuais colecionáveis"
      }
    ],
    "charactersTitle": "Destaques",
    "hue": [
      285,
      45
    ],
    "free": true
  },
  {
    "slug": "marvels-spider-man-2",
    "name": "Marvel's Spider-Man 2",
    "summary": "Peter Parker e Miles Morales dividem o uniforme numa Nova York maior, enfrentando Kraven, o Caçador, e a ameaça do simbionte Venom. Dá para alternar entre os dois heróis a qualquer momento.",
    "style": "Ação em mundo aberto com balanço de teia muito rápido, combate acrobático e história cinematográfica.",
    "year": 2023,
    "genres": [
      "Ação e aventura",
      "Super-heróis"
    ],
    "platforms": [
      "ps5",
      "pc"
    ],
    "developer": "Insomniac Games",
    "publisher": "Sony",
    "characters": [
      {
        "name": "Peter Parker",
        "description": "O Homem-Aranha original"
      },
      {
        "name": "Miles Morales",
        "description": "O segundo Homem-Aranha"
      },
      {
        "name": "Venom",
        "description": "Simbionte que ameaça a cidade"
      },
      {
        "name": "Kraven",
        "description": "Caçador em busca de um desafio"
      }
    ],
    "hue": [
      355,
      225
    ]
  },
  {
    "slug": "hogwarts-legacy",
    "name": "Hogwarts Legacy",
    "summary": "No século XIX, você é um aluno que entra em Hogwarts já no quinto ano e descobre um poder antigo. Explore o castelo, Hogsmeade e as Terras Altas com feitiços e vassoura.",
    "style": "RPG de ação com magia, exploração e criação de personagem, ambientado no mundo bruxo.",
    "year": 2023,
    "genres": [
      "RPG de ação",
      "Mundo aberto",
      "Fantasia"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "xsx",
      "xone",
      "pc",
      "switch"
    ],
    "developer": "Avalanche Software",
    "publisher": "Warner Bros. Games",
    "characters": [
      {
        "name": "Protagonista",
        "description": "Aluno criado por você"
      },
      {
        "name": "Professora Fig",
        "description": "Mentora na jornada"
      },
      {
        "name": "Sebastian Sallow",
        "description": "Colega da Sonserina"
      },
      {
        "name": "Ranrok",
        "description": "Duende líder de uma rebelião"
      }
    ],
    "hue": [
      40,
      230
    ]
  },
  {
    "slug": "resident-evil-4",
    "name": "Resident Evil 4",
    "summary": "Remake do clássico de 2005. O agente Leon S. Kennedy viaja a um vilarejo isolado na Europa para resgatar a filha do presidente e encontra moradores tomados por um parasita.",
    "style": "Terror e ação em terceira pessoa, com munição limitada, inventário em maleta e muita tensão.",
    "year": 2023,
    "genres": [
      "Terror",
      "Ação"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "xsx",
      "pc"
    ],
    "developer": "Capcom",
    "publisher": "Capcom",
    "characters": [
      {
        "name": "Leon S. Kennedy",
        "description": "Agente especial do governo"
      },
      {
        "name": "Ashley Graham",
        "description": "Filha do presidente"
      },
      {
        "name": "Ada Wong",
        "description": "Espiã misteriosa"
      },
      {
        "name": "Luis Serra",
        "description": "Pesquisador que ajuda Leon"
      }
    ],
    "hue": [
      10,
      0
    ]
  },
  {
    "slug": "ghost-of-tsushima",
    "name": "Ghost of Tsushima",
    "summary": "Em 1274, o samurai Jin Sakai defende a ilha de Tsushima da invasão mongol e precisa decidir entre a honra dos samurais e os métodos furtivos de um fantasma.",
    "style": "Aventura em mundo aberto com duelos de espada, furtividade e paisagens muito bonitas.",
    "year": 2020,
    "genres": [
      "Ação e aventura",
      "Mundo aberto",
      "Samurai"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "pc"
    ],
    "developer": "Sucker Punch",
    "publisher": "Sony",
    "characters": [
      {
        "name": "Jin Sakai",
        "description": "Samurai protagonista"
      },
      {
        "name": "Yuna",
        "description": "Ladra que se torna aliada"
      },
      {
        "name": "Lorde Shimura",
        "description": "Tio de Jin e governador"
      },
      {
        "name": "Khotun Khan",
        "description": "Líder da invasão mongol"
      }
    ],
    "hue": [
      0,
      40
    ]
  },
  {
    "slug": "stardew-valley",
    "name": "Stardew Valley",
    "summary": "Você herda a fazenda do avô e deixa a cidade grande para cultivar, criar animais, pescar, explorar minas e fazer amizade com os moradores de Pelican Town.",
    "style": "Simulação calma e viciante, com cooperativo para até 4 pessoas. Roda em quase qualquer PC.",
    "year": 2016,
    "genres": [
      "Simulação de fazenda",
      "Indie"
    ],
    "platforms": [
      "ps5",
      "ps4",
      "xsx",
      "xone",
      "pc",
      "switch"
    ],
    "developer": "ConcernedApe",
    "publisher": "ConcernedApe",
    "characters": [
      {
        "name": "Fazendeiro",
        "description": "Personagem criado por você"
      },
      {
        "name": "Pelican Town",
        "description": "A cidade e seus moradores"
      },
      {
        "name": "Junimos",
        "description": "Espíritos da floresta"
      }
    ],
    "charactersTitle": "Destaques",
    "hue": [
      95,
      140
    ]
  }
];
