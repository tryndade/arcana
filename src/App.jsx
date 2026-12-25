
import { useState, useEffect } from 'react'
import './App.css'




const categories = [
  {
    number: '01',
    name: 'Mitologias',
    description: 'Deuses, criaturas, lendas e cosmogonias de diferentes povos.',
    icon: '☼',
    intro: 'Conheça os mitos, divindades e narrativas que explicavam o mundo para antigas civilizações.',
    artwork: 'Cornelis van Haarlem · A Queda dos Titãs',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Titanernes%20fald.jpg?width=1200',
    topics: ['Mitologia grega', 'Mitologia nórdica', 'Mitologia egípcia', 'Mitologia romana', 'Mitologia japonesa', 'Mitologias indígenas']
  },
  {
    number: '02',
    name: 'História',
    description: 'Civilizações, impérios, revoluções e acontecimentos.',
    icon: '⌛',
    intro: 'Viaje por acontecimentos, sociedades e transformações que construíram o mundo.',
    artwork: 'Francisco de Goya · O 3 de Maio de 1808',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tres_de_Mayo_by_Goya.jpg?width=1200',
    topics: ['Antiguidade', 'Idade Média', 'Idade Moderna', 'Idade Contemporânea', 'Civilizações antigas', 'Revoluções']
  },
  {
    number: '03',
    name: 'Religiões',
    description: 'Crenças, divindades, símbolos e tradições espirituais.',
    icon: '✧',
    intro: 'Explore diferentes formas pelas quais a humanidade buscou compreender a existência e o sagrado.',
    artwork: 'Michelangelo · A Criação de Adão',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Creation_of_Adam_Michelangelo.jpg?width=1200',
    topics: ['Cristianismo', 'Islamismo', 'Hinduísmo', 'Budismo', 'Judaísmo', 'Religiões africanas']
  },
  {
    number: '04',
    name: 'Filosofia',
    description: 'Uma jornada pelas ideias que transformaram a maneira como entendemos o mundo.',
    icon: '◈',
    intro: 'Da origem do pensamento filosófico às grandes questões da existência humana.',
    artwork: 'Rafael · A Escola de Atenas',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%20School%20of%20Athens.jpg?width=1200',
    topics: ['A origem da Filosofia', 'Filosofias pelo mundo', 'Pensadores', 'Filosofia antiga', 'Filosofia medieval', 'Filosofia moderna', 'Filosofia contemporânea', 'Grandes questões humanas', 'Correntes filosóficas']
  },
  {
    number: '05',
    name: 'Personalidades',
    description: 'A vida e o legado de figuras que marcaram o mundo.',
    icon: '♙',
    intro: 'Conheça pessoas que transformaram a história, a cultura, a ciência e o pensamento.',
    artwork: 'Rembrandt · Autorretrato',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rembrandt_self_portrait.jpg?width=1200',
    topics: ['Filósofos', 'Cientistas', 'Artistas', 'Líderes históricos', 'Escritores', 'Revolucionários']
  },
  {
    number: '06',
    name: 'Ciências',
    description: 'Descobertas, teorias e os mistérios do universo.',
    icon: '⚗',
    intro: 'Explore o universo, os fenômenos naturais e também a história dos sistemas simbólicos que a humanidade construiu para interpretar o céu.',
    artwork: 'Cartografia celeste · Mapa histórico',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Celestial_map_01.jpg?width=1200',
    topics: ['Astrologia', 'Astronomia', 'Zodíaco e os 12 signos', 'Planetas e seus significados', 'Casas astrológicas', 'Aspectos planetários', 'Como interpretar um mapa astral', 'História da astrologia', 'Astrologias pelo mundo', 'Constelações', 'Lua e ciclos', 'Biologia', 'Física', 'Química', 'Psicologia', 'Evolução']
  }
]




const characters = [
  {
    id: 'caos',
    name: 'Caos',
    parents: [],
    epithet: 'A origem primordial',
    type: 'ENTIDADE PRIMORDIAL',
    description: 'Na Teogonia de Hesíodo, Caos é a primeira realidade a surgir. Representa uma condição primordial anterior à organização do cosmos.',
    origin: 'O princípio da cosmogonia grega.',
    attributes: 'Origem, vazio primordial e separação.',
    descendants: ['erebo', 'nyx'],
    relatedEvents: ['O Caos primordial']
  },
  {
    id: 'gaia',
    name: 'Gaia',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/1650_Gaia_Bodemuseum_Inv._8290_anagoria.jpg',
    imageAlt: 'Representação artística de Gaia',
    parents: [],
    epithet: 'A personificação da Terra',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Gaia representa a própria Terra. Uma das primeiras entidades a surgir, torna-se origem de importantes gerações de divindades e criaturas.',
    origin: 'Surge após Caos na Teogonia de Hesíodo.',
    attributes: 'Terra, fertilidade, criação e maternidade.',
    descendants: ['urano', 'Montanhas', 'ponto', 'Titãs'],
    relatedEvents: ['O Caos primordial', 'O nascimento dos Titãs']
  },

  {
    id: 'urano',
    name: 'Urano',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mythology%EF%BC%9AUranus_by_Karl_Friedrich_Schinkel%2C_c1845.jpg',
    imageAlt: 'Representação artística de Urano',
    parents: ['gaia'],
    epithet: 'A personificação do Céu',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Urano representa o céu e nasce de Gaia. Torna-se companheiro de Gaia e pai de importantes gerações de divindades, incluindo os Titãs.',
    origin: 'Nasce de Gaia, segundo a Teogonia de Hesíodo.',
    attributes: 'Céu, criação e origem dos Titãs.',
    descendants: ['Titãs', 'Ciclopes', 'Hecatônquiros'],
    relatedEvents: ['O surgimento de Gaia', 'O nascimento dos Titãs']
  },
  {
    id: 'ponto',
    name: 'Ponto',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Triton_and_Nereid,_Greek_mythology.jpg',
    imageAlt: 'Gravura clássica de divindades marinhas',
    parents: ['gaia'],
    epithet: 'A personificação do Mar',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Ponto representa o mar primordial. Surge de Gaia e participa das primeiras gerações de entidades da mitologia grega.',
    origin: 'Nasce de Gaia, segundo a Teogonia de Hesíodo.',
    attributes: 'Mar, águas primordiais e origem de criaturas marinhas.',
    descendants: ['Nereu', 'Fórcis', 'Ceto', 'Taumante', 'Euríbia'],
    relatedEvents: ['O surgimento de Gaia']
  },

  {
    id: 'cronos',
    name: 'Cronos',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cronos_%28Saturnus%29._-_Engravings_on_Wood.jpg',
    imageAlt: 'Gravura histórica de Cronos, publicada em 1882',
    parents: ['gaia', 'urano'],
    epithet: 'O senhor dos Titãs',
    type: 'TITÃ',
    description: 'Cronos é um dos Titãs, filho de Gaia e Urano. Lidera a revolta contra o pai e assume o domínio do cosmos. Temendo uma profecia, devora os próprios filhos.',
    origin: 'Filho de Gaia e Urano.',
    attributes: 'Poder, tempo, sucessão divina e destronamento.',
    descendants: ['zeus', 'poseidon', 'hades', 'hera', 'demeter', 'hestia'],
    relatedEvents: ['O reinado de Cronos', 'A Titanomaquia']
  },
  {
    id: 'reia',
    name: 'Reia',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Greek_goddess_Rhea,_published_in_1878.jpg',
    imageAlt: 'Gravura clássica da titânide Reia',
    parents: ['gaia', 'urano'],
    epithet: 'A mãe dos deuses olímpicos',
    type: 'TITÃ',
    description: 'Reia é uma Titânide, irmã e esposa de Cronos. Para impedir que todos os seus filhos sejam devorados, esconde Zeus e entrega a Cronos uma pedra enrolada em tecidos.',
    origin: 'Filha de Gaia e Urano.',
    attributes: 'Maternidade, proteção e continuidade divina.',
    descendants: ['zeus', 'poseidon', 'hades', 'hera', 'demeter', 'hestia'],
    relatedEvents: ['O reinado de Cronos', 'A Titanomaquia']
  },

  {
    id: 'zeus',
    name: 'Zeus',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zeus,_the_father_of_the_Greek_gods.jpg',
    imageAlt: 'Gravura clássica representando Zeus',
    parents: ['cronos', 'reia'],
    epithet: 'O senhor do Olimpo',
    type: 'DEUS OLÍMPICO',
    description: 'Zeus lidera a revolta contra Cronos, derrota os Titãs e assume o domínio dos céus e do cosmos. Torna-se o principal deus do panteão olímpico.',
    origin: 'Filho de Cronos e Reia.',
    attributes: 'Céu, trovão, justiça e autoridade divina.',
    descendants: [],
    relatedEvents: ['O reinado de Cronos', 'A Titanomaquia', 'A ascensão dos olímpicos']
  },
  {
    id: 'poseidon',
    name: 'Poseidon',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Poseidon_(Neptune),_the_Greek_god_of_the_sea.jpg',
    imageAlt: 'Gravura histórica de Poseidon',
    parents: ['cronos', 'reia'],
    epithet: 'O senhor dos mares',
    type: 'DEUS OLÍMPICO',
    description: 'Poseidon é um dos filhos de Cronos e Reia. Após a vitória sobre os Titãs, recebe o domínio dos mares.',
    origin: 'Filho de Cronos e Reia.',
    attributes: 'Mares, terremotos e cavalos.',
    descendants: [],
    relatedEvents: ['O reinado de Cronos', 'A Titanomaquia', 'A ascensão dos olímpicos']
  },
  {
    id: 'hades',
    name: 'Hades',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hades.jpg',
    imageAlt: 'Hades, deus grego do submundo, em uma pintura do século XVI',
    parents: ['cronos', 'reia'],
    epithet: 'O senhor do mundo dos mortos',
    type: 'DEUS OLÍMPICO',
    description: 'Hades é um dos filhos de Cronos e Reia. Após a vitória contra os Titãs, passa a governar o mundo dos mortos.',
    origin: 'Filho de Cronos e Reia.',
    attributes: 'Mundo dos mortos, riquezas subterrâneas e submundo.',
    descendants: [],
    relatedEvents: ['O reinado de Cronos', 'A Titanomaquia', 'A ascensão dos olímpicos']
  },
  {
    id: 'hera',
    name: 'Hera',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Greek_goddess_Hera_(Juno).jpg',
    imageAlt: 'Gravura histórica de Hera',
    parents: ['cronos', 'reia'],
    epithet: 'A rainha do Olimpo',
    type: 'DEUSA OLÍMPICA',
    description: 'Hera é filha de Cronos e Reia, irmã e esposa de Zeus. Está associada ao casamento, à família e à realeza divina.',
    origin: 'Filha de Cronos e Reia.',
    attributes: 'Casamento, família e realeza.',
    descendants: [],
    relatedEvents: ['O reinado de Cronos', 'A ascensão dos olímpicos']
  },
  {
    id: 'demeter',
    name: 'Deméter',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Demeter_-_Greek_goddess_of_the_harvest.jpg',
    imageAlt: 'Gravura histórica de Deméter',
    parents: ['cronos', 'reia'],
    epithet: 'A deusa da agricultura',
    type: 'DEUSA OLÍMPICA',
    description: 'Deméter é filha de Cronos e Reia. Governa os ciclos da agricultura, a fertilidade da terra e as colheitas.',
    origin: 'Filha de Cronos e Reia.',
    attributes: 'Agricultura, colheitas e fertilidade.',
    descendants: [],
    relatedEvents: ['O reinado de Cronos', 'A ascensão dos olímpicos']
  },
  {
    id: 'hestia',
    name: 'Héstia',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hestia_-_Greek_goddess_of_the_hearth_and_the_domesticity.jpg',
    imageAlt: 'Gravura clássica da deusa Héstia',
    parents: ['cronos', 'reia'],
    epithet: 'A guardiã do lar',
    type: 'DEUSA OLÍMPICA',
    description: 'Héstia é filha de Cronos e Reia. Representa o fogo sagrado, o lar e a vida doméstica.',
    origin: 'Filha de Cronos e Reia.',
    attributes: 'Lar, família e fogo sagrado.',
    descendants: [],
    relatedEvents: ['O reinado de Cronos', 'A ascensão dos olímpicos']
  },

  {
    id: 'tartaro',
    name: 'Tártaro',
    parents: [],
    epithet: 'As profundezas do cosmos',
    type: 'ENTIDADE PRIMORDIAL',
    description: 'Tártaro é uma das primeiras entidades primordiais e representa uma região profunda do cosmos, que posteriormente se torna o lugar de aprisionamento de seres divinos.',
    origin: 'Surge entre as primeiras entidades da cosmogonia.',
    attributes: 'Profundidade, escuridão e submundo.',
    descendants: [],
    relatedEvents: ['O Caos primordial', 'A Titanomaquia']
  },
  {
    id: 'eros',
    name: 'Eros',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Eros._%28Greek_mythology_systematized%29.png',
    imageAlt: 'Gravura histórica de Eros, publicada em 1880',
    parents: [],
    epithet: 'A força primordial de união',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Na Teogonia, Eros é uma força primordial que representa atração e união, fundamental para a geração e continuidade da vida.',
    origin: 'Surge entre as primeiras entidades do cosmos.',
    attributes: 'Amor, atração, união e geração.',
    descendants: [],
    relatedEvents: ['O Caos primordial']
  },
  {
    id: 'nyx',
    name: 'Nix',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Night_and_Her_Children_Aither_and_Hemera_(Hesiod,_Theogony)_MET_DP836158.jpg',
    imageAlt: 'Nix com seus filhos Éter e Hemera',
    parents: ['caos'],
    siblings: ['erebo'],
    epithet: 'A personificação da Noite',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Nix é a personificação da Noite. Uma entidade poderosa e misteriosa, associada a diversas forças e aspectos da existência.',
    origin: 'Nasce de Caos, segundo Hesíodo.',
    attributes: 'Noite, escuridão e mistério.',
    descendants: ['eter', 'hemera', 'hipnos', 'tanatos'],
    relatedEvents: ['O Caos primordial']
  },
  {
    id: 'erebo',
    name: 'Érebo',
    parents: ['caos'],
    siblings: ['nyx'],
    epithet: 'A personificação da Escuridão',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Érebo representa a escuridão profunda. É uma das entidades que surgem de Caos na narrativa de Hesíodo.',
    origin: 'Nasce de Caos.',
    attributes: 'Escuridão e trevas primordiais.',

    descendants: ['eter', 'hemera'],
    relatedEvents: ['O Caos primordial']
  },
  {
    id: 'eter',
    name: 'Éter',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Night_and_Her_Children_Aither_and_Hemera_(Hesiod,_Theogony)_MET_DP836158.jpg',
    imageAlt: 'Éter representado na obra Night and Her Children',
    parents: ['nyx', 'erebo'],
    siblings: ['hemera'],
    epithet: 'A personificação da luz celestial',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Éter representa a luz pura e brilhante das regiões superiores do céu, associada ao espaço onde os deuses habitam.',
    origin: 'Filho de Nix e Érebo.',
    attributes: 'Luz celestial, brilho e atmosfera divina.',
    descendants: [],
    relatedEvents: ['O Caos primordial']
  },
  {
    id: 'hemera',
    name: 'Hemera',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Night_and_Her_Children_Aither_and_Hemera_(Hesiod,_Theogony)_MET_DP836158.jpg',
    imageAlt: 'Hemera representada na obra Night and Her Children',
    parents: ['nyx', 'erebo'],
    siblings: ['eter'],
    epithet: 'A personificação do Dia',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Hemera personifica o Dia e representa a claridade que sucede a escuridão da noite.',
    origin: 'Filha de Nix e Érebo.',
    attributes: 'Dia, claridade e renovação.',
    descendants: [],
    relatedEvents: ['O Caos primordial']
  },
  {
    id: 'hipnos',
    name: 'Hipnos',
    parents: ['nyx'],
    siblings: ['tanatos'],
    epithet: 'A personificação do Sono',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Hipnos é a personificação do Sono, uma divindade associada ao repouso e aos sonhos.',
    origin: 'Filho de Nix.',
    attributes: 'Sono, repouso e sonhos.',
    descendants: [],
    relatedEvents: ['O Caos primordial']
  },
  {
    id: 'tanatos',
    name: 'Tânatos',
    parents: ['nyx'],
    siblings: ['hipnos'],
    epithet: 'A personificação da Morte',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Tânatos personifica a morte, especialmente seu aspecto inevitável e natural.',
    origin: 'Filho de Nix.',
    attributes: 'Morte, mortalidade e fim da vida.',
    descendants: [],
    relatedEvents: ['O Caos primordial']
  },
  {
    id: 'perseu',
    name: 'Perseu',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Perseus%20killing%20Medusa.jpg',
    imageAlt: 'Perseu enfrentando Medusa',
    parents: ['zeus', 'Dânae'],
    siblings: [],
    epithet: 'O herói que derrotou Medusa',
    type: 'HERÓI GREGO',
    description: 'Perseu é um dos grandes heróis da mitologia grega. Filho de Zeus e da mortal Dânae, tornou-se conhecido por derrotar Medusa, uma das três Górgonas.',
    origin: 'Filho de Zeus e Dânae. Sua história começa em Argos, onde seu avô, Acrísio, tenta evitar uma profecia sobre sua própria morte.',
    attributes: 'Coragem, astúcia, proteção divina e heroísmo.',
    descendants: [],
    relatedEvents: ['O nascimento dos grandes heróis']
  },
  {
    id: 'hercules',
    name: 'Hércules (Héracles)',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Statue_of_the_Farnese_Hercules.jpg',
    imageAlt: 'Escultura de Hércules Farnese',
    parents: ['zeus', 'Alcmena'],
    siblings: [],
    epithet: 'O maior dos heróis gregos',
    type: 'HERÓI GREGO',
    description: 'Hércules, conhecido na tradição grega como Héracles, é um dos heróis mais famosos da mitologia. Filho de Zeus e da mortal Alcmena, ficou conhecido por sua força extraordinária e pela realização dos Doze Trabalhos.',
    origin: 'Filho de Zeus e Alcmena. Desde o nascimento, sua vida foi marcada pela perseguição de Hera, esposa de Zeus.',
    attributes: 'Força, coragem, resistência e superação.',
    descendants: [],
    relatedEvents: ['O nascimento dos grandes heróis']
    },
  {
    id: 'teseu',
    name: 'Teseu',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Theseus_slaying_the_Minotaur.jpg',
    imageAlt: 'Teseu enfrentando o Minotauro em uma representação artística',
    parents: ['Egeu', 'Etra'],
    siblings: [],
    epithet: 'O herói do labirinto',
    type: 'HERÓI GREGO',
    description: 'Teseu é um dos grandes heróis da mitologia grega. Ficou conhecido por entrar no Labirinto de Creta e derrotar o Minotauro, criatura que habitava suas profundezas.',
    origin: 'Filho de Egeu e Etra, embora algumas tradições também o apresentem como filho de Poseidon.',
    attributes: 'Coragem, inteligência, liderança e heroísmo.',
    descendants: [],
    relatedEvents: ['O nascimento dos grandes heróis']
  
  },
  {
    id: 'aquiles',
    name: 'Aquiles',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Achilles_and_Penthesilea.jpg',
    imageAlt: 'Representação artística de Aquiles na mitologia grega',
    parents: ['peleu', 'tétis'],
    siblings: [],
    epithet: 'O maior guerreiro grego',
    type: 'HERÓI GREGO',
    description: 'Aquiles é um dos principais heróis da mitologia grega. Conhecido por sua força e habilidade em combate, teve papel decisivo na Guerra de Troia e ficou marcado por sua ira, seu orgulho e seu destino trágico.',
    origin: 'Filho de Peleu, rei dos mirmidões, e Tétis, uma ninfa marinha.',
    attributes: 'Força, coragem, habilidade em combate, orgulho e honra.',
    descendants: ['neoptolemo'],
    relatedEvents: ['A Guerra de Troia']
  
  },
  {
    id: 'heitor',
    name: 'Heitor',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hector_Astyanax_MN_Jatta.jpg',
    imageAlt: 'Heitor com Andrômaca e Astíanax em uma cerâmica grega antiga',
    parents: ['priamo', 'hecuba'],
    siblings: ['paris'],
    epithet: 'O defensor de Troia',
    type: 'HERÓI TROIANO',
    description: 'Heitor foi o maior guerreiro de Troia e principal defensor de sua cidade durante a guerra contra os gregos. Filho do rei Príamo, destacou-se por sua coragem, responsabilidade e lealdade à família e à pátria.',
    origin: 'Filho de Príamo, rei de Troia, e Hécuba. Era marido de Andrômaca e pai de Astíanax.',
    attributes: 'Coragem, honra, lealdade, liderança e senso de dever.',
    descendants: ['astianax'],
    relatedEvents: ['A Guerra de Troia']
  
  },
  {
    id: 'helena',
    name: 'Helena',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Paris_and_Helena.jpg',
    imageAlt: 'Páris e Helena em uma pintura de Jacques-Louis David',
    parents: ['zeus', 'leda'],
    siblings: ['castor', 'polideuces', 'clitemnestra'],
    epithet: 'A mulher mais bela do mundo',
    type: 'FIGURA MITOLÓGICA',
    description: 'Helena é uma das figuras mais conhecidas da mitologia grega. Sua união com Páris de Troia desencadeou uma série de acontecimentos que levaram à Guerra de Troia.',
    origin: 'Filha de Zeus e Leda em uma das versões mais conhecidas do mito. Era esposa de Menelau, rei de Esparta.',
    attributes: 'Beleza, influência, desejo e destino.',
    descendants: ['hermione'],
    relatedEvents: ['A Guerra de Troia']
  
  },
  {
    id: 'paris',
    name: 'Páris',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Heimarmene_Painter_ARV_1173_1_Erotes_-_Paris_falling_in_love_with_Helena_(03).jpg',
    imageAlt: 'Páris e Helena representados em uma antiga cerâmica grega',
    parents: ['priamo', 'hecuba'],
    siblings: ['heitor'],
    epithet: 'O príncipe que escolheu Afrodite',
    type: 'HERÓI TROIANO',
    description: 'Páris foi um príncipe de Troia cuja escolha de Afrodite como a mais bela das deusas lhe rendeu a promessa do amor de Helena. Sua relação com ela contribuiu para desencadear a Guerra de Troia.',
    origin: 'Filho do rei Príamo e de Hécuba. Antes de seu nascimento, uma profecia anunciou que ele seria responsável pela ruína de Troia.',
    attributes: 'Beleza, habilidade com o arco, desejo e impulsividade.',
    descendants: [],
    relatedEvents: ['A Guerra de Troia']
  
  },
  {
    id: 'agamemnon',
    name: 'Agamêmnon',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mask_of_Agamemnon.jpg',
    imageAlt: 'Máscara funerária conhecida como Máscara de Agamêmnon',
    parents: ['atreu', 'aerope'],
    siblings: ['menelau'],
    epithet: 'O comandante dos exércitos gregos',
    type: 'REI GREGO',
    description: 'Agamêmnon foi rei de Micenas e líder da expedição grega durante a Guerra de Troia. Sua autoridade e seus conflitos com outros guerreiros, especialmente Aquiles, tiveram grande importância na narrativa da guerra.',
    origin: 'Filho de Atreu e Aérope. Era irmão de Menelau e marido de Clitemnestra.',
    attributes: 'Autoridade, liderança, ambição, orgulho e poder.',
    descendants: ['orestes'],
    relatedEvents: ['A Guerra de Troia']
  
  },
  {
    id: 'odisseu',
    name: 'Odisseu',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ulysses_resists_the_songs_of_the_Sirens,_AD_50-75.jpg',
    imageAlt: 'Odisseu amarrado ao mastro diante das sereias em uma pintura mural romana',
    parents: ['laerte', 'anticleia'],
    siblings: [],
    epithet: 'O herói da inteligência e da astúcia',
    type: 'HERÓI GREGO',
    description: 'Odisseu foi rei de Ítaca e um dos principais heróis gregos da Guerra de Troia. Conhecido por sua inteligência, estratégia e capacidade de superar desafios, é tradicionalmente associado à ideia do Cavalo de Troia e protagoniza a Odisseia.',
    origin: 'Filho de Laerte e Anticleia. Era marido de Penélope e pai de Telêmaco.',
    attributes: 'Inteligência, estratégia, eloquência, perseverança e astúcia.',
    descendants: ['telemaco'],
    relatedEvents: ['A Guerra de Troia']
  },
    {
    id: 'neoptolemo',
    name: 'Neoptólemo',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Charles_Le_Brun_-_The_Sacrifice_of_Polyxena.jpg',
    imageAlt: 'Neoptólemo na representação artística do sacrifício de Políxena',
    parents: ['aquiles', 'deidamia'],
    siblings: [],
    epithet: 'O filho de Aquiles',
    type: 'HERÓI GREGO',
    description: 'Neoptólemo, também conhecido como Pirro, foi filho de Aquiles e participou da fase final da Guerra de Troia.',
    origin: 'Filho de Aquiles e Deidamia.',
    attributes: 'Guerra, coragem e legado heroico.',
    descendants: [],
    relatedEvents: ['A Guerra de Troia']
  },
  {
    id: 'astianax',
    name: 'Astíanax',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hector_Astyanax_MN_Jatta.jpg',
    imageAlt: 'Astíanax com Heitor e Andrômaca em uma representação da cerâmica grega antiga',
    parents: ['heitor', 'andromaca'],
    siblings: [],
    epithet: 'O herdeiro de Troia',
    type: 'PERSONAGEM MITOLÓGICO',
    description: 'Astíanax foi filho de Heitor e Andrômaca, símbolo da continuidade da família troiana.',
    origin: 'Filho de Heitor e Andrômaca.',
    attributes: 'Herança troiana e continuidade familiar.',
    descendants: [],
    relatedEvents: ['A Guerra de Troia']
  },
  {
    id: 'hermione',
    name: 'Hermíone',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hermione_Orestes_Pylades.jpg',
    imageAlt: 'Representação artística de Hermíone, Orestes e Pílades',
    parents: ['helena', 'menelau'],
    siblings: [],
    epithet: 'A filha de Helena',
    type: 'PERSONAGEM MITOLÓGICA',
    description: 'Hermíone foi filha de Helena e Menelau, ligada às narrativas posteriores à Guerra de Troia.',
    origin: 'Filha de Helena e Menelau.',
    attributes: 'Linhagem espartana e herança familiar.',
    descendants: [],
    relatedEvents: ['A Guerra de Troia']
  },
  {
    id: 'telemaco',
    name: 'Telêmaco',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Telemachus_and_Mentor.jpg',
    imageAlt: 'Representação artística de Telêmaco acompanhado por Mentor',
    parents: ['odisseu', 'penelope'],
    siblings: [],
    epithet: 'O filho de Odisseu',
    type: 'HERÓI GREGO',
    description: 'Telêmaco é filho de Odisseu e Penélope. Sua trajetória é narrada principalmente na Odisseia.',
    origin: 'Filho de Odisseu e Penélope.',
    attributes: 'Lealdade, amadurecimento e busca pelo pai.',
    descendants: [],
    relatedEvents: []
  },
  {
    id: 'orestes',
    name: 'Orestes',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Orestes_pursued_by_the_Furies.jpg',
    imageAlt: 'Orestes perseguido pelas Erínias na mitologia grega',
    parents: ['agamemnon', 'clitemnestra'],
    siblings: ['ifigenia', 'electra', 'crisotemis'],
    epithet: 'O filho de Agamêmnon',
    type: 'HERÓI GREGO',
    description: 'Orestes é filho de Agamêmnon e Clitemnestra, protagonista de narrativas trágicas ligadas à família dos Atridas.',
    origin: 'Filho de Agamêmnon e Clitemnestra.',
    attributes: 'Vingança, justiça e tragédia familiar.',
    descendants: [],
    relatedEvents: ['A Guerra de Troia']
  }
  






  
  
,
  {
    id: 'oceano', name: 'Oceano', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Oceanus_mosaic.jpg',
    imageAlt: 'Representação artística de Oceano', parents: ['gaia', 'urano'],
    epithet: 'O titã das águas que circundam o mundo', type: 'TITÃ',
    description: 'Oceano integra a primeira geração dos Titãs e personifica o grande rio que, na cosmologia grega, circundava a terra habitada. Com Tétis, associa-se à origem dos rios e das Oceânides.',
    origin: 'Filho de Gaia e Urano.', attributes: 'Águas, rios e limites do mundo.', descendants: [], relatedEvents: ['O nascimento dos Titãs']
  },
  {
    id: 'hiperion', name: 'Hipérion', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hyperion_and_Theia.jpg',
    imageAlt: 'Representação artística de Hipérion e Téia', parents: ['gaia', 'urano'],
    epithet: 'O titã da luz celeste', type: 'TITÃ',
    description: 'Hipérion pertence à primeira geração dos Titãs. Com Téia, é associado à linhagem de Hélio, Selene e Eos, figuras ligadas ao Sol, à Lua e à Aurora.',
    origin: 'Filho de Gaia e Urano.', attributes: 'Luz celeste e astros.', descendants: [], relatedEvents: ['O nascimento dos Titãs']
  },
  {
    id: 'temis', name: 'Têmis', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Themis_Louvre_Ma686.jpg',
    imageAlt: 'Estátua antiga identificada com Têmis', parents: ['gaia', 'urano'],
    epithet: 'A titânide da ordem e dos costumes', type: 'TITÂNIDE',
    description: 'Têmis representa a ordem, os costumes e a justiça divina. Em tradições posteriores, aparece ligada a Zeus e à organização das leis e dos destinos.',
    origin: 'Filha de Gaia e Urano.', attributes: 'Ordem, justiça, conselho e lei.', descendants: [], relatedEvents: ['O nascimento dos Titãs']
  },
  {
    id: 'mnemosine', name: 'Mnemósine', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mnemosyne_The_Mother_of_the_Muses.jpg',
    imageAlt: 'Representação artística de Mnemósine', parents: ['gaia', 'urano'],
    epithet: 'A personificação da memória', type: 'TITÂNIDE',
    description: 'Mnemósine personifica a memória. Com Zeus, é mãe das Musas, divindades ligadas à poesia, à música, à história e às artes.',
    origin: 'Filha de Gaia e Urano.', attributes: 'Memória e transmissão cultural.', descendants: [], relatedEvents: ['O nascimento dos Titãs']
  },
  {
    id: 'iapeto', name: 'Jápeto', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Iapetus.jpg',
    imageAlt: 'Representação artística de Jápeto', parents: ['gaia', 'urano'],
    epithet: 'O titã ancestral de heróis e benfeitores', type: 'TITÃ',
    description: 'Jápeto integra a geração dos Titãs e é pai de Atlas, Prometeu, Epimeteu e Menécio em genealogias antigas.',
    origin: 'Filho de Gaia e Urano.', attributes: 'Linhagem, força e destino.', descendants: [], relatedEvents: ['O nascimento dos Titãs']
  },
  {
    id: 'atlas', name: 'Atlas', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Atlas_%28Farnese_Globe%29.jpg',
    imageAlt: 'Estátua antiga de Atlas sustentando a esfera celeste', parents: ['iapeto'],
    epithet: 'O titã condenado a sustentar os céus', type: 'TITÃ',
    description: 'Atlas participa da Titanomaquia ao lado dos Titãs. Após a derrota, recebe de Zeus a punição de sustentar o céu. Sua imagem tornou-se símbolo de resistência e peso.',
    origin: 'Filho de Jápeto; a mãe varia conforme a tradição.', attributes: 'Força, sustentação e punição.', descendants: [], relatedEvents: ['A Titanomaquia', 'A queda dos Titãs']
  },
  {
    id: 'prometeu', name: 'Prometeu', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Heinrich_Fueger_1817_Prometheus.jpg',
    imageAlt: 'Prometeu na pintura de Heinrich Füger', parents: ['iapeto'],
    epithet: 'O titã que entrega o fogo à humanidade', type: 'TITÃ',
    description: 'Prometeu favorece os humanos e entrega-lhes o fogo, desafiando Zeus. O mito discute técnica, conhecimento, poder e os limites da relação entre deuses e mortais.',
    origin: 'Filho de Jápeto; genealogia materna variável.', attributes: 'Fogo, técnica e inteligência.', descendants: [], relatedEvents: ['A Titanomaquia']
  },
  {
    id: 'atena', name: 'Atena', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Athena_Giustiniani.jpg',
    imageAlt: 'Estátua clássica de Atena', parents: ['zeus'],
    epithet: 'A deusa da sabedoria e da estratégia', type: 'DEUSA OLÍMPICA',
    description: 'Atena nasce, em uma das versões mais conhecidas, da cabeça de Zeus após ele engolir Métis. Protege cidades, artesanatos, estratégia e inteligência prática.',
    origin: 'Filha de Zeus e Métis.', attributes: 'Sabedoria, estratégia e artes.', descendants: [], relatedEvents: ['A ascensão dos olímpicos', 'A Guerra de Troia']
  },
  {
    id: 'apolo', name: 'Apolo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Apollo_del_Belvedere.jpg',
    imageAlt: 'Estátua do Apolo do Belvedere', parents: ['zeus'],
    epithet: 'O deus da música, da profecia e da luz', type: 'DEUS OLÍMPICO',
    description: 'Apolo é irmão gêmeo de Ártemis. Está ligado à música, à profecia, à cura, à peste e a importantes santuários, especialmente Delfos.',
    origin: 'Filho de Zeus e Leto.', attributes: 'Música, profecia, cura e arco.', descendants: [], relatedEvents: ['A ascensão dos olímpicos']
  },
  {
    id: 'artemis', name: 'Ártemis', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Diana_of_Versailles.jpg',
    imageAlt: 'Estátua de Diana, equivalente romana de Ártemis', parents: ['zeus'],
    epithet: 'A deusa da caça e dos espaços selvagens', type: 'DEUSA OLÍMPICA',
    description: 'Ártemis está associada à caça, aos animais selvagens, à proteção de jovens e ao parto. Sua imagem reúne autonomia, natureza e força protetora.',
    origin: 'Filha de Zeus e Leto.', attributes: 'Caça, natureza e proteção.', descendants: [], relatedEvents: ['A ascensão dos olímpicos']
  },
  {
    id: 'ares', name: 'Ares', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ares_Ludovisi_Altemps_Inv8602.jpg',
    imageAlt: 'Estátua antiga de Ares', parents: ['zeus', 'hera'],
    epithet: 'O deus do ímpeto da guerra', type: 'DEUS OLÍMPICO',
    description: 'Ares representa o aspecto violento e impetuoso da guerra. Sua figura contrasta com a estratégia e a inteligência militar associadas a Atena.',
    origin: 'Filho de Zeus e Hera.', attributes: 'Combate e fúria guerreira.', descendants: [], relatedEvents: ['A ascensão dos olímpicos', 'A Guerra de Troia']
  },
  {
    id: 'afrodite', name: 'Afrodite', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Venus_de_Milo_Louvre_Ma399_n4.jpg',
    imageAlt: 'Vênus de Milo, representação da tradição de Afrodite', parents: [],
    epithet: 'A deusa do amor e do desejo', type: 'DEUSA OLÍMPICA',
    description: 'Afrodite está ligada ao desejo, à atração, à beleza e à fecundidade. Sua origem varia: Hesíodo a faz nascer da espuma do mar, enquanto outras tradições a apresentam como filha de Zeus e Dione.',
    origin: 'Origem divergente conforme a tradição.', attributes: 'Amor, desejo, beleza e fertilidade.', descendants: [], relatedEvents: ['A ascensão dos olímpicos', 'A Guerra de Troia']
  },
  {
    id: 'hermes', name: 'Hermes', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hermes_Ingenui_Pio-Clementino_Inv544.jpg',
    imageAlt: 'Estátua antiga de Hermes', parents: ['zeus'],
    epithet: 'O mensageiro dos deuses', type: 'DEUS OLÍMPICO',
    description: 'Hermes é mensageiro divino, protetor de viajantes, comerciantes e pastores, além de guia das almas ao mundo dos mortos.',
    origin: 'Filho de Zeus e Maia.', attributes: 'Comunicação, viagens e comércio.', descendants: [], relatedEvents: ['A ascensão dos olímpicos']
  },
  {
    id: 'hefesto', name: 'Hefesto', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hephaestus_at_the_Louvre.jpg',
    imageAlt: 'Representação escultórica de Hefesto', parents: ['hera'],
    epithet: 'O deus do fogo e da metalurgia', type: 'DEUS OLÍMPICO',
    description: 'Hefesto domina a forja e a fabricação de objetos extraordinários. Em diferentes versões, é filho apenas de Hera ou de Hera e Zeus.',
    origin: 'Filiação variável nas tradições.', attributes: 'Fogo, metalurgia e invenção.', descendants: [], relatedEvents: ['A ascensão dos olímpicos']
  },
  {
    id: 'dionisio', name: 'Dionísio', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dionysos_Leipzig.jpg',
    imageAlt: 'Escultura antiga de Dionísio', parents: ['zeus'],
    epithet: 'O deus do vinho e do êxtase', type: 'DEUS OLÍMPICO',
    description: 'Dionísio está ligado ao vinho, ao teatro, à festa e à transformação dos limites cotidianos. Seu culto teve grande importância na vida ritual e cênica grega.',
    origin: 'Filho de Zeus e Sêmele.', attributes: 'Vinho, teatro, êxtase e renovação.', descendants: [], relatedEvents: ['A ascensão dos olímpicos']
  },
  {
    id: 'medusa', name: 'Medusa', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Medusa_Rondanini.jpg',
    imageAlt: 'Cabeça da Medusa em escultura antiga', parents: [],
    epithet: 'A Górgona de olhar petrificante', type: 'CRIATURA MITOLÓGICA',
    description: 'Medusa é uma das Górgonas. Seu olhar transforma em pedra quem a encara. O mito de Perseu e Medusa recebeu interpretações diferentes na literatura e na arte.',
    origin: 'Associada à linhagem de Fórcis e Ceto.', attributes: 'Petrificação, perigo e proteção.', descendants: [], relatedEvents: ['O nascimento dos grandes heróis']
  },
  {
    id: 'minotauro', name: 'Minotauro', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/BLW_Theseus_and_the_Minotaur.jpg',
    imageAlt: 'Teseu enfrentando o Minotauro', parents: [],
    epithet: 'A criatura do labirinto de Creta', type: 'CRIATURA MITOLÓGICA',
    description: 'O Minotauro tem corpo humano e cabeça de touro, e é mantido no labirinto construído por Dédalo. Sua história se liga ao poder de Minos e à jornada de Teseu.',
    origin: 'Filho de Pasífae e do Touro de Creta.', attributes: 'Labirinto, violência e sacrifício.', descendants: [], relatedEvents: ['Teseu e o labirinto de Creta']
  },
  {
    id: 'jason', name: 'Jasão', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jason_fresque_romaine.jpg',
    imageAlt: 'Jasão e o velocino de ouro', parents: [],
    epithet: 'O líder dos Argonautas', type: 'HERÓI GREGO',
    description: 'Jasão lidera os Argonautas em busca do velocino de ouro. A expedição reúne heróis de diferentes regiões e combina aventura, alianças e intervenção divina.',
    origin: 'Filho de Éson, herdeiro de Iolco.', attributes: 'Viagem, liderança e busca.', descendants: [], relatedEvents: ['A expedição dos Argonautas']
  },
  {
    id: 'orfeu', name: 'Orfeu', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Orpheus_and_Eurydice.jpg',
    imageAlt: 'Orfeu e Eurídice em pintura histórica', parents: [],
    epithet: 'O músico que desceu ao mundo dos mortos', type: 'HERÓI E POETA MÍTICO',
    description: 'Orfeu encanta seres humanos, animais e divindades com sua música. Sua descida ao mundo dos mortos para buscar Eurídice tornou-se uma narrativa sobre amor, perda e limite.',
    origin: 'Genealogia variável entre tradições.', attributes: 'Música, poesia e memória.', descendants: [], relatedEvents: ['A Odisseia e o retorno de Odisseu']
  },
  {
    id: 'atalanta', name: 'Atalanta', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Atalanta_and_Hippomenes_Guido_Reni.jpg',
    imageAlt: 'Atalanta e Hipômenes em pintura de Guido Reni', parents: [],
    epithet: 'A caçadora veloz', type: 'HEROÍNA GREGA',
    description: 'Atalanta é uma heroína associada à caça, à velocidade e à expedição dos Argonautas em algumas versões. Sua história desafia expectativas de gênero presentes em narrativas antigas.',
    origin: 'Filiação variável conforme a tradição.', attributes: 'Caça, autonomia e velocidade.', descendants: [], relatedEvents: ['A expedição dos Argonautas']
  },
  { id: 'ceos', name: 'Ceos', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coeus_Titan.jpg', imageAlt: 'Representação artística de Ceos', parents: ['gaia', 'urano'], epithet: 'O titã associado ao eixo celeste', type: 'TITÃ', description: 'Ceos integra a geração dos doze Titãs. Em genealogias antigas, une-se a Febe e participa da linhagem de Leto e Astéria.', origin: 'Filho de Gaia e Urano.', attributes: 'Geração titânica e linhagem divina.', descendants: [], relatedEvents: ['O nascimento dos Titãs'] },
  { id: 'crio', name: 'Crio', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Crius_Titan.jpg', imageAlt: 'Representação artística de Crio', parents: ['gaia', 'urano'], epithet: 'Um dos doze Titãs', type: 'TITÃ', description: 'Crio é um dos doze Titãs da genealogia hesiódica. Sua descendência liga-se a divindades associadas aos astros e às constelações.', origin: 'Filho de Gaia e Urano.', attributes: 'Geração titânica e ordem celeste.', descendants: [], relatedEvents: ['O nascimento dos Titãs'] },
  { id: 'teia', name: 'Téia', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Theia_Titaness.jpg', imageAlt: 'Representação artística de Téia', parents: ['gaia', 'urano'], epithet: 'A titânide ligada ao brilho', type: 'TITÂNIDE', description: 'Téia é uma das doze Titânides. Com Hipérion, é mãe de Hélio, Selene e Eos em tradições genealógicas antigas.', origin: 'Filha de Gaia e Urano.', attributes: 'Brilho, visão e luz celeste.', descendants: [], relatedEvents: ['O nascimento dos Titãs'] },
  { id: 'febe', name: 'Febe', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Phoebe_Titaness.jpg', imageAlt: 'Representação artística de Febe', parents: ['gaia', 'urano'], epithet: 'A titânide ligada à profecia', type: 'TITÂNIDE', description: 'Febe pertence à geração dos Titãs. Em genealogias antigas, une-se a Ceos e é associada à linhagem de Leto e Astéria.', origin: 'Filha de Gaia e Urano.', attributes: 'Oráculo, luz e linhagem divina.', descendants: [], relatedEvents: ['O nascimento dos Titãs'] },
  { id: 'tetis', name: 'Tétis', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tethys_Titaness.jpg', imageAlt: 'Representação artística de Tétis', parents: ['gaia', 'urano'], epithet: 'A titânide das águas fecundas', type: 'TITÂNIDE', description: 'Tétis é uma das doze Titânides e companheira de Oceano. A tradição a associa à origem de rios e Oceânides.', origin: 'Filha de Gaia e Urano.', attributes: 'Águas, fertilidade e nascimento dos rios.', descendants: [], relatedEvents: ['O nascimento dos Titãs'] },
  { id: 'peleu', name: 'Peleu', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Peleus_and_Thetis.jpg', imageAlt: 'Peleu e Tétis em representação artística', parents: [], epithet: 'O rei que se casou com Tétis', type: 'REI E HERÓI GREGO', description: 'Peleu é rei da Ftia e pai de Aquiles. Seu casamento com a nereida Tétis reúne deuses e mortais e prepara narrativas que antecedem a Guerra de Troia.', origin: 'Filiação variável entre as tradições.', attributes: 'Realeza, casamento e linhagem heroica.', descendants: [], relatedEvents: ['A Guerra de Troia'] },
  { id: 'penelope', name: 'Penélope', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Penelope_by_Frank_Bernard_Dicksee.jpg', imageAlt: 'Penélope em pintura histórica', parents: [], epithet: 'A rainha de Ítaca', type: 'FIGURA MITOLÓGICA', description: 'Penélope espera o retorno de Odisseu e resiste à pressão dos pretendentes. Sua inteligência e prudência são centrais na Odisseia.', origin: 'Esposa de Odisseu e mãe de Telêmaco.', attributes: 'Astúcia, fidelidade e resistência.', descendants: [], relatedEvents: ['A Odisseia e o retorno de Odisseu'] },
  { id: 'priamo', name: 'Príamo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Priam_and_Achilles.jpg', imageAlt: 'Príamo diante de Aquiles em pintura histórica', parents: [], epithet: 'O último rei de Troia', type: 'REI TROIANO', description: 'Príamo governa Troia durante a guerra. Sua súplica a Aquiles para recuperar o corpo de Heitor é um dos momentos mais humanos da Ilíada.', origin: 'Rei de Troia e pai de Heitor e Páris.', attributes: 'Paternidade, realeza e luto.', descendants: [], relatedEvents: ['A Guerra de Troia'] },
  { id: 'hecuba', name: 'Hécuba', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hecuba.jpg', imageAlt: 'Representação artística de Hécuba', parents: [], epithet: 'A rainha e mãe troiana', type: 'RAINHA TROiana', description: 'Hécuba é esposa de Príamo e mãe de vários personagens do ciclo troiano. Sua trajetória concentra o sofrimento civil causado pela guerra.', origin: 'Rainha de Troia.', attributes: 'Maternidade, perda e sobrevivência.', descendants: [], relatedEvents: ['A Guerra de Troia'] },
  { id: 'clitemnestra', name: 'Clitemnestra', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Clytemnestra.jpg', imageAlt: 'Representação artística de Clitemnestra', parents: [], epithet: 'A rainha de Micenas', type: 'FIGURA TRÁGICA', description: 'Clitemnestra é esposa de Agamêmnon e mãe de Ifigênia, Electra e Orestes. Sua história atravessa sacrifício, vingança e justiça nas tragédias gregas.', origin: 'Rainha de Micenas.', attributes: 'Poder, vingança e conflito familiar.', descendants: [], relatedEvents: ['A Guerra de Troia'] },
  {
    id: 'ciclopes', name: 'Ciclopes', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Polyphemus_Odysseus.jpg',
    imageAlt: 'Polifemo, figura associada aos Ciclopes', parents: ['gaia', 'urano'], epithet: 'Os artesãos de força extraordinária', type: 'SERES PRIMORDIAIS',
    description: 'Os Ciclopes são gigantes de um só olho. Na Teogonia, três deles são filhos de Gaia e Urano e entregam a Zeus o trovão e o relâmpago durante a Titanomaquia. O Ciclope Polifemo, da Odisseia, pertence a outra linhagem narrativa.',
    origin: 'Filhos de Gaia e Urano na genealogia hesiódica.', attributes: 'Forja, força e armas divinas.', descendants: [], relatedEvents: ['O nascimento dos Titãs', 'A Titanomaquia', 'A Odisseia e o retorno de Odisseu']
  },
  {
    id: 'hecatonquiros', name: 'Hecatônquiros', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hecatoncheires.jpg',
    imageAlt: 'Representação artística dos Hecatônquiros', parents: ['gaia', 'urano'], epithet: 'Os gigantes de cem braços', type: 'SERES PRIMORDIAIS',
    description: 'Coto, Briareu e Giges são os Hecatônquiros, seres de cem braços e cinquenta cabeças. Aprisionados por Urano e depois libertados, tornam-se aliados decisivos de Zeus na guerra contra os Titãs.',
    origin: 'Filhos de Gaia e Urano.', attributes: 'Força, tempestade e aliança na guerra divina.', descendants: [], relatedEvents: ['O nascimento dos Titãs', 'A libertação dos Ciclopes e Hecatônquiros', 'A Titanomaquia']
  },
  {
    id: 'ariadne', name: 'Ariadne', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ariadne_Guido_Reni.jpg',
    imageAlt: 'Ariadne em pintura histórica', parents: [], epithet: 'A princesa que oferece o fio a Teseu', type: 'FIGURA MITOLÓGICA',
    description: 'Ariadne ajuda Teseu a sair do labirinto ao entregar-lhe um fio que marca o caminho. Seu destino após a partida de Creta varia conforme as tradições.',
    origin: 'Filha de Minos e Pasífae.', attributes: 'Orientação, escolha e abandono.', descendants: [], relatedEvents: ['Teseu e o labirinto de Creta']
  },
  {
    id: 'dedalo', name: 'Dédalo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Daedalus_and_Icarus.jpg',
    imageAlt: 'Dédalo e Ícaro em pintura histórica', parents: [], epithet: 'O inventor do labirinto', type: 'ARTÍFICE MÍTICO',
    description: 'Dédalo é um inventor e artesão extraordinário. Constrói o labirinto de Creta e, em outra narrativa, tenta escapar da ilha com o filho Ícaro usando asas artificiais.',
    origin: 'Artífice associado à corte de Minos.', attributes: 'Técnica, invenção e engenho.', descendants: [], relatedEvents: ['Teseu e o labirinto de Creta']
  },
  {
    id: 'medeia', name: 'Medeia', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lille_PdBA_delacroix_medee.JPG',
    imageAlt: 'Medeia em pintura de Eugène Delacroix', parents: [], epithet: 'A feiticeira da Cólquida', type: 'FIGURA MITOLÓGICA',
    description: 'Medeia ajuda Jasão a conquistar o velocino de ouro por meio de seus conhecimentos e recursos mágicos. Sua relação com o herói torna-se uma das histórias mais trágicas da literatura grega.',
    origin: 'Filha de Eetes, rei da Cólquida.', attributes: 'Magia, inteligência, paixão e vingança.', descendants: [], relatedEvents: ['A expedição dos Argonautas']
  },
  {
    id: 'circe', name: 'Circe', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/John_William_Waterhouse_Circe_Invidiosa.jpg',
    imageAlt: 'Circe em pintura de John William Waterhouse', parents: [], epithet: 'A feiticeira da ilha de Eeia', type: 'FIGURA MITOLÓGICA',
    description: 'Circe é uma figura poderosa da Odisseia, capaz de transformar os companheiros de Odisseu em animais. Depois do confronto inicial, oferece orientação para a continuação da viagem.',
    origin: 'Filha de Hélio em tradições antigas.', attributes: 'Magia, transformação e conhecimento.', descendants: [], relatedEvents: ['A Odisseia e o retorno de Odisseu']
  },
  {
    id: 'polifemo', name: 'Polifemo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Polyphemus_Odysseus.jpg',
    imageAlt: 'Polifemo e Odisseu em representação artística', parents: [], epithet: 'O ciclope enfrentado por Odisseu', type: 'CRIATURA MITOLÓGICA',
    description: 'Polifemo é o ciclope que aprisiona Odisseu e seus companheiros em uma caverna. A fuga depende de um plano baseado em linguagem, disfarce e astúcia.',
    origin: 'Filho de Poseidon e da ninfa Toosa.', attributes: 'Força, isolamento e confronto com a astúcia.', descendants: [], relatedEvents: ['A Odisseia e o retorno de Odisseu']
  }
  ,
  { id: 'danae', name: 'Dânae', epithet: 'Mãe de Perseu', type: 'FIGURA MITOLÓGICA', description: 'Princesa de Argos, filha de Acrísio e mãe de Perseu. Na narrativa mais conhecida, Zeus chega até ela sob a forma de uma chuva de ouro.', origin: 'Filha de Acrísio; mãe de Perseu.', attributes: 'Destino, maternidade e profecia.', descendants: ['perseu'], relatedEvents: ['Perseu e a Medusa'] },
  { id: 'alcmena', name: 'Alcmena', epithet: 'Mãe de Héracles', type: 'FIGURA MITOLÓGICA', description: 'Mortal associada à linhagem de Perseu e mãe de Héracles. A narrativa destaca o nascimento extraordinário do herói e a hostilidade de Hera.', origin: 'Esposa de Anfitrião; mãe de Héracles.', attributes: 'Maternidade e linhagem heroica.', descendants: ['hercules'], relatedEvents: ['Os trabalhos de Héracles'] },
  { id: 'leto', name: 'Leto', epithet: 'Mãe de Apolo e Ártemis', type: 'TITÂNIDE', description: 'Filha dos Titãs Ceos e Febe, Leto é mãe dos gêmeos Apolo e Ártemis com Zeus. Sua busca por um lugar seguro para dar à luz aparece em diferentes tradições.', origin: 'Filha de Ceos e Febe.', attributes: 'Maternidade, proteção e nascimento divino.', descendants: ['apolo', 'artemis'], relatedEvents: ['O nascimento dos deuses olímpicos'] },
  { id: 'maia', name: 'Maia', epithet: 'Mãe de Hermes', type: 'PLÊIADE', description: 'Uma das Plêiades, Maia é filha de Atlas e Pleione. Com Zeus, é mãe de Hermes, que nasce em uma caverna no monte Cilene.', origin: 'Filha de Atlas e Pleione.', attributes: 'Proteção, discrição e maternidade.', descendants: ['hermes'], relatedEvents: ['O nascimento dos deuses olímpicos'] },
  { id: 'leda', name: 'Leda', epithet: 'Mãe de Helena em uma tradição', type: 'FIGURA MITOLÓGICA', description: 'Rainha de Esparta, Leda aparece em narrativas sobre o nascimento de Helena e dos Dióscuros. As versões variam quanto à origem e à distribuição dos filhos entre ovos míticos.', origin: 'Esposa de Tíndaro; associada à linhagem de Helena.', attributes: 'Linhagem espartana e narrativas de nascimento.', descendants: ['helena'], relatedEvents: ['A Guerra de Troia'] },
  { id: 'aethra', name: 'Etra', epithet: 'Mãe de Teseu', type: 'FIGURA MITOLÓGICA', description: 'Princesa de Trezena e mãe de Teseu. Algumas versões atribuem sua paternidade a Egeu; outras incluem Poseidon na origem do herói.', origin: 'Filha de Piteu; mãe de Teseu.', attributes: 'Linhagem, destino e maternidade.', descendants: ['teseu'], relatedEvents: ['Teseu e o labirinto de Creta'] },
  { id: 'aegeus', name: 'Egeu', epithet: 'Rei de Atenas', type: 'REI MITOLÓGICO', description: 'Rei de Atenas e uma das figuras apontadas como pai de Teseu. A história de suas velas dá origem à explicação mítica do nome do mar Egeu.', origin: 'Rei de Atenas; pai de Teseu em uma tradição.', attributes: 'Realeza, reconhecimento e sucessão.', descendants: ['teseu'], relatedEvents: ['Teseu e o labirinto de Creta'] },
  { id: 'atreus', name: 'Atreu', epithet: 'Rei de Micenas', type: 'REI MITOLÓGICO', description: 'Rei de Micenas e pai de Agamêmnon e Menelau em tradições genealógicas. Sua rivalidade com Tiestes integra o ciclo de violência da casa de Atreu.', origin: 'Filho de Pélops e Hipodâmia.', attributes: 'Realeza, rivalidade e maldição familiar.', descendants: ['agamemnon', 'menelaus'], relatedEvents: ['A Guerra de Troia'] },
  { id: 'aerope', name: 'Aérope', epithet: 'Mãe de Agamêmnon e Menelau', type: 'FIGURA MITOLÓGICA', description: 'Aérope é associada à casa de Atreu e aparece como mãe de Agamêmnon e Menelau em genealogias tradicionais.', origin: 'Esposa de Atreu.', attributes: 'Linhagem e conflito dinástico.', descendants: ['agamemnon', 'menelaus'], relatedEvents: ['A Guerra de Troia'] },
  { id: 'laertes', name: 'Laertes', epithet: 'Pai de Odisseu', type: 'REI MITOLÓGICO', description: 'Rei de Ítaca e pai de Odisseu em uma das genealogias mais difundidas. A relação entre pai e filho ganha relevo no retorno do herói.', origin: 'Rei de Ítaca; pai de Odisseu.', attributes: 'Família, memória e retorno.', descendants: ['odisseu'], relatedEvents: ['A Odisseia e o retorno de Odisseu'] },
  { id: 'anticleia', name: 'Anticleia', epithet: 'Mãe de Odisseu', type: 'FIGURA MITOLÓGICA', description: 'Anticleia é mãe de Odisseu. Na Odisseia, seu encontro com o filho no mundo dos mortos dá forma ao tema da perda e da memória familiar.', origin: 'Esposa de Laertes; mãe de Odisseu.', attributes: 'Maternidade, memória e luto.', descendants: ['odisseu'], relatedEvents: ['A Odisseia e o retorno de Odisseu'] },
  { id: 'andromache', name: 'Andrômaca', epithet: 'Esposa de Heitor', type: 'FIGURA MITOLÓGICA', description: 'Princesa troiana e esposa de Heitor. Sua história representa o impacto da guerra sobre famílias e sobreviventes, especialmente após a queda de Troia.', origin: 'Esposa de Heitor; mãe de Astíanax.', attributes: 'Luto, cuidado e sobrevivência.', descendants: ['astianax'], relatedEvents: ['A Guerra de Troia'] },
  { id: 'menelaus', name: 'Menelau', epithet: 'Rei de Esparta', type: 'REI MITOLÓGICO', description: 'Rei de Esparta, marido de Helena e irmão de Agamêmnon. A disputa em torno de Helena é uma das narrativas que conduzem à Guerra de Troia.', origin: 'Filho de Atreu e Aérope; marido de Helena.', attributes: 'Realeza, honra e guerra.', descendants: ['hermione'], relatedEvents: ['A Guerra de Troia'] },
  { id: 'minos', name: 'Minos', epithet: 'Rei de Creta', type: 'REI MITOLÓGICO', description: 'Rei de Creta, filho de Zeus e Europa em tradições conhecidas. Sua corte está ligada ao tributo ateniense, ao Minotauro e ao labirinto.', origin: 'Filho de Zeus e Europa; pai de Ariadne em versões tradicionais.', attributes: 'Poder, lei e domínio marítimo.', descendants: ['ariadne'], relatedEvents: ['Teseu e o labirinto de Creta'] },
  { id: 'pasiphae', name: 'Pasífae', epithet: 'Mãe do Minotauro', type: 'FIGURA MITOLÓGICA', description: 'Esposa de Minos e mãe de Ariadne. Em uma narrativa, sua união extraordinária com o touro enviado por Poseidon dá origem ao Minotauro.', origin: 'Filha de Hélio; esposa de Minos.', attributes: 'Linhagem cretense e transformação mítica.', descendants: ['ariadne', 'minotauro'], relatedEvents: ['Teseu e o labirinto de Creta'] },
  { id: 'semele', name: 'Sêmele', epithet: 'Mãe de Dionísio', type: 'FIGURA MITOLÓGICA', description: 'Princesa tebana e mãe de Dionísio com Zeus. Sua morte e o nascimento extraordinário do deus são narrados em versões diferentes da tradição.', origin: 'Filha de Cadmo e Harmonia.', attributes: 'Mortalidade, desejo e nascimento divino.', descendants: ['dionisio'], relatedEvents: ['O nascimento dos deuses olímpicos'] },
  { id: 'toosa', name: 'Toosa', epithet: 'Ninfa do mar', type: 'NINFA', description: 'Ninfa marinha associada a Poseidon e mãe de Polifemo na Odisseia.', origin: 'Ninfa; companheira de Poseidon em uma tradição.', attributes: 'Mar e linhagem dos ciclopes.', descendants: ['polifemo'], relatedEvents: ['A Odisseia e o retorno de Odisseu'] }

]

const familyGenerations = [
  { title: 'ORIGENS PRIMORDIAIS', characters: ['caos', 'gaia', 'tartaro', 'eros', 'nyx', 'erebo'] },
  { title: 'PRIMEIRAS DIVINDADES E TITÃS', characters: ['urano', 'ponto', 'eter', 'hemera', 'hipnos', 'tanatos', 'cronos', 'reia', 'oceano', 'tetis', 'hiperion', 'teia', 'ceos', 'febe', 'crio', 'temis', 'mnemosine', 'iapeto', 'ciclopes', 'hecatonquiros', 'leto', 'maia'] },
  { title: 'GERAÇÃO OLÍMPICA', characters: ['zeus', 'hera', 'poseidon', 'hades', 'demeter', 'hestia', 'atena', 'apolo', 'artemis', 'ares', 'afrodite', 'hermes', 'hefesto', 'dionisio'] },
  { title: 'HERÓIS, CRIATURAS E LINHAGENS', characters: ['atlas', 'prometeu', 'perseu', 'hercules', 'teseu', 'jason', 'orfeu', 'atalanta', 'medusa', 'minotauro', 'peleu', 'aquiles', 'ariadne', 'dedalo', 'medeia', 'circe', 'polifemo', 'danae', 'alcmena', 'aethra', 'aegeus', 'minos', 'pasiphae', 'semele', 'toosa'] },
  { title: 'CICLO TROIANO E RETORNOS', characters: ['priamo', 'hecuba', 'heitor', 'helena', 'paris', 'agamemnon', 'clitemnestra', 'odisseu', 'penelope', 'telemaco', 'neoptolemo', 'astianax', 'hermione', 'orestes', 'leda', 'atreus', 'aerope', 'laertes', 'anticleia', 'andromache', 'menelaus'] }
]

const familyConnections = [
  { parents: ['caos'], children: ['nyx', 'erebo'] },
  { parents: ['gaia'], children: ['urano', 'ponto', 'tartaro'] },
  { parents: ['nyx', 'erebo'], children: ['eter', 'hemera'] },
  { parents: ['nyx'], children: ['hipnos', 'tanatos'] },
  { parents: ['gaia', 'urano'], children: ['cronos', 'reia', 'oceano', 'tetis', 'hiperion', 'teia', 'ceos', 'febe', 'crio', 'temis', 'mnemosine', 'iapeto', 'ciclopes', 'hecatonquiros', 'leto', 'maia'] },
  { parents: ['cronos', 'reia'], children: ['zeus', 'poseidon', 'hades', 'hera', 'demeter', 'hestia'] },
  { parents: ['zeus'], children: ['atena'] },
  { parents: ['zeus', 'leto'], children: ['apolo', 'artemis'] },
  { parents: ['zeus', 'maia'], children: ['hermes'] },
  { parents: ['zeus', 'semele'], children: ['dionisio'] },
  { parents: ['hera'], children: ['hefesto'] },
  { parents: ['zeus', 'hera'], children: ['ares'] },
  { parents: ['iapeto'], children: ['atlas', 'prometeu'] },
  { parents: ['zeus', 'danae'], children: ['perseu'] },
  { parents: ['zeus', 'alcmena'], children: ['hercules'] },
  { parents: ['zeus', 'leda'], children: ['helena'] },
  { parents: ['aegeus', 'aethra'], children: ['teseu'] },
  { parents: ['atreus', 'aerope'], children: ['agamemnon', 'menelaus'] },
  { parents: ['laertes', 'anticleia'], children: ['odisseu'] },
  { parents: ['heitor', 'andromache'], children: ['astianax'] },
  { parents: ['helena', 'menelaus'], children: ['hermione'] },
  { parents: ['minos', 'pasiphae'], children: ['ariadne'] },
  { parents: ['poseidon', 'toosa'], children: ['polifemo'] },
  { parents: ['pasiphae'], children: ['minotauro'] },
  { parents: ['peleu', 'tetis'], children: ['aquiles'] },
  { parents: ['priamo', 'hecuba'], children: ['heitor', 'paris'] },
  { parents: ['odisseu', 'penelope'], children: ['telemaco'] },
  { parents: ['aquiles'], children: ['neoptolemo'] },
  { parents: ['heitor'], children: ['astianax'] },
  { parents: ['helena'], children: ['hermione'] },
  { parents: ['agamemnon', 'clitemnestra'], children: ['orestes'] }
]

const getCharacterParents = (characterId) => {
  return familyConnections
    .filter((connection) => connection.children.includes(characterId))
    .flatMap((connection) => connection.parents)
}
const getCharacterChildren = (characterId) => {
  return familyConnections
    .filter((connection) => connection.parents.includes(characterId))
    .flatMap((connection) => connection.children)
}
const events = [
  
{
  period: 'ORIGENS DO COSMO',
  id: 'caos-primordial',
  title: 'O Caos primordial',
  short: 'Caos',
  subtitle: 'O princípio de todas as coisas',
  symbol: '✧',
  location: 'O cosmos primordial',
  image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1400',
  imageAlt: 'Nebulosa cósmica em meio à escuridão',
  source: 'https://images.unsplash.com/',

  description: 'Na Teogonia de Hesíodo, o Caos aparece como uma das primeiras entidades a existir. Não representa simplesmente desordem, mas uma condição primordial da qual surgem as primeiras forças que dão origem ao cosmos.',

  characters: ['caos', 'gaia', 'tartaro', 'eros', 'erebo', 'nyx'],

  detail: 'A narrativa da criação grega não é única. Diferentes poetas e tradições apresentam versões distintas sobre a origem do universo.',

  sections: [
    {
      title: 'CONTEXTO',
      content: 'Antes da organização do mundo, existia o Caos primordial. Na tradição apresentada por Hesíodo, ele é a primeira realidade a surgir. Não se trata necessariamente de um vazio absoluto, mas de uma condição primordial anterior à organização do cosmos.'
    },
    {
      title: 'PERSONAGENS',
      content: 'Caos: a condição primordial. Gaia: a Terra, fundamento do mundo. Tártaro: a profundidade do submundo. Eros: a força primordial de atração e união. Nix: a personificação da Noite. Érebo: a personificação da Escuridão.'
    },
    {
      title: 'ACONTECIMENTOS',
      content: '1. O Caos surge como a primeira realidade. 2. Gaia, Tártaro e Eros aparecem entre as primeiras entidades primordiais. 3. Do Caos surgem Érebo e Nix. 4. Da união de Nix e Érebo nascem Éter e Hemera, associados à luz celestial e ao Dia. 5. Gaia dá origem a novas estruturas fundamentais do cosmos.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'O surgimento dessas entidades estabelece as bases para a formação do universo mitológico grego. A partir de Gaia surgem Urano, as montanhas e Ponto, preparando o cenário para o nascimento dos Titãs e das gerações divinas seguintes.'
    },
    {
      title: 'CONEXÕES',
      content: 'Este acontecimento se conecta diretamente ao surgimento de Gaia, ao nascimento de Urano e à origem dos Titãs. É o ponto de partida para compreender a futura ascensão de Cronos, a Titanomaquia e o domínio dos deuses olímpicos.'
    }
  ]
},

  
{
  period: 'PRIMEIRAS DIVINDADES',
  id: 'surgimento-gaia',
  title: 'O surgimento de Gaia',
  short: 'Gaia',
  subtitle: 'A personificação da Terra',
  symbol: '♧',
  location: 'A Terra primordial',
  image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Feuerbach_Gaea.jpg',
  imageAlt: 'Representação clássica de Gaia em relevo de mármore',
  source: 'https://commons.wikimedia.org/wiki/File:Gaia_entrusts_Erichthonios_to_Athena_(Louvre,_Ma_579)_(28195849402).jpg',

  description: 'Após o surgimento do Caos, Gaia aparece como a própria Terra. Na Teogonia de Hesíodo, ela representa uma das primeiras entidades primordiais e se torna a origem de importantes estruturas e gerações do universo mitológico.',

  characters: ['gaia', 'urano', 'ponto'],

  detail: 'Gaia não é apenas um elemento da natureza: ela é uma entidade primordial que participa diretamente da formação do cosmos e da origem de várias gerações divinas.',

  sections: [
    {
      title: 'CONTEXTO',
      content: 'Na Teogonia de Hesíodo, Gaia surge depois do Caos primordial. Ela representa a Terra como uma realidade divina, o fundamento sobre o qual o mundo organizado poderá existir. Seu surgimento marca uma nova etapa na formação do cosmos.'
    },
    {
      title: 'SURGIMENTO',
      content: 'Gaia aparece como uma das primeiras entidades primordiais. Diferentemente de uma simples paisagem ou território, ela possui identidade própria e participa ativamente da criação do universo. É apresentada como uma presença fundamental para o desenvolvimento das gerações divinas.'
    },
    {
      title: 'DESCENDÊNCIA PRIMORDIAL',
      content: 'Sem união com outra divindade, Gaia dá origem a Urano, as Montanhas e Ponto. Urano representa o Céu, as Montanhas formam os relevos da Terra e Ponto personifica o Mar. Posteriormente, Gaia e Urano geram os Titãs, os Ciclopes e os Hecatônquiros.'
    },
    {
      title: 'IMPORTÂNCIA COSMOLÓGICA',
      content: 'Gaia estabelece uma das bases da organização do universo mitológico grego. Sua relação com Urano dá origem a uma geração decisiva de divindades. Por meio de seus descendentes, ela se conecta às disputas pelo poder e às transformações que conduzirão ao domínio dos deuses olímpicos.'
    },
    {
      title: 'CONEXÕES',
      content: 'O surgimento de Gaia se conecta ao Caos primordial e prepara os acontecimentos seguintes: o nascimento de Urano, a formação das primeiras gerações divinas, a origem dos Titãs, o reinado de Cronos e, posteriormente, a ascensão de Zeus.'
    }
  ]
},

  
{
  period: 'ERA DOS TITÃS',
  id: 'nascimento-titas',
  title: 'O nascimento dos Titãs',
  short: 'Titãs',
  subtitle: 'A descendência de Gaia e Urano',
  symbol: '♜',
  location: 'O cosmos primordial',
  image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Aion_mosaic_Glyptothek_Munich_W504.jpg',  imageAlt: 'Representação clássica de Gaia',
  source: 'https://www.theoi.com/Text/HesiodTheogony.html',

  description: 'Da união entre Gaia, a Terra, e Urano, o Céu, nasce uma geração de divindades que passa a ocupar um papel central na organização do cosmos: os Titãs. Junto deles surgem os Ciclopes e os Hecatônquiros, seres extraordinários que terão participação decisiva nas disputas pelo poder divino.',

  characters: ['gaia', 'urano', 'cronos'],

  detail: 'A descendência de Gaia e Urano inaugura uma nova geração divina. Entretanto, o medo e a opressão impostos por Urano aos próprios filhos preparam o cenário para uma revolta familiar.',

  sections: [
    {
      title: 'CONTEXTO',
      content: 'Depois de surgir como uma das primeiras entidades primordiais, Gaia dá origem a Urano, o Céu, que se torna seu companheiro. Da união entre os dois nasce uma geração de seres divinos que representa uma nova etapa na formação do universo mitológico grego.'
    },
    {
      title: 'O NASCIMENTO DOS DOZE TITÃS',
      content: 'Gaia e Urano geram doze Titãs: seis masculinos, Oceano, Ceos, Crio, Hipérion, Jápeto e Cronos; e seis femininos, Téia, Reia, Têmis, Mnemósine, Febe e Tétis. Essa geração terá descendentes importantes e participará das futuras disputas pelo domínio do cosmos.'
    },
    {
      title: 'OS CICLOPES',
      content: 'Além dos Titãs, nascem três Ciclopes: Brontes, Estérope e Arges. São seres gigantescos, caracterizados por possuírem um único olho no centro da testa. Na narrativa de Hesíodo, eles representam forças extraordinárias que posteriormente terão papel fundamental na guerra entre Titãs e Olímpicos.'
    },
    {
      title: 'OS HECATÔNQUIROS',
      content: 'Gaia e Urano também geram três Hecatônquiros: Coto, Briareu e Giges. Conhecidos como seres de cem braços e cinquenta cabeças, possuem uma força impressionante. Sua existência amplia a diversidade das primeiras gerações divinas e prepara sua participação nos conflitos posteriores.'
    },
    {
      title: 'O MEDO DE URANO',
      content: 'Urano passa a rejeitar parte de sua própria descendência e impede que alguns de seus filhos alcancem a liberdade, mantendo-os ocultos no interior de Gaia. A situação provoca sofrimento na Terra e alimenta uma revolta contra o domínio do Céu.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'O nascimento dos Titãs, Ciclopes e Hecatônquiros estabelece as principais forças da geração divina anterior aos olímpicos. A opressão de Urano prepara o conflito que levará Cronos a desafiar o próprio pai e assumir o poder.'
    },
    {
      title: 'CONEXÕES',
      content: 'Este acontecimento se conecta diretamente ao surgimento de Gaia e Urano e prepara a queda do Céu, a ascensão de Cronos, seu reinado e a futura Titanomaquia.'
    }
  ]
},

{
  period: 'ERA DOS TITÃS',
  id: 'queda-urano',
  title: 'A queda de Urano',
  short: 'Cronos desafia o domínio de seu pai.',
  subtitle: 'A ruptura entre o Céu e a Terra',
  symbol: '♄',
  location: 'Cosmogonia grega',
  image: 'https://upload.wikimedia.org/wikipedia/commons/8/85/Cronus-and-uranus-french-c-1501.jpg',  
  source: 'Teogonia, de Hesíodo',
  description: 'O domínio de Urano sobre o mundo primordial chega ao fim quando Gaia, cansada de ver seus filhos aprisionados, prepara uma revolta. Seu filho mais jovem, Cronos, aceita enfrentar o pai e inaugura uma nova ordem divina.',
  characters: ['gaia', 'urano', 'cronos'],
  detail: 'A queda de Urano representa a primeira grande mudança de poder na genealogia divina grega.',
  sections: [
    {
      title: 'O CONFLITO ENTRE CÉU E TERRA',
      content: 'Urano, personificação do céu, passa a temer a força de seus próprios descendentes. Segundo a tradição narrada por Hesíodo, ele impede que alguns de seus filhos venham à luz, mantendo-os ocultos no interior de Gaia.'
    },
    {
      title: 'O PLANO DE GAIA',
      content: 'Indignada com o sofrimento de seus filhos, Gaia decide enfrentar Urano. Ela prepara uma arma e procura entre os Titãs alguém disposto a desafiar o poder do pai.'
    },
    {
      title: 'A REVOLTA DE CRONOS',
      content: 'Cronos aceita o plano de Gaia e ataca Urano quando este se aproxima da Terra. O episódio encerra o domínio do primeiro soberano celeste.'
    },
    {
      title: 'O FIM DE UMA ERA',
      content: 'Com a queda de Urano, Cronos assume o poder. A soberania passa para uma nova geração divina, mas o medo de perder o trono continuará presente.'
    },
    {
      title: 'CONSEQUÊNCIAS MITOLÓGICAS',
      content: 'O episódio está ligado ao nascimento de novas entidades e à origem de Afrodite em uma das versões da tradição grega. Também estabelece o tema da sucessão violenta entre gerações divinas.'
    },
    {
      title: 'CONEXÕES',
      content: 'Este acontecimento se conecta ao nascimento dos Titãs, ao reinado de Cronos e, posteriormente, à Titanomaquia.'
    }
  ]
},

{
  period: 'ERA DOS TITÃS',
  id: 'reinado-cronos',
  title: 'O reinado de Cronos',
  short: 'Cronos',
  subtitle: 'A geração dos Titãs',
  symbol: '⌛',
  location: 'O domínio dos Titãs',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Saturn_Devouring_His_Son.jpg',
  imageAlt: 'Antiga representação de Cronos e Reia',
  source: 'https://commons.wikimedia.org/wiki/File:Rhea_handing_a_swaddled_stone_to_Cronus,_Attic_terracotta_pelike,_c._460%E2%80%93450_BC,_Met_06.1021.144.jpg_(cropped).jpg',

  description: 'Cronos, filho de Urano e Gaia, toma o poder e estabelece o domínio dos Titãs. Entretanto, temendo uma profecia segundo a qual seria derrotado por um de seus próprios filhos, passa a devorar cada criança que nasce de sua união com Reia.',

  characters: ['cronos', 'reia', 'zeus', 'hestia', 'demeter', 'hera', 'hades', 'poseidon', 'urano', 'gaia'],

  detail: 'A tentativa de Cronos de impedir a própria queda acaba preparando o caminho para sua derrota. Reia consegue salvar Zeus, que crescerá e desafiará o domínio dos Titãs.',

  sections: [
    {
      title: 'CONTEXTO',
      content: 'Depois de se rebelar contra Urano, seu pai, Cronos assume o poder sobre o cosmos. Filho de Gaia e Urano, ele pertence à geração dos Titãs e se torna uma das figuras centrais da mitologia grega. Seu governo representa uma nova etapa na sucessão das divindades que controlam o universo.'
    },
    {
      title: 'A TOMADA DO PODER',
      content: 'Com o auxílio de Gaia, Cronos enfrenta Urano e o derrota, tornando-se o novo soberano. Esse acontecimento representa a passagem do domínio de uma geração divina para outra. Entretanto, a ascensão de Cronos também inaugura um ciclo de violência e disputas familiares que marcará seu próprio reinado.'
    },
    {
      title: 'A PROFECIA E OS FILHOS',
      content: 'Cronos recebe a previsão de que seria destronado por um de seus próprios filhos, repetindo o destino de Urano. Temendo perder o poder, decide devorar cada criança que nasce de sua união com Reia. Assim, Héstia, Deméter, Hera, Hades e Poseidon são engolidos pelo próprio pai ainda recém-nascidos.'
    },
    {
      title: 'O NASCIMENTO DE ZEUS',
      content: 'Quando Zeus nasce, Reia decide impedir que ele tenha o mesmo destino dos irmãos. Com a ajuda de Gaia, esconde a criança e entrega a Cronos uma pedra envolvida em tecidos, fazendo-o acreditar que estava engolindo o filho. Zeus cresce escondido, longe do domínio direto do pai.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'A sobrevivência de Zeus representa o início da queda de Cronos. Quando cresce, Zeus confronta o soberano e consegue fazer com que ele liberte os filhos que havia devorado. A reunião dos irmãos prepara o conflito entre os deuses olímpicos e os Titãs, conhecido como Titanomaquia.'
    },
    {
      title: 'CONEXÕES',
      content: 'O reinado de Cronos está diretamente ligado à queda de Urano, à profecia sobre sua própria derrota, ao nascimento de Zeus e à libertação dos filhos de Reia. Esses acontecimentos conduzem à Titanomaquia e à futura ascensão dos deuses olímpicos.'
    }
  ]
},
 
{
  period: 'ERA DOS TITÃS',
  id: 'nascimento-zeus',
  title: 'O nascimento de Zeus',
  short: 'Reia desafia o destino imposto por Cronos.',
  subtitle: 'A criança escondida que mudaria o mundo',
  symbol: '⚡',
  location: 'Creta, segundo algumas tradições',
  image: '',
  imageAlt: 'Representação mitológica do nascimento de Zeus',
  source: 'Teogonia, de Hesíodo',
  description: 'Após tomar o poder de Urano, Cronos recebe uma profecia: um de seus próprios filhos o derrubaria. Dominado pelo medo, passa a devorar cada criança que nasce de sua união com Reia. Mas, quando Zeus está prestes a nascer, Reia decide desafiar o destino.',
  characters: ['cronos', 'reia', 'zeus'],
  detail: 'O nascimento de Zeus marca o início da transformação que levaria ao fim do domínio dos Titãs.',
  sections: [
    {
      title: 'A PROFECIA',
      content: 'Cronos havia conquistado o poder ao enfrentar seu próprio pai, Urano. Porém, uma profecia anunciava que ele também seria destronado por um de seus descendentes. O antigo soberano passa a temer a própria família.'
    },
    {
      title: 'O MEDO DE CRONOS',
      content: 'Para impedir que a profecia se cumprisse, Cronos devorava os filhos assim que nasciam. Héstia, Deméter, Hera, Hades e Poseidon foram engolidos por ele.'
    },
    {
      title: 'A DECISÃO DE REIA',
      content: 'Quando engravida novamente, Reia decide proteger a última criança. Ela procura ajuda e prepara um plano para impedir que Cronos devore o recém-nascido.'
    },
    {
      title: 'O NASCIMENTO ESCONDIDO',
      content: 'Zeus nasce em segredo. Em algumas tradições, Reia o leva para Creta, onde a criança é escondida e protegida enquanto cresce longe do alcance de Cronos.'
    },
    {
      title: 'A PEDRA ENROLADA',
      content: 'Reia entrega a Cronos uma pedra envolvida em panos, fingindo que se trata do bebê. Sem perceber o engano, ele engole a pedra e acredita ter eliminado o último filho.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'Zeus sobrevive e cresce em segredo. Sua existência representa a possibilidade de romper o ciclo de violência entre as gerações divinas.'
    },
    {
      title: 'CONEXÕES',
      content: 'O nascimento de Zeus prepara o caminho para o confronto com Cronos, a libertação de seus irmãos e a futura Titanomaquia.'
    }
  ]
},

{
  period: 'ERA DOS TITÃS',
  id: 'libertacao-deuses',
  title: 'A libertação dos deuses',
  short: 'Zeus enfrenta Cronos e liberta seus irmãos.',
  subtitle: 'O começo do fim do domínio dos Titãs',
  symbol: '⚡',
  location: 'Monte Olimpo e mundo primordial',
  image: '',
  imageAlt: 'Representação mitológica da libertação dos deuses',
  source: 'Teogonia, de Hesíodo',
  description: 'Depois de crescer longe do domínio de Cronos, Zeus retorna para enfrentar o pai. Com a ajuda de Métis, consegue fazer Cronos devolver os filhos que havia devorado. A antiga geração divina começa a ruir.',
  characters: ['zeus', 'cronos', 'reia', 'poseidon', 'hades', 'hera', 'demeter', 'hestia'],
  detail: 'A libertação dos filhos de Cronos reúne os futuros deuses olímpicos e prepara a guerra pela soberania do universo.',
  sections: [
    {
      title: 'O RETORNO DE ZEUS',
      content: 'Já adulto, Zeus decide enfrentar o domínio de Cronos. Ele não pretende apenas sobreviver à profecia: pretende libertar seus irmãos e transformar a ordem estabelecida.'
    },
    {
      title: 'A AJUDA DE MÉTIS',
      content: 'Segundo a tradição de Hesíodo, Métis ajuda Zeus a preparar uma substância que faz Cronos devolver aquilo que havia engolido. O plano permite que os filhos do Titã retornem à liberdade.'
    },
    {
      title: 'A LIBERTAÇÃO DOS IRMÃOS',
      content: 'Héstia, Deméter, Hera, Hades e Poseidon são libertados. Os irmãos se reencontram e passam a se unir em torno de Zeus contra o poder de Cronos.'
    },
    {
      title: 'UMA NOVA ALIANÇA',
      content: 'A libertação dos deuses transforma uma disputa familiar em um conflito entre gerações. Zeus reúne aliados para desafiar os Titãs e conquistar o controle do cosmos.'
    },
    {
      title: 'A PREPARAÇÃO PARA A GUERRA',
      content: 'Zeus procura aliados entre as forças primordiais. A libertação dos Ciclopes e dos Hecatônquiros, que haviam sido aprisionados por Urano, será decisiva para o confronto que se aproxima.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'A antiga autoridade de Cronos é contestada. Os deuses libertados passam a integrar uma nova força divina, preparando o cenário para a Titanomaquia.'
    },
    {
      title: 'CONEXÕES',
      content: 'Este episódio conecta o nascimento de Zeus, o reinado de Cronos e a Titanomaquia, que decidirá quem governará o universo.'
    }
  ]
},

{
  period: 'ERA DOS TITÃS',
  id: 'libertacao-aliados',
  title: 'A libertação dos Ciclopes e Hecatônquiros',
  short: 'Zeus conquista aliados entre as antigas forças primordiais.',
  subtitle: 'O despertar dos antigos prisioneiros',
  symbol: '⚡',
  location: 'Tártaro, o abismo primordial',
  image: 'https://s3-eu-west-2.amazonaws.com/ngs-mw-prod-v2/6/92/45296/45296.jpg',
  imageAlt: 'Ciclopes forjando armas para os deuses, na pintura de Jacopo Zucchi',
  source: 'Teogonia, de Hesíodo',
  description: 'Antes de enfrentar os Titãs, Zeus desce ao Tártaro e liberta os Ciclopes e os Hecatônquiros, seres de força extraordinária que haviam sido aprisionados. Em troca de sua liberdade, essas antigas criaturas passam a lutar ao lado dos deuses.',
  characters: ['zeus', 'cronos', 'gaia'],
  detail: 'A libertação dos antigos prisioneiros transforma o equilíbrio de forças e oferece aos olímpicos aliados fundamentais para a guerra.',
  sections: [
    {
      title: 'OS PRISIONEIROS DO TÁRTARO',
      content: 'Os Ciclopes e os Hecatônquiros eram descendentes de Gaia e Urano. Temidos por sua aparência e poder, haviam sido aprisionados nas profundezas do Tártaro. Segundo Hesíodo, Cronos também os manteve presos após tomar o poder.'
    },
    {
      title: 'A DECISÃO DE ZEUS',
      content: 'Ao preparar a luta contra os Titãs, Zeus percebe que precisará de forças capazes de enfrentar a antiga geração divina. Por isso, decide libertar os seres mantidos no abismo.'
    },
    {
      title: 'OS CICLOPES',
      content: 'Os Ciclopes eram artesãos extraordinários. Como forma de gratidão, forjam para Zeus o trovão e o relâmpago, para Poseidon o tridente e para Hades um elmo que o torna invisível.'
    },
    {
      title: 'OS HECATÔNQUIROS',
      content: 'Conhecidos como seres de cem braços e cinquenta cabeças, os Hecatônquiros possuíam uma força imensa. Sua capacidade de lançar enormes rochas os tornaria decisivos nos combates contra os Titãs.'
    },
    {
      title: 'UMA NOVA ALIANÇA',
      content: 'Livres do cativeiro, os antigos prisioneiros se unem a Zeus e aos demais deuses. A aliança reúne diferentes gerações de seres divinos contra o domínio de Cronos.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'Os olímpicos agora possuem armas extraordinárias e aliados de força incomparável. A disputa pelo poder deixa de ser apenas uma revolta familiar e se transforma em uma guerra entre gerações divinas.'
    },
    {
      title: 'CONEXÕES',
      content: 'A libertação dos antigos prisioneiros prepara o início da Titanomaquia e explica a origem das armas mais conhecidas de Zeus, Poseidon e Hades.'
    }
  ]
},

{
  period: 'TITANOMAQUIA',
  id: 'inicio-titanomaquia',
  title: 'O início da Titanomaquia',
  short: 'Olímpicos e Titãs entram em guerra pelo domínio do universo.',
  subtitle: 'A batalha entre duas gerações divinas',
  symbol: '⚔',
  location: 'Monte Ótris e Monte Olimpo',
  image: '',
  imageAlt: 'Representação artística da Titanomaquia',
  source: 'Teogonia, de Hesíodo',
  description: 'Com seus irmãos libertados e novos aliados ao seu lado, Zeus desafia o poder de Cronos. De um lado estão os antigos Titãs, liderados por Cronos; do outro, Zeus e os deuses que desejam estabelecer uma nova ordem. Começa a Titanomaquia, a grande guerra divina.',
  characters: ['zeus', 'cronos', 'poseidon', 'hades', 'hera', 'demeter', 'hestia', 'gaia'],
  detail: 'A Titanomaquia representa o confronto entre a antiga ordem dos Titãs e a geração de deuses que dará origem ao domínio olímpico.',
  sections: [
    {
      title: 'DUAS GERAÇÕES EM CONFLITO',
      content: 'A disputa reúne os Titãs, representantes da antiga ordem divina, e os filhos de Cronos, liderados por Zeus. O conflito ultrapassa uma simples disputa pelo trono: está em jogo o controle do cosmos.'
    },
    {
      title: 'O MONTE ÓTRIS',
      content: 'Os Titãs estabelecem sua posição no Monte Ótris, enquanto os aliados de Zeus se organizam a partir do Monte Olimpo. Esses dois lugares passam a simbolizar os lados opostos da guerra.'
    },
    {
      title: 'O PODER DOS OLÍMPICOS',
      content: 'Zeus conta com o trovão e o relâmpago forjados pelos Ciclopes. Poseidon recebe seu tridente, enquanto Hades possui o elmo da invisibilidade. Os Hecatônquiros também se tornam aliados poderosos.'
    },
    {
      title: 'UMA GUERRA PROLONGADA',
      content: 'Na narrativa de Hesíodo, o conflito se estende por dez anos. Os combates envolvem forças capazes de abalar a própria estrutura do mundo, tornando a guerra uma disputa de proporções cósmicas.'
    },
    {
      title: 'O DESTINO DO UNIVERSO',
      content: 'Nenhum dos lados consegue estabelecer rapidamente uma vitória definitiva. A guerra exige resistência, alianças e o uso de poderes que ultrapassam a capacidade dos mortais.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'A Titanomaquia coloca em confronto direto o domínio de Cronos e o projeto de uma nova ordem liderada por Zeus. Seu desfecho determinará quem governará os deuses e o universo.'
    },
    {
      title: 'CONEXÕES',
      content: 'O início da guerra conduz à batalha decisiva contra os Titãs e à futura ascensão de Zeus como soberano do Olimpo.'
    }
  ]
},
 
{
  period: 'GUERRA DIVINA',
  id: 'titanomaquia',
  title: 'A Titanomaquia',
  short: 'Titanomaquia',
  subtitle: 'Deuses contra Titãs',
  symbol: '⚔',
  location: 'O confronto entre os deuses olímpicos e os Titãs',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Titanernes%20fald.jpg',
  imageAlt: 'Pintura histórica representando a queda dos Titãs',
  source: 'https://commons.wikimedia.org/wiki/File:Titanernes%20fald.jpg',

  description: 'Após libertar seus irmãos do interior de Cronos, Zeus lidera uma revolta contra o domínio dos Titãs. Começa uma guerra grandiosa que coloca duas gerações de divindades em confronto pelo controle do cosmos.',

  characters: ['zeus', 'cronos', 'poseidon', 'hades', 'gaia', 'urano'],

  detail: 'A Titanomaquia transforma a ordem divina. Com a vitória de Zeus e seus aliados, o domínio dos Titãs chega ao fim e uma nova geração assume o controle do universo.',

  sections: [
    {
      title: 'CONTEXTO',
      content: 'Depois de crescer e alcançar poder suficiente para enfrentar Cronos, Zeus inicia uma revolta contra o governo dos Titãs. Seus irmãos, libertados após terem sido devorados pelo pai, unem-se a ele. O conflito representa a disputa entre a antiga geração divina e a nova geração que busca assumir o controle do cosmos.'
    },
    {
      title: 'AS ALIANÇAS',
      content: 'Zeus reúne seus irmãos e outros aliados para enfrentar os Titãs. Entre os apoiadores decisivos estão os Ciclopes e os Hecatônquiros, que haviam sido aprisionados por Urano e posteriormente mantidos sob restrição por Cronos. Gaia também desempenha um papel importante ao orientar os acontecimentos que favorecem a nova geração.'
    },
    {
      title: 'A GUERRA DOS DEZ ANOS',
      content: 'Segundo a Teogonia de Hesíodo, o confronto se estende por dez anos. As forças dos Titãs e dos deuses liderados por Zeus lutam pelo domínio do universo. A narrativa descreve uma batalha de proporções cósmicas, marcada pelo choque entre forças divinas e pela tentativa de estabelecer uma nova ordem.'
    },
    {
      title: 'O PAPEL DOS CICLOPES E HECATÔNQUIROS',
      content: 'Os Ciclopes recompensam Zeus, Poseidon e Hades com armas extraordinárias: o raio para Zeus, o tridente para Poseidon e o elmo que permite a invisibilidade para Hades. Os Hecatônquiros, seres de força extraordinária e cem braços, também participam do combate e ajudam a enfraquecer os Titãs.'
    },
    {
      title: 'A VITÓRIA DOS OLÍMPICOS',
      content: 'Com o apoio de seus aliados, Zeus e os deuses olímpicos conseguem derrotar os Titãs. Muitos dos derrotados são lançados ao Tártaro, que passa a funcionar como lugar de aprisionamento das antigas forças derrotadas. A vitória encerra o domínio de Cronos e estabelece Zeus como soberano da nova ordem divina.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'A vitória dos olímpicos marca uma transformação fundamental na mitologia grega. Zeus assume a autoridade sobre os deuses, enquanto seus irmãos passam a ocupar posições centrais na organização do cosmos. A antiga geração perde o poder, e uma nova estrutura divina começa a se consolidar.'
    },
    {
      title: 'CONEXÕES',
      content: 'A Titanomaquia é consequência direta do reinado de Cronos e da sobrevivência de Zeus. Sua conclusão prepara a divisão dos domínios entre Zeus, Poseidon e Hades, além da consolidação do Monte Olimpo como centro simbólico do poder dos deuses olímpicos.'
    }
  ]
},

  
{
  period: 'TITANOMAQUIA',
  id: 'batalha-decisiva',
  title: 'A batalha decisiva',
  short: 'O poder dos olímpicos começa a superar os Titãs.',
  subtitle: 'O trovão que abalou o cosmos',
  symbol: '⚡',
  location: 'Entre o Monte Ótris e o Monte Olimpo',
  image: 'https://collections.louvre.fr/media/cache/small/0000000021/0000060579/0000846194_OG.JPG',
  imageAlt: 'Júpiter lançando seus raios contra os Titãs, pintura de Charles Lamy, 1735',  source: 'Teogonia, de Hesíodo',
  description: 'Após dez anos de guerra sem uma vitória definitiva, a intervenção dos Hecatônquiros muda o equilíbrio do conflito. Com seus cem braços, eles lançam enormes rochas contra os Titãs, enquanto Zeus desencadeia o poder de seus trovões e relâmpagos.',
  characters: ['zeus', 'cronos', 'poseidon', 'hades', 'gaia'],
  detail: 'A união entre a força dos Hecatônquiros e o poder de Zeus conduz os olímpicos à vitória.',
  sections: [
    {
      title: 'DEZ ANOS DE CONFRONTO',
      content: 'A guerra se prolonga por dez anos. Os Titãs resistem no Monte Ótris, enquanto os deuses liderados por Zeus combatem a partir do Olimpo. Nenhum dos lados consegue decidir o conflito.'
    },
    {
      title: 'A ENTRADA DOS HECATÔNQUIROS',
      content: 'Com a orientação de Gaia, Zeus traz os três Hecatônquiros de volta à luz. Coto, Briareu e Giges se unem aos olímpicos e oferecem uma força que os Titãs dificilmente poderiam enfrentar.'
    },
    {
      title: 'A CHUVA DE ROCHAS',
      content: 'Os Hecatônquiros lançam centenas de enormes rochas contra os adversários. A violência dos ataques transforma o campo de batalha e rompe o equilíbrio que havia persistido durante anos.'
    },
    {
      title: 'O PODER DE ZEUS',
      content: 'Zeus combate com trovões, relâmpagos e seu raio devastador. A terra treme, o mar se agita e o céu parece participar da destruição provocada pelo confronto divino.'
    },
    {
      title: 'O COLAPSO DOS TITÃS',
      content: 'A combinação dos ataques de Zeus e dos Hecatônquiros enfraquece as forças da antiga geração. Os olímpicos finalmente conseguem superar a resistência dos Titãs.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'A vitória dos olímpicos se torna possível. O domínio de Cronos está prestes a terminar, abrindo caminho para uma nova organização do universo.'
    },
    {
      title: 'CONEXÕES',
      content: 'A batalha decisiva conduz à derrota dos Titãs, ao aprisionamento de parte da antiga geração divina e à consolidação do poder de Zeus.'
    }
  ]
},

{
  period: 'NOVA ORDEM DIVINA',
  id: 'queda-titas',
  title: 'A queda dos Titãs',
  short: 'Zeus derrota a antiga geração e assume o poder.',
  subtitle: 'O fim de uma era e o nascimento de outra',
  symbol: '♜',
  location: 'Tártaro e mundo divino',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cornelis_Cornelisz._van_Haarlem_-_The_Fall_of_the_Titans_-_Google_Art_Project.jpg',
  imageAlt: 'A queda dos Titãs, pintura de Cornelis van Haarlem, 1588–1590',  source: 'Teogonia, de Hesíodo',
  description: 'Com a vitória dos olímpicos, o domínio dos Titãs chega ao fim. Zeus e seus aliados assumem o controle do universo, enquanto muitos dos antigos adversários são lançados nas profundezas do Tártaro, onde passam a ser vigiados pelos Hecatônquiros.',
  characters: ['zeus', 'cronos', 'poseidon', 'hades', 'gaia'],
  detail: 'A derrota dos Titãs encerra a antiga disputa entre gerações divinas e estabelece as bases para o governo olímpico.',
  sections: [
    {
      title: 'O FIM DA GUERRA',
      content: 'Depois de um longo conflito, os olímpicos vencem a Titanomaquia. A antiga autoridade dos Titãs é destruída e Zeus emerge como a principal força da nova geração divina.'
    },
    {
      title: 'O DESTINO DOS VENCIDOS',
      content: 'Na narrativa de Hesíodo, os Titãs derrotados são lançados nas profundezas do Tártaro e presos por correntes. Os Hecatônquiros passam a atuar como seus guardiões.'
    },
    {
      title: 'O TÁRTARO',
      content: 'O Tártaro é apresentado como uma região abissal, distante do mundo dos deuses e dos mortais. Seu papel passa a ser o de prisão para forças consideradas perigosas à nova ordem.'
    },
    {
      title: 'O DESTINO DE CRONOS',
      content: 'Cronos aparece entre as figuras associadas à antiga geração derrotada. Seu destino, porém, varia conforme as tradições mitológicas: algumas narrativas posteriores apresentam uma versão diferente de seu futuro.'
    },
    {
      title: 'ATLAS E SUA PUNIÇÃO',
      content: 'Atlas, um dos Titãs, recebe um destino particular. Em vez de simplesmente compartilhar o mesmo confinamento dos demais, é condenado a sustentar o céu sobre os ombros.'
    },
    {
      title: 'UMA NOVA SOBERANIA',
      content: 'Com a vitória, Zeus passa a exercer a autoridade suprema entre os deuses. A ordem olímpica começa a se consolidar, embora o universo ainda reserve novos conflitos e desafios.'
    },
    {
      title: 'CONEXÕES',
      content: 'A queda dos Titãs prepara a ascensão dos olímpicos e a divisão dos domínios do universo entre Zeus, Poseidon e Hades.'
    }
  ]
},

{
  period: 'NOVA ORDEM DIVINA',
  id: 'ascensao-olimpicos',
  title: 'A ascensão dos olímpicos',
  short: 'Olímpicos',
  subtitle: 'A divisão dos domínios',
  symbol: '♛',
  location: 'Monte Olimpo e os domínios do cosmos',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jacopo_zucchi,_gli_dei_dell%27olimpo_con_ercole_e_le_muse,_1576_ca.,_su_rame,_01.jpg',  imageAlt: 'Pintura clássica dos deuses reunidos no Monte Olimpo',
  imageAlt: 'Os deuses do Olimpo com Hércules e as Musas, de Jacopo Zucchi, século XVI',
  source: 'https://commons.wikimedia.org/wiki/File:James_Thornhill_(1675-1676-1734)_(circle_of)_-_The_Gods_on_Mount_Olympus_-_1975-211_-_Portsmouth_Museums_and_Visitor_Services.jpg',

  description: 'Após a vitória na Titanomaquia, Zeus e seus irmãos estabelecem uma nova ordem divina. Os grandes domínios do universo são distribuídos entre os principais deuses, enquanto o Olimpo se consolida como centro do poder celestial.',

  characters: ['zeus', 'poseidon', 'hades', 'hera', 'demeter', 'hestia'],

  detail: 'A nova geração assume o controle do cosmos. Zeus governa os céus, Poseidon domina os mares e Hades passa a reinar sobre o mundo dos mortos.',

  sections: [
    {
      title: 'CONTEXTO',
      content: 'Com a derrota de Cronos e dos Titãs que se opuseram a Zeus, a antiga ordem divina chega ao fim. Os vencedores precisam estabelecer uma nova organização para o universo. Zeus emerge como a principal autoridade entre os deuses, dando início ao domínio olímpico.'
    },
    {
      title: 'A DIVISÃO DO COSMOS',
      content: 'Segundo tradições da mitologia grega, Zeus, Poseidon e Hades dividem os grandes domínios do universo por sorteio. Zeus recebe o céu, Poseidon fica com o mar e Hades recebe o mundo subterrâneo dos mortos. A Terra e o Olimpo permanecem espaços compartilhados pelos deuses.'
    },
    {
      title: 'O GOVERNO DE ZEUS',
      content: 'Zeus assume a posição de soberano dos deuses e governante dos céus. Associado ao trovão, ao raio, à justiça e à autoridade, passa a exercer poder sobre a ordem divina. Seu governo, entretanto, não significa ausência de conflitos: disputas, rivalidades e desafios continuam presentes nas narrativas mitológicas.'
    },
    {
      title: 'OS DOMÍNIOS DOS DEUSES',
      content: 'Poseidon governa os mares e está associado aos terremotos e às tempestades marítimas. Hades governa o mundo dos mortos, mantendo a ordem do reino subterrâneo. Hera ocupa uma posição central entre as divindades, associada ao casamento e à realeza. Deméter representa a agricultura e a fertilidade da terra, enquanto Héstia está ligada ao lar e à chama doméstica.'
    },
    {
      title: 'O MONTE OLIMPO',
      content: 'O Monte Olimpo torna-se a morada simbólica dos principais deuses. Ali, as divindades se reúnem, celebram, discutem e interferem nos acontecimentos do mundo mortal. O Olimpo representa o centro da autoridade divina, embora nem todos os deuses tenham nele sua morada permanente.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'A divisão dos domínios estabelece uma nova estrutura de poder no universo mitológico. A geração olímpica passa a ocupar o centro das narrativas, influenciando a natureza, os destinos humanos, as guerras e as relações entre mortais e imortais.'
    },
    {
      title: 'CONEXÕES',
      content: 'A ascensão dos olímpicos é consequência direta da Titanomaquia e da queda de Cronos. A nova ordem divina prepara o cenário para os mitos de Hera, Atena, Apolo, Ártemis, Afrodite, Ares, Hermes, Dioniso e para as futuras histórias envolvendo heróis e mortais.'
    }
  ]
},

  
{
  period: 'ERA DOS HERÓIS',
  id: 'nascimento-herois',
  title: 'O nascimento dos grandes heróis',
  short: 'Heróis',
  subtitle: 'Mortais e imortais',
  symbol: '⚜',
  location: 'Reinos e terras da Grécia mítica',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Birth_of_Heracles_by_Jean_Jacques_Francois_Le_Barbier.jpg',  imageAlt: 'Hércules enfrentando a Hidra de Lerna em pintura de Ubaldo Gandolfi',
  source: 'https://commons.wikimedia.org/wiki/File:Ubaldo_Gandolfi_-_Hercules_and_the_Lernean_Hydra.jpg',

  description: 'Com a consolidação da ordem olímpica, as narrativas gregas passam a destacar figuras extraordinárias nascidas da relação entre deuses e mortais, além de humanos que alcançam feitos lendários. Perseu, Hércules e Teseu tornam-se protagonistas de histórias marcadas por monstros, provações, coragem e destino.',

  characters: ['perseu', 'hercules', 'teseu'],

  detail: 'Os heróis ocupam uma posição intermediária entre a humanidade e o divino. Suas histórias exploram os limites da força, da inteligência e da condição mortal.',

  sections: [
    {
      title: 'CONTEXTO',
      content: 'Com os deuses olímpicos estabelecidos como principais autoridades do cosmos, as narrativas mitológicas passam a explorar com frequência a relação entre divindades e seres humanos. Nesse cenário surgem os grandes ciclos heroicos, histórias que apresentam personagens capazes de realizar feitos extraordinários, mas que continuam sujeitos ao sofrimento, às escolhas e à morte.'
    },
    {
      title: 'A ORIGEM DOS HERÓIS',
      content: 'Muitos heróis gregos possuem ascendência divina. Hércules, por exemplo, é filho de Zeus com a mortal Alcmena. Perseu é filho de Zeus e Dânae. Outros heróis, como Teseu, possuem diferentes versões sobre sua origem. Essas genealogias aproximam o mundo dos deuses da experiência humana.'
    },
    {
      title: 'PERSEU E A MEDUSA',
      content: 'Perseu recebe a missão de enfrentar Medusa, uma das Górgonas, cujo olhar transforma em pedra aqueles que a encaram diretamente. Com auxílio divino e objetos especiais, consegue derrotá-la. Sua história representa a inteligência, a coragem e a capacidade de superar desafios aparentemente impossíveis.'
    },
    {
      title: 'HÉRCULES E SEUS TRABALHOS',
      content: 'Hércules, conhecido na tradição grega como Héracles, é lembrado por sua força extraordinária e pelos doze trabalhos que precisa realizar. Entre seus desafios estão derrotar o Leão de Nemeia, enfrentar a Hidra de Lerna e capturar Cérbero. Sua trajetória também é marcada por sofrimento, arrependimento e busca por redenção.'
    },
    {
      title: 'TESEU E O MINOTAURO',
      content: 'Teseu é conhecido por enfrentar o Minotauro, criatura que habitava o labirinto de Creta. Com a ajuda de Ariadne, consegue encontrar o caminho de volta após derrotar o monstro. O episódio tornou-se uma das narrativas mais conhecidas da mitologia grega e está associado à inteligência e à coragem do herói.'
    },
    {
      title: 'O PAPEL DOS DEUSES',
      content: 'Os deuses frequentemente interferem nas jornadas heroicas. Podem oferecer proteção, instrumentos, conselhos ou obstáculos. Essa relação revela que os heróis não controlam completamente seus destinos e que suas conquistas acontecem em um mundo onde as vontades divinas continuam exercendo influência.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'Os ciclos heroicos tornam-se fundamentais para a identidade cultural da Grécia antiga. Suas histórias explicam origens de cidades, famílias e tradições, além de explorar temas como honra, orgulho, justiça, sofrimento, coragem e os limites da condição humana.'
    },
    {
      title: 'CONEXÕES',
      content: 'As histórias dos heróis estão ligadas à ordem estabelecida pelos deuses olímpicos. Algumas narrativas também conduzem a grandes conflitos, como a Guerra de Troia, envolvendo personagens heroicos como Aquiles, Odisseu, Heitor e Agamêmnon.'
    }
  ]
},

  
{
  period: 'CICLO TROIANO',
  id: 'guerra-troia',
  title: 'A Guerra de Troia',
  short: 'Troia',
  subtitle: 'Uma das narrativas mais famosas',
  symbol: '🏛',
  location: 'Cidade de Troia, na Anatólia',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/The%20burning%20of%20Troy%2C%20Gillis%20Mostaert.jpeg',
  imageAlt: 'Pintura histórica da destruição de Troia',
  source: 'https://commons.wikimedia.org/wiki/File:Gillis_Mostaert_(I)_-_The_burning_of_Troy.jpg',

  description: 'A Guerra de Troia reúne heróis, reis e deuses em uma narrativa sobre honra, orgulho, destino e conflito. O ciclo troiano atravessa diferentes obras da tradição grega, tendo a Ilíada, de Homero, como uma de suas principais referências.',

  
characters: ['aquiles', 'heitor', 'helena', 'paris', 'agamemnon', 'odisseu'],

  detail: 'A guerra termina com a destruição de Troia, mas suas consequências continuam nas jornadas dos sobreviventes. A Ilíada não narra toda a guerra: concentra-se em um período específico do conflito.',

  sections: [
    {
      title: 'A ORIGEM DO CONFLITO',
      content: 'Segundo uma das versões mais conhecidas, o conflito tem suas raízes no casamento de Peleu e Tétis. Durante a celebração, Éris, deusa da discórdia, lança um pomo de ouro destinado à mais bela das deusas. Hera, Atena e Afrodite disputam o objeto, e Zeus determina que Páris, príncipe troiano, escolha entre elas.'
    },
    {
      title: 'O JULGAMENTO DE PÁRIS',
      content: 'Cada deusa oferece uma recompensa ao príncipe. Hera promete poder, Atena oferece sabedoria e vitória militar, enquanto Afrodite promete o amor da mulher mais bela do mundo, Helena. Páris escolhe Afrodite. Helena, esposa de Menelau, rei de Esparta, parte com Páris para Troia, acontecimento que provoca a mobilização dos reis gregos. As versões antigas divergem sobre as circunstâncias exatas dessa partida.'
    },
    {
      title: 'A FORMAÇÃO DOS EXÉRCITOS',
      content: 'Menelau busca recuperar Helena e conta com o apoio de seu irmão Agamêmnon, rei de Micenas. Diversos reis e guerreiros gregos se unem à expedição contra Troia. Entre eles estão Aquiles, Odisseu, Ájax e Diomedes. Do lado troiano, Heitor, filho do rei Príamo, torna-se um dos principais defensores da cidade.'
    },
    {
      title: 'A GUERRA E A IRA DE AQUILES',
      content: 'A Ilíada começa quando a guerra já dura anos. Seu foco é a ira de Aquiles, o maior guerreiro entre os gregos, após entrar em conflito com Agamêmnon. Aquiles abandona temporariamente o combate, enfraquecendo os exércitos gregos. A morte de Pátroclo, seu companheiro, leva o herói de volta à batalha e ao confronto decisivo com Heitor.'
    },
    {
      title: 'HEITOR E A QUEDA DOS HERÓIS',
      content: 'Heitor representa a defesa de Troia e a responsabilidade diante de sua família e de seu povo. Ele enfrenta Aquiles e acaba morto pelo guerreiro grego. A morte de Heitor é um dos momentos centrais da Ilíada, que também apresenta o sofrimento de Príamo ao buscar o corpo do filho. A obra termina com os funerais de Heitor, não com a queda da cidade.'
    },
    {
      title: 'O CAVALO DE TROIA',
      content: 'Em tradições posteriores ao relato da Ilíada, os gregos recorrem a uma estratégia atribuída a Odisseu: constroem um enorme cavalo de madeira e escondem guerreiros em seu interior. Os troianos levam o objeto para dentro da cidade, acreditando tratar-se de uma oferenda ou sinal de vitória. Durante a noite, os guerreiros saem do cavalo e facilitam a entrada do exército grego.'
    },
    {
      title: 'A QUEDA DE TROIA',
      content: 'A cidade é tomada e destruída pelos gregos. O rei Príamo é morto, muitos habitantes são mortos ou escravizados e os sobreviventes enfrentam destinos diferentes. A queda de Troia encerra o grande conflito, mas abre caminho para novas histórias sobre o retorno dos guerreiros às suas terras.'
    },
    {
      title: 'CONSEQUÊNCIAS',
      content: 'O fim da guerra dá origem a diversas narrativas sobre os sobreviventes. Odisseu enfrenta uma longa jornada de retorno, contada na Odisseia. Eneias, herói troiano, sobrevive à destruição e protagoniza tradições que posteriormente ganham destaque na literatura romana, especialmente na Eneida, de Virgílio.'
    },
    {
      title: 'CONEXÕES',
      content: 'O ciclo troiano reúne personagens e acontecimentos ligados à geração dos grandes heróis. Conecta-se às narrativas sobre Aquiles, Odisseu, Helena, Páris e os deuses olímpicos, mostrando como as decisões divinas e humanas se cruzam na construção dos destinos.'
    }
  ]
},
{
  period: 'CICLO DOS ARGONAUTAS', id: 'expedicao-argonautas', title: 'A expedição dos Argonautas',
  short: 'Argonautas', subtitle: 'A busca pelo velocino de ouro', symbol: '⚓',
  location: 'Iolco, Lemnos, Cólquida e o mar Egeu',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Argonauts.jpg',
  imageAlt: 'Representação artística da expedição dos Argonautas',
  source: 'https://www.theoi.com/Text/Apollodorus1.html',
  description: 'Jasão reúne um grupo de heróis para recuperar o velocino de ouro e reivindicar seu lugar em Iolco. A expedição transforma o mar em espaço de prova, encontro e perigo.',
  characters: ['jason', 'orfeu', 'atalanta', 'hercules', 'hermes', 'medeia'],
  detail: 'O ciclo preserva versões diferentes. A narrativa mais conhecida foi transmitida por Apolônio de Rodes, mas seus episódios circularam em tradições anteriores.',
  sections: [
    { title: 'O DIREITO AO TRONO', content: 'Jasão retorna a Iolco e encontra o poder nas mãos de Pélias. Para afastá-lo, o rei impõe uma tarefa quase impossível: trazer da distante Cólquida o velocino de ouro, símbolo de autoridade e legitimidade.' },
    { title: 'A TRIPULAÇÃO', content: 'Jasão reúne heróis de várias regiões, conhecidos como Argonautas por viajarem a bordo da nau Argo. Entre os nomes associados à expedição estão Héracles, Orfeu e os Dióscuros. A composição do grupo varia conforme a fonte.' },
    { title: 'A CHEGADA À CÓLQUIDA', content: 'O rei Eetes exige provas para entregar o velocino. Jasão precisa enfrentar tarefas extraordinárias e recebe ajuda de Medeia, conhecedora de artes mágicas. A aliança torna-se decisiva, mas prepara conflitos posteriores.' },
    { title: 'RETORNO E CONSEQUÊNCIAS', content: 'A fuga com o velocino não encerra a história. O retorno envolve perseguição, perdas e novas versões sobre o destino dos participantes. O mito explora o custo da ambição e a instabilidade das alianças.' }
  ]
},
{
  period: 'ERA DOS HERÓIS', id: 'doze-trabalhos-heracles', title: 'Os doze trabalhos de Héracles',
  short: 'Héracles', subtitle: 'Penitência, força e redenção', symbol: '✦',
  location: 'Peloponeso, Grécia e regiões míticas',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hercules_Farnese.jpg',
  imageAlt: 'Estátua de Héracles em repouso após seus trabalhos',
  source: 'https://www.theoi.com/Heros/Herakles.html',
  description: 'Héracles enfrenta uma sequência de tarefas impostas por Euristeu. O ciclo reúne monstros, viagens e provas que testam força, inteligência e resistência.',
  characters: ['hercules', 'zeus', 'hera', 'hermes', 'atena'],
  detail: 'As listas e a ordem dos trabalhos variam entre autores antigos. A tradição mais conhecida reúne doze tarefas, da captura do Leão de Nemeia à descida ao mundo dos mortos.',
  sections: [
    { title: 'UMA VIDA MARCADA PELOS DEUSES', content: 'Filho de Zeus e da mortal Alcmena, Héracles enfrenta a hostilidade de Hera. Após um episódio de loucura e violência, recebe tarefas como forma de expiação. O mito transforma sua trajetória em reflexão sobre culpa, limite e reparação.' },
    { title: 'AS PRIMEIRAS PROVAS', content: 'Entre as tarefas estão derrotar o Leão de Nemeia, vencer a Hidra de Lerna, capturar a Corça de Cerineia e dominar o Javali de Erimanto. Cada prova exige uma estratégia diferente e mostra que força sem inteligência não basta.' },
    { title: 'O MUNDO ALÉM DO HUMANO', content: 'Os trabalhos levam Héracles a regiões distantes e ao próprio Hades, de onde precisa trazer Cérbero. O herói atravessa fronteiras entre o mundo dos vivos e dos mortos.' },
    { title: 'O LEGADO DO HERÓI', content: 'Depois de sua morte, Héracles é recebido entre os deuses em algumas versões. Sua trajetória tornou-se símbolo de resistência, mas também expõe o preço de uma glória construída por provas extremas.' }
  ]
},
{
  period: 'ERA DOS HERÓIS', id: 'teseu-minotauro', title: 'Teseu e o labirinto de Creta',
  short: 'Minotauro', subtitle: 'O herói diante da criatura e do poder de Minos', symbol: '⌁',
  location: 'Atenas e Cnossos, na ilha de Creta',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/BLW_Theseus_and_the_Minotaur.jpg',
  imageAlt: 'Teseu enfrentando o Minotauro em representação artística',
  source: 'https://www.theoi.com/Heros/Theseus.html',
  description: 'A jornada de Teseu reúne a formação de um herói ateniense, a violência do tributo imposto por Creta e a travessia do labirinto construído por Dédalo.',
  characters: ['teseu', 'minotauro', 'poseidon', 'atena', 'ariadne', 'dedalo'],
  detail: 'O mito possui versões distintas sobre a origem do Minotauro, o papel de Ariadne e o retorno de Teseu a Atenas.',
  sections: [
    { title: 'O TRIBUTO A CRETA', content: 'Atenas é obrigada a enviar jovens a Creta como tributo ao rei Minos. Os relatos variam quanto ao motivo e à periodicidade, mas convergem na imagem de uma cidade submetida a uma obrigação cruel.' },
    { title: 'O LABIRINTO', content: 'Dédalo constrói uma estrutura tão complexa que quem entra dificilmente encontra a saída. No centro vive o Minotauro, criatura mantida longe da cidade.' },
    { title: 'ARIADNE E O FIO', content: 'Ariadne ajuda Teseu a atravessar o labirinto oferecendo um fio para marcar o caminho de volta. A ajuda torna possível vencer a criatura e retornar, mas o destino de Ariadne muda conforme as versões.' },
    { title: 'O RETORNO A ATENAS', content: 'Teseu esquece, em uma das versões mais conhecidas, de trocar as velas do navio. Egeu acredita que o filho morreu e se lança ao mar que passa a levar seu nome. A vitória chega acompanhada de uma perda.' }
  ]
},
{
  period: 'CICLO DE RETORNOS', id: 'odisseia-retorno', title: 'A Odisseia e o retorno de Odisseu',
  short: 'Odisseia', subtitle: 'Dez anos entre a guerra e a casa', symbol: '⌂',
  location: 'Do mar Egeu à ilha de Ítaca',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Odysseus_and_the_Sirens_by_Herbert_James_Draper.jpg',
  imageAlt: 'Odisseu diante das sereias em pintura de Herbert James Draper',
  source: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0135',
  description: 'Depois da queda de Troia, Odisseu tenta regressar a Ítaca. A viagem transforma o herói em alguém testado pela memória, pela perda, pela tentação e pela distância de sua comunidade.',
  characters: ['odisseu', 'telemaco', 'poseidon', 'atena', 'penelope', 'circe', 'polifemo'],
  detail: 'A Odisseia, atribuída a Homero, investiga hospitalidade, identidade, astúcia, memória e o significado de voltar para casa.',
  sections: [
    { title: 'UM RETORNO INTERROMPIDO', content: 'A viagem de Odisseu se prolonga por dez anos após a guerra. A hostilidade de Poseidon, decisões dos companheiros e encontros extraordinários afastam o herói de Ítaca.' },
    { title: 'PROVAS DE ASTÚCIA', content: 'Odisseu enfrenta o Ciclope Polifemo, as sereias, Circe e a passagem entre Cila e Caríbdis. Em muitos episódios, a sobrevivência depende menos da força do que da capacidade de interpretar situações e controlar impulsos.' },
    { title: 'ÍTACA SEM SEU REI', content: 'Enquanto isso, Penélope enfrenta pretendentes que ocupam seu palácio. Telêmaco amadurece ao buscar notícias do pai. A ausência de Odisseu desorganiza a casa e a comunidade política.' },
    { title: 'RECONHECIMENTO E REINTEGRAÇÃO', content: 'Odisseu retorna disfarçado, revela sua identidade e enfrenta os pretendentes. O reencontro com Penélope e Telêmaco encerra a viagem, mas a restauração da ordem em Ítaca também exige lidar com as consequências da violência.' }
  ]
}
]


events.sort((a, b) => {
  const sequence = [
    'caos-primordial', 'surgimento-gaia', 'nascimento-titas', 'queda-urano',
    'reinado-cronos', 'nascimento-zeus', 'libertacao-deuses', 'libertacao-aliados',
    'inicio-titanomaquia', 'titanomaquia', 'batalha-decisiva', 'queda-titas',
    'ascensao-olimpicos', 'nascimento-herois', 'expedicao-argonautas',
    'doze-trabalhos-heracles', 'teseu-minotauro', 'guerra-troia', 'odisseia-retorno'
  ]
  return sequence.indexOf(a.id) - sequence.indexOf(b.id)
})

const topicContents = {
  'A origem da Filosofia': {
    eyebrow: 'FILOSOFIA / FUNDAMENTOS',
    title: 'A origem da Filosofia',
    period: 'Da Antiguidade ao período helenístico · c. século VI–III a.C.',
    area: 'História da Filosofia',
    readingTime: '25 MIN DE LEITURA',
    subtitle: 'Como diferentes perguntas sobre a natureza, a verdade e a vida deram forma a uma tradição de pensamento.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%20School%20of%20Athens.jpg?width=1600',
    imageAlt: 'A Escola de Atenas, afresco de Rafael Sanzio, 1509–1511.',
    artwork: 'Rafael Sanzio · A Escola de Atenas · 1509–1511',
    introduction: 'A Filosofia não começou com uma pessoa isolada, nem surgiu pronta em uma manhã da Antiguidade. Ela se formou por meio de perguntas, disputas e tentativas de explicar aquilo que parecia existir por trás das aparências. Nesta jornada, acompanhamos sobretudo a tradição filosófica grega antiga, uma das raízes da filosofia ocidental. O percurso não representa o nascimento universal do pensamento filosófico: sociedades da Índia, da China, do Egito e da Mesopotâmia também desenvolveram tradições intelectuais próprias, em diálogo com problemas semelhantes e por caminhos diferentes.',
    sections: [
      {
        title: 'Antes de existir a palavra filosofia',
        text: 'Muito antes de receber um nome, a investigação sobre o mundo já fazia parte da vida humana. Povos da Mesopotâmia observavam os movimentos celestes e registravam fenômenos; estudiosos egípcios desenvolveram conhecimentos matemáticos, médicos e astronômicos; tradições da Índia e da China discutiam a ordem do mundo, a conduta humana e o sentido de uma vida justa. Não havia uma fronteira moderna entre religião, observação da natureza, política e reflexão. Essas formas de conhecimento não devem ser tratadas como versões incompletas da filosofia grega: eram tradições complexas, com histórias e objetivos próprios.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Egyptian_creation_myth._Wellcome_M0005967.jpg',
        imageCaption: 'Representações de cosmogonias antigas · narrativas sobre a origem e a ordem do mundo'
      },
      {
        title: 'O cenário grego: cidades, viagens e debates',
        text: 'Entre os séculos VII e VI a.C., cidades gregas da costa da Anatólia, no mar Egeu, estavam ligadas por rotas comerciais e contatos culturais com o Egito, a Mesopotâmia e outras regiões. Mileto, na Jônia, era um centro portuário e de circulação de pessoas, mercadorias e conhecimentos. Nesse ambiente, alguns pensadores passaram a procurar princípios gerais capazes de explicar a natureza sem depender, a cada fenômeno, de uma intervenção divina particular. Isso não significou abandonar os deuses ou a religião, nem representou uma passagem instantânea do mito à razão: narrativas religiosas, observação e argumentação coexistiram. A novidade foi experimentar outro tipo de pergunta: quais processos e princípios tornam o mundo compreensível?',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_theater_of_Miletus.jpg?width=1200',
        imageCaption: 'Ruínas de Mileto, cidade portuária da Jônia associada aos primeiros filósofos'
      },
      {
        title: 'A pergunta pela arché',
        text: 'Os primeiros pensadores associados à escola de Mileto procuravam a arché: o princípio, origem ou fundamento a partir do qual a realidade poderia ser compreendida. Tales teria apontado a água; Anaximandro propôs o ápeiron, o ilimitado ou indeterminado; Anaxímenes defendeu o ar. O interesse não está em decidir qual deles “acertou” a composição do universo. O passo decisivo foi transformar a origem do mundo em um problema que podia ser discutido, comparado e criticado por meio de argumentos.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Thales_in_Thomas_Stanley_History_of_Philosophy.jpg?width=1000',
        imageCaption: 'Tales de Mileto em gravura publicada por Thomas Stanley no século XVII; representação posterior, não um retrato contemporâneo'
      },
      {
        title: 'Explicar também exige discutir',
        text: 'A investigação não avançou por uma sequência tranquila de descobertas. Heráclito enfatizou a transformação e a tensão entre opostos; Parmênides questionou se a mudança, tal como percebida pelos sentidos, poderia ser pensada sem contradição. Zenão elaborou paradoxos para testar as ideias sobre movimento e multiplicidade. Outros, como Empédocles e Anaxágoras, tentaram explicar a variedade do mundo sem simplesmente aceitar que algo surgisse do nada. A filosofia se desenvolveu também porque uma explicação provocava outra: cada resposta abria dificuldades novas.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Heraclitus_in_Thomas_Stanley_History_of_Philosophy.jpg?width=1200',
        imageCaption: 'Heráclito de Éfeso · representação artística posterior do filósofo'
      },
      {
        title: 'Quando a pergunta se volta para a vida humana',
        text: 'No século V a.C., a vida política de Atenas ganhou grande intensidade. Assembleias, tribunais e disputas públicas tornavam a argumentação uma habilidade decisiva. Os sofistas ensinavam retórica e preparação para a vida pública, cobrando por suas aulas. Sócrates também dialogava nas ruas e espaços públicos, mas insistia em examinar conceitos como justiça, coragem, virtude e conhecimento. Em vez de oferecer um manual de respostas, questionava seus interlocutores até que percebessem contradições ou reconhecessem o que ainda não sabiam.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/David_-_The_Death_of_Socrates.jpg',
        imageCaption: 'Jacques-Louis David · A Morte de Sócrates · 1787'
      },
      {
        title: 'A cidade, a crise e a herança de Sócrates',
        text: 'Atenas atravessou a Guerra do Peloponeso contra Esparta, conflitos internos e mudanças de regime. Sócrates viveu esse ambiente de instabilidade e foi condenado à morte em 399 a.C., acusado de impiedade e de corromper os jovens. Como não deixou escritos, sua figura chega até nós por relatos de autores como Platão, Xenofonte e Aristófanes, que nem sempre concordam entre si. Essa dificuldade é importante: o Sócrates histórico não pode ser separado com facilidade das interpretações construídas por quem escreveu sobre ele.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Socrate_du_Louvre.jpg?width=1200',
        imageCaption: 'Busto de Sócrates · retrato escultórico da tradição antiga'
      },
      {
        title: 'Escolas, sistemas e novas perguntas',
        text: 'Platão transformou o diálogo filosófico em uma investigação ampla sobre conhecimento, justiça, política e realidade. Aristóteles desenvolveu pesquisas sistemáticas em lógica, ética, política, metafísica e natureza. Depois deles, a expansão macedônica e as transformações do mundo mediterrâneo contribuíram para um cenário cultural mais amplo. Epicuro e Zenão de Cítio fundaram escolas que propunham modos distintos de alcançar uma vida boa. A filosofia antiga, portanto, não termina em um sistema único: ela se multiplica em escolas, métodos e formas de viver.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sanzio_01_Plato_Aristotle.jpg',
        imageCaption: 'Platão e Aristóteles · detalhe de A Escola de Atenas, de Rafael Sanzio'
      }
    ],
    references: [
      { title: 'Presocratic Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/presocratics/' },
      { title: 'Ancient Greek Philosophy', institution: 'Internet Encyclopedia of Philosophy', url: 'https://iep.utm.edu/ancient-greek-philosophy/' },
      { title: 'Socrates', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/socrates/' },
      { title: 'Plato', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/plato/' },
      { title: 'Aristotle', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/aristotle/' },
      { title: 'Epicurus', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/epicurus/' },
      { title: 'Stoicism', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/stoicism/' },
      { title: 'Apologia de Sócrates', institution: 'Platão · fonte primária', url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0169' }
    ]
  }
  ,
  'Pensadores': {
  'eyebrow': 'FILOSOFIA / PENSADORES',
  'title': 'Pensadores da Antiguidade grega',
  'period': 'c. século VII–III a.C. · cronologia aproximada',
  'area': 'História da Filosofia · tradição grega',
  'readingTime': 'CATÁLOGO CRONOLÓGICO',
  'subtitle': 'Conheça as pessoas por trás das ideias: onde viveram, o que investigaram e como transformaram o pensamento.',
  'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%20School%20of%20Athens.jpg?width=1600',
  'imageAlt': 'A Escola de Atenas, afresco de Rafael Sanzio.',
  'artwork': 'Rafael Sanzio · A Escola de Atenas · 1509–1511',
  'introduction': 'Este percurso reúne vinte nomes ligados à formação da filosofia grega antiga. Eles não formaram uma escola única nem viveram todos na mesma cidade: circularam por portos da Jônia, colônias gregas do sul da Itália, Atenas e outros centros do Mediterrâneo. A ordem é aproximada e procura situar cada pensador em seu próprio tempo, sem transformar a história em uma fila de gênios isolados.',
  'sections': [
    {
      'title': 'Uma rede de cidades, não uma sala de aula',
      'text': 'A filosofia antiga se desenvolveu em comunidades conectadas por navegação, comércio, migração, disputas políticas e intercâmbio cultural. Mileto, Éfeso, Eleia, Abdera, Crotona e Atenas aparecem neste percurso porque foram lugares de atividade intelectual, não porque toda a reflexão antiga estivesse concentrada em um único centro. As fronteiras do mundo grego também mudaram ao longo dos séculos.'
    },
    {
      'title': 'Como ler esta cronologia',
      'text': 'As datas dos primeiros filósofos são frequentemente incertas. Em alguns casos, sabemos mais sobre o período em que alguém esteve ativo do que sobre seu nascimento. Além disso, muitas obras sobreviveram apenas em fragmentos ou por citações de autores posteriores. Cada entrada distingue, sempre que possível, o lugar de origem, os locais de atuação e o contexto histórico. A seleção trata de uma tradição específica, não de todos os pensadores da Antiguidade.'
    }
  ],
  'references': [
    {
      'title': 'Presocratic Philosophy',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/presocratics/'
    },
    {
      'title': 'Ancient Greek Philosophy',
      'institution': 'Internet Encyclopedia of Philosophy',
      'url': 'https://iep.utm.edu/ancient-greek-philosophy/'
    },
    {
      'title': 'Socrates',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/socrates/'
    },
    {
      'title': 'Plato',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/plato/'
    },
    {
      'title': 'Aristotle',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/aristotle/'
    },
    {
      'title': 'Epicurus',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/epicurus/'
    },
    {
      'title': 'Stoicism',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/stoicism/'
    }
  ]
,
  'philosophers': [
      {
        name: 'Tales de Mileto', date: 'c. 624–545 a.C.', order: -624,
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Thales_in_Thomas_Stanley_History_of_Philosophy.jpg?width=700', imageAlt: 'Gravura histórica de Tales de Mileto, publicada na obra de Thomas Stanley no século XVII',
        place: 'Mileto, Jônia · atual costa ocidental da Turquia',
        context: 'Tales viveu em uma cidade portuária conectada às rotas do Mediterrâneo oriental. Mileto reunia comércio, navegação e contato com conhecimentos de diferentes povos. As datas e os episódios de sua vida são reconstruídos a partir de autores posteriores, não de uma biografia escrita por ele.',
        thought: 'A tradição atribui a Tales a ideia de que a água seria a arché, o princípio fundamental da realidade. A proposta procura explicar a diversidade da natureza a partir de um fundamento comum. Também lhe são associadas investigações geométricas e astronômicas, embora relatos famosos sobre suas realizações precisem ser tratados com cautela.',
        legacy: 'Tales tornou-se um marco simbólico porque representa a tentativa de investigar causas naturais e princípios gerais. Não é seguro chamá-lo de primeiro filósofo de toda a humanidade; é mais preciso reconhecê-lo como um dos primeiros nomes da tradição filosófica grega que conseguimos reconstruir.'
      },
      {
        name: 'Anaximandro', date: 'c. 610–546 a.C.', order: -610,
        place: 'Mileto, Jônia · atual Turquia',
        context: 'Associado ao mesmo ambiente intelectual de Mileto, Anaximandro pertence à geração seguinte à de Tales, embora os detalhes de uma relação direta de mestre e discípulo não sejam totalmente seguros. A cidade participava de redes de navegação, observação astronômica e intercâmbio cultural.',
        thought: 'Em vez de escolher um elemento conhecido, como água ou ar, Anaximandro propôs o ápeiron: o ilimitado ou indeterminado. Desse princípio surgiriam os contrários que organizam o cosmos. A ideia permite pensar uma origem que não se confunde com nenhum dos elementos que vemos no mundo.',
        legacy: 'Sua proposta amplia a pergunta pela origem: o fundamento da realidade talvez não seja uma coisa concreta, mas um princípio mais abstrato. Relatos antigos também o associam a mapas e instrumentos de observação, atividades que mostram a proximidade entre investigação filosófica e estudo da natureza.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Anaximander.jpg?width=700',
        imageAlt: 'Detalhe de Anaximandro em A Escola de Atenas, de Rafael; imagem renascentista posterior.',
      },
      {
        name: 'Pitágoras', date: 'c. 570–490 a.C.', order: -570,
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pythagoras_in_Thomas_Stanley_History_of_Philosophy.jpg?width=700', imageAlt: 'Gravura histórica de Pitágoras, publicada na obra de Thomas Stanley no século XVII',
        place: 'Samos e, depois, Crotona, no sul da Itália grega',
        context: 'Nascido na ilha de Samos, Pitágoras teria se estabelecido em Crotona, na Magna Grécia. Ali formou uma comunidade com práticas intelectuais, religiosas e disciplinares próprias. Como seus seguidores preservaram e desenvolveram suas ideias, é difícil separar com segurança o que pertence ao próprio Pitágoras e o que foi elaborado posteriormente pelos pitagóricos.',
        thought: 'A tradição pitagórica relacionou número, proporção e harmonia à estrutura do cosmos. Também atribuiu grande importância à música, à matemática e à purificação da alma, incluindo a crença na transmigração das almas. A associação direta do teorema matemático a uma descoberta pessoal de Pitágoras não pode ser comprovada.',
        legacy: 'O pitagorismo influenciou profundamente Platão e ajudou a consolidar a ideia de que relações matemáticas podem revelar uma ordem inteligível por trás das aparências sensíveis.'
      },
      {
        name: 'Xenófanes de Cólofon', date: 'c. 570–478 a.C.', order: -570,
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Xenophanes_in_Thomas_Stanley_History_of_Philosophy.jpg?width=700', imageAlt: 'Gravura histórica de Xenófanes de Cólofon, publicada na obra de Thomas Stanley no século XVII',
        place: 'Cólofon, Jônia · vida itinerante por cidades gregas',
        context: 'Xenófanes nasceu em Cólofon e, segundo a tradição, passou boa parte da vida viajando após mudanças políticas na região. Sua experiência como poeta e observador de diferentes comunidades aparece em suas críticas às imagens tradicionais dos deuses.',
        thought: 'Ele questionou a tendência humana de representar os deuses com aparência, costumes e defeitos humanos. Observou que diferentes povos imaginariam divindades à sua própria imagem. Também refletiu sobre os limites do conhecimento humano: mesmo quando alguém alcança uma explicação verdadeira, nem sempre consegue ter certeza plena disso.',
        legacy: 'Xenófanes aproximou crítica religiosa, reflexão sobre cultura e investigação da natureza. Sua obra ajuda a mostrar que a filosofia antiga não era apenas uma busca por elementos físicos: também examinava as crenças e os limites de quem conhece.'
      },
      {
        name: 'Anaxímenes', date: 'atividade: c. 546–528 a.C.', order: -546,
        place: 'Mileto, Jônia · atual Turquia',
        context: 'Anaxímenes pertence à tradição milésia e costuma ser situado depois de Anaximandro. As datas exatas são incertas, e a cronologia dos primeiros filósofos é aproximada. Seu trabalho continua a investigação sobre um princípio natural capaz de explicar as transformações do mundo.',
        thought: 'Para Anaxímenes, o ar seria o princípio fundamental. Por rarefação, ele se tornaria fogo; por condensação, daria origem a vento, nuvens, água, terra e outros corpos. A proposta oferece um mecanismo de transformação que conecta diferentes estados da natureza.',
        legacy: 'Sua teoria representa uma tentativa de explicar a diversidade por mudanças graduais em um único princípio. Mais importante do que a resposta específica é o esforço de formular processos naturais que possam ser discutidos racionalmente.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Anaximenes.jpg?width=700',
        imageAlt: 'Representação histórica de Anaxímenes; não é retrato contemporâneo.',
      },
      {
        name: 'Heráclito de Éfeso', date: 'c. 540–480 a.C.', order: -535,
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Heraclitus_in_Thomas_Stanley_History_of_Philosophy.jpg?width=700', imageAlt: 'Gravura histórica baseada na iconografia posterior de Heráclito.',
        place: 'Éfeso, Jônia · atual Turquia',
        context: 'Heráclito viveu em Éfeso, cidade importante da costa jônica. Escreveu em estilo conciso e enigmático, o que contribuiu para que seus fragmentos fossem interpretados de maneiras diferentes ao longo dos séculos. O que sobrevive de sua obra chegou por citações de autores posteriores.',
        thought: 'Sua filosofia destaca o devir, a transformação e a tensão entre contrários. O mundo não seria uma coleção de coisas imóveis, mas uma ordem dinâmica em que opostos se relacionam. O fogo aparece como imagem e princípio importante dessa realidade em transformação, enquanto o logos expressa uma ordem comum que muitos não conseguem compreender.',
        legacy: 'Heráclito tornou incontornável o problema da mudança: como algo pode permanecer sendo aquilo que é enquanto se transforma? Essa questão atravessaria a filosofia posterior e seria retomada por Platão, Aristóteles e muitos outros.'
      },
      {
        name: 'Parmênides de Eleia', date: 'c. 515–450 a.C.', order: -515,
        place: 'Eleia, Magna Grécia · atual sul da Itália',
        context: 'Parmênides viveu em Eleia, colônia grega no sul da península Itálica. Escreveu em forma de poema, combinando linguagem religiosa e argumentação rigorosa. Sua reflexão tornou-se um dos grandes desafios para os pensadores que tentavam explicar a mudança e a multiplicidade.',
        thought: 'Parmênides argumenta que aquilo que é não pode surgir do nada nem transformar-se em não-ser. Por isso, a razão não deve aceitar sem exame a aparência de nascimento, destruição e movimento apresentada pelos sentidos. Seu poema distingue o caminho da verdade do caminho das opiniões dos mortais.',
        legacy: 'Ao colocar o problema do ser no centro da investigação, Parmênides ajudou a estabelecer questões fundamentais da metafísica. Seus argumentos obrigaram outros filósofos a explicar como mudança e pluralidade poderiam ser possíveis.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Busto_di_Parmenide.jpg?width=700',
        imageAlt: 'Busto arqueológico identificado com Parmênides em Velia; a identificação iconográfica é discutida.',
      },
      {
        name: 'Anaxágoras', date: 'c. 500–428 a.C.', order: -500,
        place: 'Clazômenas, Jônia; mais tarde, Atenas',
        context: 'Nascido em Clazômenas, Anaxágoras mudou-se para Atenas e é tradicionalmente associado à chegada de uma investigação natural mais sistemática à cidade. Viveu durante o período de crescimento político e cultural ateniense, mas suas explicações sobre os astros e a natureza também provocaram controvérsias.',
        thought: 'Anaxágoras imaginou que, no princípio, todas as coisas estavam misturadas. O nous, ou Intelecto, seria uma realidade independente e ordenadora, responsável por iniciar o movimento que separou e organizou essa mistura. Sua teoria procura explicar como a diversidade emerge sem que algo apareça simplesmente do nada.',
        legacy: 'A noção de nous influenciou debates posteriores sobre inteligência, ordem e causalidade. Platão e Aristóteles reconheceram a importância da ideia, embora tenham criticado o uso que Anaxágoras fez dela em suas explicações.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Anaxagoras.png?width=700',
        imageAlt: 'Gravura histórica de Anaxágoras, baseada em tradição iconográfica posterior.',
      },
      {
        name: 'Empédocles de Acragas', date: 'c. 494–434 a.C.', order: -494,
        place: 'Acragas, Sicília · atual Agrigento, Itália',
        context: 'Empédocles viveu em uma cidade grega da Sicília, região marcada por disputas políticas e intercâmbios culturais. Foi lembrado como filósofo, poeta, figura pública e personagem cercado por relatos lendários. Sua obra combina investigação da natureza com questões religiosas e sobre a vida da alma.',
        thought: 'Para explicar a mudança sem admitir criação a partir do nada, Empédocles propôs quatro raízes permanentes: terra, água, ar e fogo. Amor e Discórdia atuariam como forças de união e separação, produzindo os ciclos de composição e dissolução do mundo.',
        legacy: 'Sua teoria foi uma das respostas mais influentes ao desafio de Parmênides. Em vez de uma única substância primordial, a realidade resultaria da combinação de elementos que permanecem, enquanto suas misturas mudam.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Busto_di_empedocle.jpg?width=700',
        imageAlt: 'Busto moderno de Empédocles instalado em Agrigento.',
      },
      {
        name: 'Zenão de Eleia', date: 'c. 490–430 a.C.', order: -490,
        place: 'Eleia, Magna Grécia · atual sul da Itália',
        context: 'Associado à escola eleata e à defesa das teses de Parmênides, Zenão viveu em um período em que a filosofia grega discutia intensamente a possibilidade de movimento, multiplicidade e mudança. As informações biográficas sobre ele são escassas.',
        thought: 'Zenão formulou argumentos paradoxais para mostrar as dificuldades lógicas que surgem quando aceitamos certas ideias comuns sobre espaço, tempo e movimento. O exemplo de Aquiles e da tartaruga ficou famoso por explorar a divisão indefinida da distância que separa dois corredores.',
        legacy: 'Os paradoxos de Zenão não devem ser lidos como simples truques. Eles desafiaram filósofos e matemáticos por séculos e continuam importantes para compreender problemas sobre infinito, continuidade e movimento.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zeno_of_Elea_%28transparent%29.png?width=700',
        imageAlt: 'Busto ilustrativo de Zenão de Eleia, criação artística moderna.',
      },
      {
        name: 'Protágoras', date: 'c. 490–420 a.C.', order: -490,
        place: 'Abdera, Trácia; circulou por Atenas e outras cidades',
        context: 'Protágoras foi um dos mais conhecidos sofistas, professores itinerantes que atuavam em cidades gregas durante o século V a.C. Em um mundo no qual participação política e atuação nos tribunais dependiam da palavra, ensinar argumentação e retórica podia abrir caminhos para a vida pública.',
        thought: 'Sua frase mais conhecida afirma que “o ser humano é a medida de todas as coisas”. A interpretação exata é debatida: pode envolver a relatividade da percepção e dos juízos humanos, além dos limites do conhecimento. Protágoras também declarou não poder determinar com segurança se os deuses existem ou como seriam.',
        legacy: 'Ele colocou em primeiro plano a relação entre conhecimento, linguagem, convenção e perspectiva humana. Sua obra é conhecida em grande parte por relatos de Platão, que devem ser lidos criticamente, pois fazem parte de debates filosóficos entre autores rivais.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ribera_-_Protagoras%2C_1637.jpg?width=700',
        imageAlt: 'Pintura de Jusepe de Ribera representando Protágoras, feita muitos séculos depois de sua vida.',
      },
      {
        name: 'Górgias de Leontinos', date: 'c. 485–380 a.C.', order: -483,
        place: 'Leontinos, Sicília; atuação em Atenas e em outras cidades',
        context: 'Górgias chegou a Atenas como embaixador de Leontinos e tornou-se conhecido por suas apresentações públicas e pelo domínio da retórica. Como outros sofistas, viajava entre cidades e ensinava técnicas de discurso em uma época de intensa competição política.',
        thought: 'Sua reflexão investigou o poder da linguagem e a relação entre ser, conhecimento e comunicação. Em Sobre o não-ser, texto cuja intenção e interpretação ainda são discutidas, Górgias constrói argumentos radicais sobre a possibilidade de algo existir, ser conhecido e ser comunicado a outra pessoa.',
        legacy: 'Górgias ajudou a tornar a linguagem um problema filosófico por si só. Sua obra mostra que convencer, conhecer e dizer não são atividades idênticas, e que o discurso pode organizar a experiência sem simplesmente reproduzir a realidade.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gorgia_da_Lentini.png?width=700',
        imageAlt: 'Busto de Górgias, escultura de Salvatore Caracciolo.',
      },
      {
        name: 'Sócrates', date: '469–399 a.C.', order: -469,
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Socrate_du_Louvre.jpg?width=700', imageAlt: 'Cabeça de mármore de Sócrates, cópia romana de modelo antigo; imagem posterior, não retrato contemporâneo.',
        place: 'Atenas, Ática · viveu também campanhas militares da cidade',
        context: 'Sócrates passou a vida em Atenas, uma democracia marcada por debates públicos, desigualdades, guerras e mudanças políticas. A participação política era restrita aos homens reconhecidos como cidadãos, em uma sociedade sustentada também pelo trabalho escravizado. Participou de campanhas militares e conversava com cidadãos em espaços públicos. Não deixou textos: o que sabemos sobre ele depende sobretudo de Platão, Xenofonte e Aristófanes, fontes com perspectivas diferentes.',
        thought: 'Seu método consistia em perguntar, examinar definições e testar se as respostas resistiam a contradições. Investigava virtude, justiça, coragem, piedade e conhecimento. Em vez de se apresentar como dono de uma doutrina pronta, insistia na necessidade de reconhecer a própria ignorância e cuidar da qualidade moral da vida.',
        legacy: 'Condenado à morte em 399 a.C., Sócrates tornou-se uma figura decisiva para a tradição filosófica. Sua influência não vem de um conjunto de livros escritos por ele, mas do modo de filosofar que inspirou escolas e autores, especialmente Platão.'
      },
      {
        name: 'Leucipo', date: 'século V a.C. · datas incertas', order: -470,
        place: 'Origem discutida · associado à tradição de Abdera',
        context: 'Quase nada pode ser afirmado com segurança sobre a vida de Leucipo. Fontes antigas o apresentam como mestre ou precursor de Demócrito, mas sua cidade de origem, suas datas e até a delimitação de sua contribuição foram discutidas por estudiosos. A escassez de testemunhos faz dele um caso exemplar dos limites da reconstrução histórica dos primeiros filósofos.',
        thought: 'Leucipo é tradicionalmente associado à formulação inicial do atomismo: a ideia de que a realidade envolve corpos indivisíveis em movimento no vazio. Essa proposta procurava responder aos desafios levantados por Parmênides sobre o surgimento, a mudança e a multiplicidade.',
        legacy: 'Mesmo com tantas incertezas, Leucipo ocupa um lugar importante na história do atomismo por ser apontado como um dos formuladores da teoria que Demócrito desenvolveria. É mais correto falar em tradição atomista do que atribuir cada detalhe a um único fundador.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pinacoteca_Querini_Stampalia_-_Leucippus_-_Luca_Giordano.jpg?width=700',
        imageAlt: 'Pintura de Luca Giordano representando Leucipo; imagem posterior.',
      },
      {
        name: 'Demócrito de Abdera', date: 'c. 460–370 a.C.', order: -460,
        place: 'Abdera, Trácia · viajou, segundo relatos antigos, por várias regiões',
        context: 'Demócrito viveu no século V e início do IV a.C., em um mundo grego conectado por rotas comerciais e intelectuais. Relatos antigos dizem que viajou bastante, mas muitos detalhes de sua biografia são incertos. Sua filosofia está ligada ao atomismo desenvolvido com Leucipo, cuja vida é ainda menos conhecida.',
        thought: 'A realidade seria composta por átomos indivisíveis que se movem no vazio. As coisas surgem quando átomos se combinam e desaparecem quando essas combinações se desfazem. As diferenças entre os objetos dependeriam da forma, da disposição e da posição dos átomos, não de transformações mágicas da matéria.',
        legacy: 'O atomismo antigo ofereceu uma explicação materialista e mecanicista da natureza. Não é a mesma teoria dos átomos da física moderna, mas abriu uma linha de investigação duradoura sobre a composição da matéria.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Democritus2.jpg?width=700',
        imageAlt: 'Representação escultórica posterior de Demócrito.',
      },
      {
        name: 'Platão', date: 'c. 427–347 a.C.', order: -427,
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Plato_Silanion_Musei_Capitolini_MC1377.jpg?width=700', imageAlt: 'Busto escultórico tradicionalmente identificado como Platão; atribuição iconográfica posterior.',
        place: 'Atenas; viagens à Sicília e contatos com comunidades filosóficas',
        context: 'Platão nasceu em uma família ateniense de posição elevada durante a Guerra do Peloponeso. A condenação de Sócrates, seu mestre, marcou profundamente sua relação com a política da cidade. Em torno de 387 a.C., fundou em Atenas a Academia, uma comunidade de investigação e ensino que se tornou referência duradoura.',
        thought: 'Escreveu diálogos nos quais personagens investigam temas como justiça, amor, conhecimento, linguagem, alma e organização política. Em obras centrais, desenvolveu a teoria das Formas: realidades inteligíveis, como Justiça e Beleza, que não se reduzem aos objetos particulares percebidos pelos sentidos. Sua filosofia não é um bloco imóvel; os diálogos apresentam problemas, revisões e tensões.',
        legacy: 'Platão transformou o diálogo em uma das grandes formas de escrita filosófica e articulou metafísica, ética, política e teoria do conhecimento. A Academia influenciou a formação de gerações de pensadores, entre eles Aristóteles.'
      },
      {
        name: 'Diógenes de Sinope', date: 'c. 404–323 a.C.', order: -404,
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Diogenes_of_Sinope.jpg?width=700', imageAlt: 'Busto escultórico de Diógenes de Sinope; representação posterior.',
        place: 'Sinope, no mar Negro; viveu principalmente em Atenas e Corinto',
        context: 'Diógenes viveu em um período de transformação das cidades gregas e tornou-se a figura mais conhecida do cinismo antigo. Os relatos sobre sua vida foram escritos muito depois de sua morte e misturam memória, anedota e construção filosófica; por isso, episódios famosos precisam ser tratados como tradições, não como fatos garantidos.',
        thought: 'A filosofia cínica defendia uma vida de acordo com a natureza, marcada pela autossuficiência e pela crítica às convenções sociais, ao luxo e à busca por prestígio. Diógenes procurava demonstrar suas ideias por meio do próprio modo de viver, usando gestos provocativos para questionar o que a sociedade considerava necessário ou respeitável.',
        legacy: 'O cinismo deslocou a filosofia do discurso abstrato para a prática cotidiana. Sua crítica às convenções influenciou debates posteriores sobre liberdade, desejo, riqueza e simplicidade.'
      },
      {
        name: 'Aristóteles', date: '384–322 a.C.', order: -384,
        place: 'Estagira, Macedônia; Atenas, Assos, Lesbos e Pella',
        context: 'Aristóteles nasceu em Estagira, no norte do mundo grego, e chegou a Atenas ainda jovem para estudar na Academia de Platão. Após a morte de Platão, deixou a cidade, pesquisou em outras regiões e foi convidado a participar da educação do jovem Alexandre da Macedônia. Em 335 a.C., voltou a Atenas e fundou o Liceu.',
        thought: 'Sua obra investiga lógica, natureza, movimento, alma, ética, política, poesia e metafísica. Aristóteles valorizava a observação e a classificação, mas também procurava explicar causas e princípios. Na ética, a vida boa envolve atividade racional e formação de virtudes; na política, o ser humano é compreendido em relação à comunidade.',
        legacy: 'O Liceu reuniu pesquisas em diversas áreas e a obra de Aristóteles marcou profundamente a filosofia, a ciência e a teologia posteriores. Sua influência atravessou tradições gregas, árabes, judaicas e cristãs.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Aristotle_Altemps_Inv8575.jpg?width=700',
        imageAlt: 'Busto romano de Aristóteles, baseado em modelo helenístico.',
      },
      {
        name: 'Epicuro', date: '341–270 a.C.', order: -341,
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Epicurus_bust.jpg?width=700', imageAlt: 'Busto escultórico de Epicuro; representação posterior.',
        place: 'Samos; estabeleceu sua escola, o Jardim, em Atenas',
        context: 'Epicuro nasceu na ilha de Samos quando o poder macedônico transformava o cenário político grego. Viveu em uma época de cidades e reinos conectados por grandes mudanças após as conquistas de Alexandre. Em Atenas, fundou uma comunidade filosófica conhecida como Jardim, aberta também a mulheres e pessoas escravizadas, algo incomum em várias escolas da época.',
        thought: 'O epicurismo defendia que a vida feliz depende de compreender a natureza, afastar medos infundados e cultivar prazeres estáveis. Prazer não significava excesso: a ausência de dor no corpo e perturbação na mente, junto de amizade e reflexão, tinha papel central. Epicuro também retomou o atomismo para explicar o mundo sem recorrer ao medo dos deuses.',
        legacy: 'Sua escola ofereceu uma filosofia como prática de vida: conhecer a natureza deveria libertar as pessoas de temores e ajudá-las a viver com serenidade.'
      },
      {
        name: 'Zenão de Cítio', date: 'c. 334–262 a.C.', order: -334,
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zeno_of_Citium.jpg?width=700', imageAlt: 'Retrato escultórico tradicionalmente associado a Zenão de Cítio.',
        place: 'Cítio, Chipre; desenvolveu sua escola em Atenas',
        context: 'Zenão nasceu em Cítio, na ilha de Chipre, e chegou a Atenas no período helenístico. Ali ensinou em um pórtico pintado, a Stoa Poikile, de onde veio o nome estoicismo. Sua escola se desenvolveu em um mundo político mais amplo que o das antigas cidades-Estado independentes.',
        thought: 'O estoicismo ensinava que a vida boa depende de viver de acordo com a razão e a natureza. A virtude seria o bem fundamental, enquanto riqueza, saúde e prestígio não determinariam por si mesmos a felicidade. A filosofia estoica organizou-se em lógica, física e ética, entendidas como dimensões conectadas.',
        legacy: 'O estoicismo tornou-se uma das escolas mais influentes da Antiguidade, com continuadores gregos e romanos. Suas ideias sobre autocontrole, dever, razão e pertencimento a uma comunidade humana atravessaram muitos séculos.'
      }
    ]
}
  ,
  'Filosofias pelo mundo': {
  'eyebrow': 'FILOSOFIA / PANORAMA GLOBAL',
  'title': 'Filosofias pelo mundo',
  'period': 'Da Antiguidade ao presente · múltiplas tradições',
  'area': 'Filosofia comparada · história global das ideias',
  'readingTime': 'PANORAMA / 5 REGIÕES',
  'subtitle': 'A filosofia não tem um único berço: diferentes sociedades desenvolveram modos próprios de investigar a realidade, a vida e a organização coletiva.',
  'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/World_map_blank_without_borders.svg',
  'imageAlt': 'Mapa-múndi usado como referência geográfica.',
  'artwork': 'Mapa-múndi · orientação geográfica das tradições abordadas',
  'introduction': 'A história da filosofia costuma ser apresentada a partir da Grécia antiga e da tradição europeia. Esse percurso é importante, mas não representa sozinho a história mundial do pensamento. Na Índia, na China, em diferentes sociedades africanas, nas Américas e no Oriente Médio surgiram debates, escolas, textos e tradições orais sobre conhecimento, justiça, realidade, espiritualidade e vida em comunidade. Esta página funciona como um atlas de entrada: escolha uma região para conhecer suas histórias, contextos e pensadores, sem supor que cada continente tenha uma única filosofia.',
  'regions': [
    { 'title': 'Filosofia africana', 'place': 'África e diásporas', 'description': 'Oralidade, ética comunitária, pensamento antigo, tradições escritas e debates contemporâneos sobre identidade e emancipação.', 'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Great_Mosque_of_Djenn%C3%A9_1.jpg?width=1000', 'period': 'Tradições antigas ao presente' },
    { 'title': 'Filosofias da Ásia', 'place': 'Sul, Leste e Sudeste Asiático', 'description': 'Escolas indianas, pensamento chinês, budismo, tradições japonesas e diálogos entre diferentes caminhos intelectuais.', 'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Borobudur-Nothwest-view.jpg?width=1000', 'period': 'Tradições antigas ao presente' },
    { 'title': 'Filosofias das Américas', 'place': 'América do Norte, Central e do Sul', 'description': 'Cosmologias e filosofias indígenas, pensamento maia e mexica, tradições andinas e filosofia latino-americana.', 'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Machu_Picchu%2C_Peru.jpg?width=1000', 'period': 'Mundos pré-coloniais ao presente' },
    { 'title': 'Filosofias da Europa', 'place': 'Europa', 'description': 'Filosofias gregas e romanas, pensamento medieval, Renascimento, Iluminismo e correntes contemporâneas.', 'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Parthenon_from_west.jpg?width=1000', 'period': 'Antiguidade ao presente' },
    { 'title': 'Filosofias do Oriente Médio', 'place': 'Mesopotâmia, Pérsia e Levante', 'description': 'Tradições mesopotâmicas e persas, filosofia em árabe, pensamento judaico e cristão oriental.', 'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Isfahan-Naqsh-e_Jahan_Square.jpg?width=1000', 'period': 'Antiguidade ao presente' }
  ],
  'sections': [
    {
      'title': 'África: muitas histórias, muitas formas de pensamento',
      'text': 'O continente africano reúne tradições antigas e contemporâneas extremamente diversas. O Egito antigo, os centros intelectuais do Sahel, a Etiópia, as filosofias de diferentes povos e a produção de pensadores africanos e da diáspora não cabem em uma única narrativa. A filosofia africana contemporânea também debate criticamente colonialismo, identidade, linguagem, comunidade e os próprios critérios usados para definir o que conta como filosofia.'
    },
    {
      'title': 'Ásia: escolas, caminhos e debates de longa duração',
      'text': 'No sul da Ásia, tradições associadas aos Vedas e às Upaniṣads deram origem a debates sistemáticos sobre realidade, consciência, linguagem, conhecimento e libertação. Na China, confucionistas, daoistas, moístas e outras escolas discutiram ética, governo, harmonia e a ordem do mundo. Em outras regiões asiáticas, o budismo, o pensamento japonês e intercâmbios entre tradições produziram novas perguntas e respostas.'
    },
    {
      'title': 'Américas: pensamento indígena e filosofia latino-americana',
      'text': 'Antes da colonização europeia, sociedades maias, mexicas (astecas), incas e muitos outros povos desenvolveram concepções próprias sobre tempo, natureza, comunidade, poder e existência. Parte desse conhecimento foi preservada em textos, registros materiais e tradições orais. Depois da colonização, a filosofia nas Américas também passou a enfrentar questões de conquista, escravização, independência, identidade, desigualdade e emancipação.'
    },
    {
      'title': 'Europa: da Antiguidade às transformações modernas',
      'text': 'A tradição grega antiga influenciou a filosofia romana, tardo-antiga e medieval. Na Idade Média europeia, debates cristãos dialogaram com filosofias judaicas e islâmicas, frequentemente por meio de traduções e comentários de textos. A filosofia moderna europeia reformulou questões sobre ciência, sujeito, política e conhecimento, mas não deve ser confundida com a totalidade da filosofia mundial.'
    },
    {
      'title': 'Oriente Médio: cidades, traduções e encontros intelectuais',
      'text': 'Entre a Mesopotâmia antiga, os centros persas e as sociedades de língua árabe, hebraica, siríaca e outras, desenvolveram-se tradições intelectuais diversas. Durante o período medieval, filósofos muçulmanos, judeus e cristãos trabalharam com lógica, metafísica, medicina, ética e política. Traduções e comentários circularam entre Bagdá, Damasco, Córdoba, Toledo e outros centros, conectando tradições que não estavam isoladas.'
    },
    {
      'title': 'As regiões não são caixas fechadas',
      'text': 'Fronteiras continentais são convenções geográficas, não limites naturais do pensamento. Pessoas, textos e conceitos atravessaram desertos, mares, rotas comerciais, impérios e diásporas. Por isso, os artigos regionais são portas de entrada: cada um apresenta contextos próprios e também aponta encontros, conflitos e influências cruzadas.'
    }
  ],
  'references': [
    {
      'title': 'Africana Philosophy',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/africana/'
    },
    {
      'title': 'Indian Philosophy',
      'institution': 'Oxford Bibliographies in Philosophy',
      'url': 'https://academic.oup.com/reference/62401/reference-article-abstract/555528814'
    },
    {
      'title': 'Chinese Philosophy: Overview of Topics',
      'institution': 'Internet Encyclopedia of Philosophy',
      'url': 'https://iep.utm.edu/chinese-philosophy-overview-of-topics/'
    },
    {
      'title': 'Latin American Philosophy',
      'institution': 'Internet Encyclopedia of Philosophy',
      'url': 'https://iep.utm.edu/latin-am/'
    },
    {
      'title': 'Medieval Philosophy',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/medieval-philosophy/'
    }
  ]
}
  ,
  'Filosofia africana': {
  'eyebrow': 'FILOSOFIA / ÁFRICA',
  'title': 'Filosofia africana',
  'period': 'Antiguidade ao século XXI · tradições diversas',
  'area': 'África · diásporas africanas',
  'readingTime': 'PANORAMA REGIONAL',
  'subtitle': 'Uma história plural de reflexão sobre conhecimento, comunidade, poder, humanidade e transformação social.',
  'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Great_Mosque_of_Djenn%C3%A9_1.jpg?width=1400',
  'imageAlt': 'Grande Mesquita de Djenné, no Mali.',
  'artwork': 'Grande Mesquita de Djenné · Mali',
  'introduction': 'Não existe uma única filosofia africana, nem um sistema que represente todos os povos do continente. Há tradições escritas e orais, antigas e contemporâneas, vinculadas a línguas, comunidades e experiências históricas distintas. O campo chamado filosofia africana ou Africana philosophy também inclui diálogos com as diásporas africanas e debates sobre colonialismo, raça, liberdade e produção de conhecimento.',
  'sections': [
    {
      'title': 'Egito antigo e o vale do Nilo',
      'text': 'No Egito antigo, textos sapienciais, reflexões sobre justiça, ordem, morte, responsabilidade e governo compõem um legado intelectual de grande profundidade. O conceito de maat, associado à verdade, equilíbrio, justiça e ordem, ajuda a compreender como questões éticas e políticas estavam ligadas à organização do cosmos e da sociedade. É importante estudar esses materiais em seu contexto histórico, sem projetar sobre eles categorias modernas de maneira automática.'
    },
    {
      'title': 'Tradições orais e pensamento comunitário',
      'text': 'Em muitas sociedades africanas, conhecimentos foram preservados e debatidos por meio de provérbios, narrativas, poesia, música, rituais, memória genealógica e instituições comunitárias. Griots e outros especialistas da palavra exerceram funções de memória, interpretação e transmissão. A ausência de um tratado escrito no formato europeu não significa ausência de reflexão crítica: exige métodos de pesquisa atentos à oralidade, às línguas e às práticas sociais.'
    },
    {
      'title': 'Centros de estudo e circulação de saber',
      'text': 'Cidades e reinos africanos participaram de redes intelectuais de longa distância. Timbuktu e outros centros do Sahel abrigaram bibliotecas, escolas e estudiosos que produziram e copiaram obras sobre direito, teologia, lógica, linguagem, astronomia e outros campos. A Etiópia desenvolveu tradições filosóficas e teológicas em ge’ez, com debates próprios e conexões com o Mediterrâneo e o Mar Vermelho.'
    },
    {
      'title': 'Filosofia africana contemporânea e diásporas',
      'text': 'Nos séculos XIX, XX e XXI, pensadores africanos e afrodescendentes refletiram sobre colonialismo, independência, racismo, identidade, tradição, modernidade e emancipação. Ubuntu, em diferentes usos e interpretações, tornou-se uma referência importante para debates sobre pessoa, relação e comunidade, mas não deve ser apresentado como uma fórmula única compartilhada por todo o continente. A filosofia Africana é um campo plural, em permanente debate sobre seus métodos e fronteiras.'
    }
  ],
  'references': [
    {
      'title': 'Africana Philosophy',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/africana/'
    },
    {
      'title': 'African Philosophy',
      'institution': 'Internet Encyclopedia of Philosophy',
      'url': 'https://iep.utm.edu/african-philosophy/'
    },
    {
      'title': 'Introduction to Philosophy · Indigenous Philosophy',
      'institution': 'OpenStax',
      'url': 'https://openstax.org/books/introduction-philosophy/pages/3-1-indigenous-philosophy'
    }
  ]
}
  ,
  'Filosofias da Ásia': {
  'eyebrow': 'FILOSOFIA / ÁSIA',
  'title': 'Filosofias da Ásia',
  'period': 'Do segundo milênio a.C. ao presente · múltiplas escolas',
  'area': 'Sul, Leste e outras regiões da Ásia',
  'readingTime': 'PANORAMA REGIONAL',
  'subtitle': 'Tradições indianas, chinesas, japonesas e budistas que elaboraram respostas próprias para questões fundamentais.',
  'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Borobudur-Nothwest-view.jpg?width=1400',
  'imageAlt': 'Templo de Borobudur, na Indonésia.',
  'artwork': 'Borobudur · Indonésia',
  'introduction': 'A Ásia abriga tradições filosóficas muito antigas e diversas. Em vez de reuni-las em uma suposta visão oriental única, este panorama destaca alguns contextos: o sul da Ásia, a China e o Japão, além da circulação do budismo por diferentes sociedades. Cada tradição desenvolveu vocabulários, métodos e problemas próprios, com debates internos e transformações ao longo de muitos séculos.',
  'sections': [
    {
      'title': 'Sul da Ásia: Vedas, Upaniṣads e escolas filosóficas',
      'text': 'No subcontinente indiano, textos védicos e, posteriormente, as Upaniṣads deram origem a perguntas sobre a realidade, o eu, a consciência, a ação e a libertação. Ao longo do tempo, escolas como Nyāya, Vaiśeṣika, Sāṃkhya, Yoga, Mīmāṃsā e Vedānta desenvolveram argumentos e sistemas distintos. Tradições budistas e jainistas também participaram de intensos debates sobre sofrimento, causalidade, conhecimento, não violência e a natureza do eu.'
    },
    {
      'title': 'China: ética, governo e o caminho (dao)',
      'text': 'Durante o período clássico chinês, especialmente na época dos Reinos Combatentes, diferentes escolas discutiram como organizar a sociedade em meio a conflitos políticos. Confúcio e seus continuadores enfatizaram formação moral, rituais e responsabilidade nas relações; o daoismo associado a Laozi e Zhuangzi questionou convenções e valorizou o dao e a espontaneidade; os moístas defenderam critérios de cuidado e benefício social. Outras correntes, como o legalismo, refletiram sobre leis, instituições e poder.'
    },
    {
      'title': 'Budismo: uma tradição em movimento',
      'text': 'Originado no norte do subcontinente indiano, o budismo desenvolveu análises sobre sofrimento, impermanência, causalidade e libertação. Ao circular pela Ásia Central, China, Coreia, Japão, Tibete e Sudeste Asiático, entrou em diálogo com línguas e tradições locais, dando origem a escolas e interpretações variadas. Não é apenas uma religião no sentido moderno: suas tradições incluem investigação filosófica rigorosa sobre mente, linguagem, realidade e ética.'
    },
    {
      'title': 'Japão e os encontros modernos',
      'text': 'No Japão, o pensamento budista, confucionista e xintoísta conviveu com tradições próprias de reflexão política e estética. Na era moderna, a Escola de Kyoto, com figuras como Nishida Kitarō, procurou dialogar com a filosofia europeia sem abandonar problemas e categorias desenvolvidos no Japão. O resultado não foi uma simples cópia do pensamento ocidental, mas uma série de debates sobre experiência, consciência, nada, religião e modernidade.'
    }
  ],
  'references': [
    {
      'title': 'Indian Philosophy',
      'institution': 'Oxford Bibliographies in Philosophy',
      'url': 'https://academic.oup.com/reference/62401/reference-article-abstract/555528814'
    },
    {
      'title': 'Chinese Philosophy: Overview of Topics',
      'institution': 'Internet Encyclopedia of Philosophy',
      'url': 'https://iep.utm.edu/chinese-philosophy-overview-of-topics/'
    },
    {
      'title': 'Epistemology in Chinese Philosophy',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/chinese-epistemology/'
    },
    {
      'title': 'Buddha',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/buddha/'
    }
  ]
}
  ,
  'Filosofias das Américas': {
  'eyebrow': 'FILOSOFIA / AMÉRICAS',
  'title': 'Filosofias das Américas',
  'period': 'Períodos pré-coloniais ao presente',
  'area': 'América do Norte, Mesoamérica, Caribe e América do Sul',
  'readingTime': 'PANORAMA REGIONAL',
  'subtitle': 'Pensamentos indígenas, debates coloniais e filosofias latino-americanas sobre identidade, justiça e emancipação.',
  'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Machu_Picchu%2C_Peru.jpg?width=1400',
  'imageAlt': 'Machu Picchu, nos Andes peruanos.',
  'artwork': 'Machu Picchu · Andes centrais',
  'introduction': 'As filosofias das Américas não começam com a chegada dos europeus. Povos de todo o continente desenvolveram concepções complexas sobre o cosmos, o tempo, a comunidade, a natureza, a autoridade e a vida boa. A história posterior inclui o confronto colonial, a produção intelectual em sociedades colonizadas, os movimentos de independência e filosofias contemporâneas de libertação, decolonialidade e pensamento indígena.',
  'sections': [
    {
      'title': 'Mesoamérica: maias e mexicas',
      'text': 'Entre os povos maias, diferentes cidades e períodos produziram conhecimentos sobre tempo, calendário, linguagem, astronomia, governo e ordem cósmica. Entre os mexicas, textos e discursos preservaram reflexões sobre a instabilidade da vida, a verdade, a educação e a responsabilidade humana. A tradição conhecida como tlamatini, associada ao sábio, aparece em fontes coloniais que precisam ser lidas criticamente, considerando quem as registrou e em quais circunstâncias.'
    },
    {
      'title': 'Andes: pensamento e organização do mundo',
      'text': 'Nas sociedades andinas, incluindo os incas e povos anteriores, relações entre território, ancestralidade, reciprocidade, comunidade e natureza estruturavam formas próprias de compreender a vida coletiva. Conceitos como ayllu e ayni ajudam a investigar essas relações, mas não devem ser tratados como doutrinas universais ou equivalentes diretos de categorias europeias. A pesquisa depende de fontes arqueológicas, linguísticas, coloniais e de conhecimentos indígenas vivos.'
    },
    {
      'title': 'Povos indígenas da América do Norte',
      'text': 'As muitas nações indígenas da América do Norte possuem tradições distintas, transmitidas por narrativas, cerimônias, línguas, práticas territoriais e reflexão contemporânea. Algumas filosofias enfatizam a relacionalidade entre seres humanos, animais, águas, terras e gerações; outras abordam soberania, memória, conhecimento e responsabilidade. Não existe uma visão indígena norte-americana única: qualquer generalização precisa respeitar as diferenças entre povos.'
    },
    {
      'title': 'Colonização, independência e filosofia latino-americana',
      'text': 'A colonização trouxe debates sobre conquista, legitimidade, humanidade, escravização e direito, além de disputas entre perspectivas europeias e indígenas. Nos séculos XVIII e XIX, pensadores discutiram independência, educação, identidade e formação dos novos Estados. No século XX, a filosofia da libertação e outras correntes questionaram dependência, desigualdade, colonialidade e exclusão, ampliando o debate sobre quem produz conhecimento e a partir de quais experiências.'
    },
    {
      'title': 'O pensamento indígena é contemporâneo',
      'text': 'Filosofias indígenas não pertencem apenas ao passado. Intelectuais, comunidades e movimentos atuais elaboram reflexões sobre território, soberania, ecologia, memória, língua, direito e futuro. Estudar essas tradições exige reconhecer a autoria indígena, consultar pesquisadores e comunidades, e evitar tratar narrativas vivas como peças anônimas de museu.'
    }
  ],
  'references': [
    {
      'title': 'Latin American Philosophy',
      'institution': 'Internet Encyclopedia of Philosophy',
      'url': 'https://iep.utm.edu/latin-am/'
    },
    {
      'title': 'Native American Philosophy',
      'institution': 'The Oxford Handbook of World Philosophy',
      'url': 'https://academic.oup.com/edited-volume/28241/chapter-abstract/213354161'
    },
    {
      'title': 'Introduction to Philosophy · Indigenous Philosophy',
      'institution': 'OpenStax',
      'url': 'https://openstax.org/books/introduction-philosophy/pages/3-1-indigenous-philosophy'
    }
  ]
}
  ,
  'Filosofias da Europa': {
  'eyebrow': 'FILOSOFIA / EUROPA',
  'title': 'Filosofias da Europa',
  'period': 'Antiguidade ao presente',
  'area': 'Mediterrâneo, Europa medieval e modernidade',
  'readingTime': 'PANORAMA REGIONAL',
  'subtitle': 'Uma tradição internamente diversa, formada por debates antigos, medievais, modernos e contemporâneos.',
  'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Parthenon_from_west.jpg?width=1400',
  'imageAlt': 'O Partenon, em Atenas.',
  'artwork': 'Partenon · Atenas, Grécia',
  'introduction': 'A filosofia europeia é uma das tradições mais influentes na formação das universidades e disciplinas modernas, mas nunca foi homogênea. Ela se desenvolveu por meio de disputas entre escolas, línguas, religiões e projetos políticos. Também foi profundamente conectada a tradições do norte da África e do Oriente Médio, especialmente por traduções e debates medievais.',
  'sections': [
    {
      'title': 'Antiguidade grega e romana',
      'text': 'Na Grécia antiga, pensadores investigaram a natureza, a linguagem, a ética, a política, a lógica e o ser. Sócrates, Platão e Aristóteles tornaram-se referências centrais, ao lado de escolas como estoicismo, epicurismo, ceticismo e cinismo. Em Roma, autores como Cícero, Sêneca, Epicteto e Marco Aurélio adaptaram e transformaram debates gregos em contextos políticos e culturais diferentes.'
    },
    {
      'title': 'Idade Média: várias línguas, religiões e centros',
      'text': 'A filosofia medieval europeia não se limita ao cristianismo latino. Inclui a tradição bizantina em grego, pensadores cristãos em latim e vernáculos, filósofos judeus e muçulmanos que escreveram em árabe ou hebraico, além de redes de tradução. Debates sobre razão, fé, existência, linguagem, lógica, lei e política circularam entre centros de estudo e comunidades intelectuais.'
    },
    {
      'title': 'Renascimento e filosofia moderna',
      'text': 'Entre os séculos XV e XVIII, transformações científicas, religiosas, econômicas e políticas alteraram profundamente os problemas filosóficos. Humanismo, racionalismo, empirismo, contratualismo e Iluminismo discutiram o método científico, a origem do conhecimento, a liberdade, a autoridade e os direitos. Essas ideias também se relacionaram com expansão colonial, escravização e disputas sobre quem seria reconhecido como sujeito de direitos.'
    },
    {
      'title': 'Séculos XIX, XX e XXI',
      'text': 'A filosofia europeia contemporânea inclui correntes muito diferentes: idealismo, marxismo, fenomenologia, existencialismo, pragmatismo em diálogo transatlântico, filosofia analítica, teoria crítica, estruturalismo e pós-estruturalismo, entre outras. Seus debates abordam trabalho, linguagem, ciência, poder, gênero, tecnologia, democracia e crise ambiental. Nenhuma corrente resume sozinha o pensamento europeu atual.'
    }
  ],
  'references': [
    {
      'title': 'Ancient Greek Philosophy',
      'institution': 'Internet Encyclopedia of Philosophy',
      'url': 'https://iep.utm.edu/ancient-greek-philosophy/'
    },
    {
      'title': 'Medieval Philosophy',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/medieval-philosophy/'
    },
    {
      'title': 'The Enlightenment',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/enlightenment/'
    }
  ]
}
  ,
  'Filosofias do Oriente Médio': {
  'eyebrow': 'FILOSOFIA / ORIENTE MÉDIO',
  'title': 'Filosofias do Oriente Médio',
  'period': 'Antiguidade ao período contemporâneo',
  'area': 'Mesopotâmia, Pérsia e tradições de língua árabe, hebraica e siríaca',
  'readingTime': 'PANORAMA REGIONAL',
  'subtitle': 'Uma região de antigas cidades, tradições religiosas e redes intelectuais que conectaram continentes.',
  'image': 'https://commons.wikimedia.org/wiki/Special:FilePath/Isfahan-Naqsh-e_Jahan_Square.jpg?width=1400',
  'imageAlt': 'Praça Naqsh-e Jahan, em Isfahan, Irã.',
  'artwork': 'Praça Naqsh-e Jahan · Isfahan, Irã',
  'introduction': 'O Oriente Médio é uma região histórica e culturalmente diversa, atravessada por rotas entre África, Ásia e Europa. Aqui se desenvolveram tradições mesopotâmicas de reflexão sobre ordem e destino, debates persas, filosofias judaicas e cristãs orientais e uma ampla tradição filosófica em língua árabe. Não se trata de uma filosofia única, mas de um conjunto de histórias que se cruzam e também divergem.',
  'sections': [
    {
      'title': 'Mesopotâmia: ordem, destino e conhecimento',
      'text': 'Textos mesopotâmicos discutem a origem do mundo, a fragilidade humana, a justiça, a realeza, a sabedoria e a relação entre seres humanos e divindades. Obras como a Epopeia de Gilgamesh levantam questões sobre mortalidade, amizade, poder e limites da condição humana. Esses textos não são tratados filosóficos no formato acadêmico moderno, mas oferecem reflexão intelectual e ética que merece ser estudada em seu contexto.'
    },
    {
      'title': 'Tradições persas',
      'text': 'A história intelectual iraniana inclui tradições zoroastristas e debates posteriores sobre ética, ordem, verdade, escolha e responsabilidade. Ao longo dos séculos, o pensamento persa dialogou com filosofias gregas, tradições islâmicas, correntes místicas e literatura. É importante distinguir períodos, línguas e contextos, evitando reduzir a filosofia persa a uma única doutrina religiosa.'
    },
    {
      'title': 'Filosofia em língua árabe',
      'text': 'A partir do período abássida, especialmente em centros como Bagdá, movimentos de tradução colocaram textos gregos em circulação em árabe e estimularam comentários, críticas e novas investigações. Al-Kindī, Al-Fārābī, Avicena e Averróis são nomes importantes, mas pertencem a contextos diferentes. Debateram lógica, metafísica, medicina, intelecto, causalidade, política e a relação entre filosofia e revelação.'
    },
    {
      'title': 'Pensamento judaico e cristão oriental',
      'text': 'Filósofos judeus como Saadia Gaon e Maimônides, além de pensadores cristãos de língua siríaca, grega e árabe, participaram de debates sobre criação, interpretação, lei, razão e atributos divinos. As tradições não estavam isoladas: traduções, comentários e controvérsias atravessavam comunidades e idiomas. A filosofia medieval deve ser entendida como uma rede de encontros, não como uma herança exclusiva de uma religião.'
    },
    {
      'title': 'Um corredor intelectual entre regiões',
      'text': 'Bagdá, Damasco, Cairo, Córdoba, Toledo e outros centros conectaram estudiosos, manuscritos e técnicas de investigação. Textos gregos foram traduzidos e reinterpretados; obras em árabe circularam para o latim e o hebraico; ideias foram criticadas e reformuladas. Essas trocas ajudaram a constituir tradições filosóficas no Mediterrâneo e além dele.'
    }
  ],
  'references': [
    {
      'title': 'Medieval Philosophy',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/medieval-philosophy/'
    },
    {
      'title': 'Arabic and Islamic Philosophy of Religion',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/arabic-islamic-religion/'
    },
    {
      'title': 'Jewish Philosophy',
      'institution': 'Stanford Encyclopedia of Philosophy',
      'url': 'https://plato.stanford.edu/entries/jewish-philosophy/'
    }
  ]
}
  ,
  'Filosofia antiga': {
    eyebrow: 'FILOSOFIA / ANTIGUIDADE',
    title: 'Filosofia antiga',
    period: 'Do segundo milênio a.C. ao fim da Antiguidade tardia',
    area: 'História da Filosofia · tradições antigas',
    readingTime: '35 MIN DE LEITURA',
    subtitle: 'Um mundo de escolas, debates e investigações sobre natureza, conhecimento, virtude, política e vida boa.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parthenon_from_west.jpg?width=1600',
    imageAlt: 'O Partenon, templo dedicado a Atena, em Atenas.',
    artwork: 'Partenon · Atenas',
    introduction: 'A filosofia antiga não foi um movimento único nem nasceu em um só lugar. Entre sociedades do Mediterrâneo, do norte da África, do Oriente Médio, da Índia e da China, desenvolveram-se tradições intelectuais com vocabulários e objetivos próprios. Este percurso apresenta alguns dos debates mais conhecidos da Antiguidade e situa a filosofia grega em uma história mais ampla, sem transformar uma tradição em medida universal das outras.',
    sections: [
      { title: 'Um mundo antigo de perguntas', text: 'Muito antes e durante o período clássico grego, comunidades da Mesopotâmia, do Egito, da Índia e da China produziram reflexões sobre ordem cósmica, justiça, linguagem, governo, sofrimento e conduta. Textos sapienciais, debates religiosos, escolas de interpretação e observações da natureza constituíram ambientes intelectuais complexos. Nem toda reflexão antiga se apresentava como filosofia no sentido institucional moderno, mas isso não a torna menos importante: é necessário compreender cada tradição em seu próprio contexto, em vez de encaixá-la à força em uma genealogia europeia.' },
      { title: 'Os primeiros filósofos gregos e a natureza', text: 'Entre os séculos VI e V a.C., pensadores da Jônia e de outras regiões gregas investigaram a constituição do cosmos, a mudança, a permanência e os princípios da realidade. Tales, Anaximandro e Anaxímenes são associados às primeiras tentativas de explicar a natureza por princípios gerais. Heráclito destacou a transformação e a tensão; Parmênides questionou a possibilidade de pensar o não-ser e a mudança; Empédocles, Anaxágoras e os atomistas propuseram outras explicações. O que os aproxima não é uma doutrina comum, mas a disposição de apresentar argumentos que pudessem ser examinados e contestados.' },
      { title: 'Sócrates e a vida examinada', text: 'Com Sócrates, a investigação filosófica ganhou uma orientação marcante para questões éticas e políticas: o que é justiça, coragem, amizade, virtude ou conhecimento? Sócrates não deixou escritos conhecidos; sua figura chega até nós por testemunhos e representações de autores como Platão, Xenofonte e Aristófanes. O método associado a ele envolve perguntas, exame de definições e exposição de contradições. A ideia de que uma vida deve ser examinada tornou-se uma das imagens mais influentes da filosofia, embora a figura histórica e o personagem literário não devam ser confundidos.' },
      { title: 'Platão, Aristóteles e a organização do saber', text: 'Platão desenvolveu diálogos sobre conhecimento, realidade, amor, justiça, educação e organização política. Sua reflexão sobre as Formas, a alma e a cidade influenciou profundamente a filosofia posterior. Aristóteles, aluno de Platão, investigou lógica, biologia, física, metafísica, ética, política, retórica e poética, construindo um sistema de pesquisa de grande alcance. As diferenças entre os dois são tão importantes quanto suas continuidades: Aristóteles critica aspectos centrais do platonismo e oferece explicações próprias sobre substância, causalidade, natureza e virtude.' },
      { title: 'As escolas helenísticas e romanas', text: 'Após as conquistas de Alexandre e as transformações políticas do Mediterrâneo, escolas como estoicismo, epicurismo, ceticismo e cinismo responderam a novas condições de vida. Os estoicos relacionavam lógica, física e ética e defendiam a virtude como bem fundamental. Epicuro associava a vida feliz à ausência de perturbação e à compreensão dos desejos. Céticos investigavam os limites do assentimento, enquanto cínicos questionavam convenções sociais. Em Roma, autores como Cícero, Sêneca, Epicteto e Marco Aurélio adaptaram e desenvolveram debates gregos.' },
      { title: 'Filosofias antigas além do Mediterrâneo', text: 'Na Índia, escolas como Nyāya, Sāṃkhya, Vedānta, budismo e jainismo discutiram conhecimento, consciência, causalidade, sofrimento e libertação, com posições divergentes sobre o eu e a realidade. Na China, confucionistas, daoistas, moístas e legalistas debateram virtude, governo, linguagem, ordem e harmonia. Essas tradições não são apêndices da história grega: possuem problemas, textos, instituições e trajetórias próprios. Estudá-las em paralelo permite perceber tanto convergências quanto diferenças reais entre modos de filosofar.' }
    ],
    references: [
      { title: 'Presocratic Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/presocratics/' },
      { title: 'Ancient Greek Philosophy', institution: 'Internet Encyclopedia of Philosophy', url: 'https://iep.utm.edu/ancient-greek-philosophy/' },
      { title: 'Stoicism', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/stoicism/' },
      { title: 'Chinese Philosophy: Overview of Topics', institution: 'Internet Encyclopedia of Philosophy', url: 'https://iep.utm.edu/chinese-philosophy-overview-of-topics/' }
    ]
  },
  'Filosofia medieval': {
    eyebrow: 'FILOSOFIA / IDADE MÉDIA',
    title: 'Filosofia medieval',
    period: 'Aproximadamente séculos V–XV · cronologia debatida',
    area: 'Filosofia cristã, judaica, islâmica e bizantina',
    readingTime: '35 MIN DE LEITURA',
    subtitle: 'Uma rede de tradições, línguas e centros de estudo que discutiu razão, fé, lógica, política e a natureza da realidade.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hagia_Sophia_Inside.jpg?width=1400',
    imageAlt: 'Interior da Hagia Sophia, edifício histórico de Constantinopla.',
    artwork: 'Hagia Sophia · Constantinopla',
    introduction: 'A expressão “filosofia medieval” não designa apenas a Europa cristã latina. A pesquisa contemporânea reconhece um conjunto conectado de tradições latinas, bizantinas, islâmicas e judaicas, com produção em latim, grego, árabe, hebraico e outras línguas. Seus limites cronológicos variam conforme a região e o problema estudado. Traduções, comentários, controvérsias e instituições de ensino fizeram circular ideias entre comunidades que também discordavam profundamente entre si.',
    sections: [
      { title: 'O que chamamos de período medieval?', text: 'A periodização mais comum situa boa parte da filosofia medieval entre os séculos V e XV, mas as datas não funcionam igualmente para todas as regiões. Em vez de uma época de silêncio intelectual, esse período foi marcado por escolas, bibliotecas, centros de tradução, debates públicos e novas formas de ensino. A filosofia antiga continuou presente por meio de manuscritos, comentários e traduções, enquanto questões originais surgiam em contextos religiosos, políticos e científicos distintos.' },
      { title: 'Tradições cristãs latinas e bizantinas', text: 'No Ocidente latino, autores como Agostinho, Boécio, Anselmo, Abelardo e Tomás de Aquino discutiram vontade, mal, linguagem, universais, causalidade e relação entre razão e fé. No Império Bizantino, pensadores de língua grega preservaram, comentaram e transformaram heranças platônicas e aristotélicas. Essas tradições não foram uniformes: houve disputas sobre autoridade, método, interpretação e os limites da investigação racional.' },
      { title: 'Filosofia em sociedades islâmicas', text: 'A falsafa, a tradição filosófica em diálogo com textos gregos, desenvolveu investigações de lógica, metafísica, medicina, política e intelecto. Al-Kindī, Al-Fārābī, Avicena e Averróis são figuras centrais, mas não representam uma escola homogênea. Teólogos do kalām também elaboraram argumentos sofisticados sobre causalidade, liberdade, atributos divinos e criação. O pensamento em árabe foi produzido por autores de diferentes comunidades e circulou por amplas redes intelectuais.' },
      { title: 'Filosofias judaicas e encontros entre tradições', text: 'Pensadores judeus como Saadia Gaon, Ibn Gabirol, Maimônides e Gersonides participaram de debates sobre criação, profecia, lei, razão e interpretação. Muitos escreveram em árabe ou hebraico e dialogaram com filósofos muçulmanos, cristãos e com a tradição grega. Traduções para o latim e o hebraico fizeram circular obras e comentários, criando uma história de influência mútua, crítica e reformulação, não uma simples transmissão em linha reta.' },
      { title: 'Problemas que atravessaram séculos', text: 'Entre os grandes problemas medievais estavam a relação entre fé e razão, a existência e os atributos de Deus, a eternidade ou criação do mundo, a natureza dos universais, a relação entre corpo e alma, a liberdade humana e a presciência divina. A lógica ocupou papel central, tanto como instrumento de argumentação quanto como campo de investigação. Esses debates ajudaram a formar práticas universitárias e influenciaram a filosofia, a teologia, o direito e as ciências posteriores.' },
      { title: 'Universidades, traduções e transformação do saber', text: 'A expansão de escolas e universidades, especialmente a partir dos séculos XII e XIII, consolidou métodos de leitura, disputa e comentário. O acesso a traduções de Aristóteles e de autores árabes e judeus alterou currículos e provocou controvérsias. A filosofia medieval não deve ser reduzida à preparação da modernidade: ela possui questões próprias e contribuições que continuam relevantes para a lógica, a ética, a metafísica e a filosofia política.' }
    ],
    references: [
      { title: 'Medieval Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/medieval-philosophy/' },
      { title: 'Medieval Political Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/medieval-political/' },
      { title: 'Medieval Philosophy', institution: 'Oxford Bibliographies in Philosophy', url: 'https://academic.oup.com/reference/62401/reference-article-abstract/555524429' }
    ]
  },
  'Filosofia moderna': {
    eyebrow: 'FILOSOFIA / MODERNIDADE',
    title: 'Filosofia moderna',
    period: 'Séculos XV–XVIII · transições e cronologias variáveis',
    area: 'Conhecimento, ciência, política e subjetividade',
    readingTime: '40 MIN DE LEITURA',
    subtitle: 'A transformação das ideias sobre razão, experiência, natureza, liberdade, Estado e os limites do conhecimento.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Descartes_I%2C_202.jpg?width=1400',
    imageAlt: 'Retrato de René Descartes em uma edição de 1656 de Principia philosophiae.',
    artwork: 'René Descartes · retrato publicado em 1656',
    introduction: 'A filosofia moderna surgiu em meio a transformações profundas: expansão marítima e colonial, Reforma, revoluções científicas, formação dos Estados modernos, comércio global e mudanças nas instituições de conhecimento. Não foi uma substituição simples da religião pela razão, nem um movimento exclusivamente europeu sem conexões externas. Seus autores discutiram como justificar o conhecimento, compreender a natureza, organizar a política e definir a liberdade, enquanto outras vozes e experiências foram frequentemente excluídas dos cânones dominantes.',
    sections: [
      { title: 'Renascimento e novas formas de investigação', text: 'O humanismo renascentista recuperou textos antigos, valorizou a educação e renovou debates sobre linguagem, política, dignidade humana e história. A imprensa ampliou a circulação de ideias, enquanto mudanças religiosas e científicas questionaram autoridades estabelecidas. Pensadores como Maquiavel examinaram a política a partir de conflitos e instituições concretas; outros investigaram a natureza, a experiência e os limites das tradições herdadas.' },
      { title: 'A revolução científica e a imagem da natureza', text: 'Entre os séculos XVI e XVII, novas práticas matemáticas, observacionais e experimentais transformaram o estudo da natureza. Copérnico, Galileu, Kepler e Newton contribuíram para modelos que desafiaram concepções cosmológicas anteriores. A filosofia passou a discutir o método científico, a relação entre matemática e realidade, a causalidade e a diferença entre qualidades percebidas e propriedades físicas. Ciência e filosofia não estavam separadas como disciplinas atuais: seus problemas e métodos se desenvolveram em diálogo.' },
      { title: 'Racionalismo: o papel da razão', text: 'Descartes procurou fundamentos seguros para o conhecimento e tornou célebre a estratégia da dúvida metódica. Spinoza construiu uma filosofia sistemática sobre substância, natureza, liberdade e afetos; Leibniz investigou lógica, metafísica e princípios de razão suficiente. O rótulo “racionalismo” reúne autores diferentes e é uma categoria historiográfica útil, mas discutida: não deve sugerir que esses pensadores ignoravam a experiência ou que compartilhavam uma doutrina única.' },
      { title: 'Empirismo: experiência e conhecimento', text: 'Locke argumentou contra ideias inatas e analisou como a experiência participa da formação das ideias. Berkeley questionou a noção de matéria independente da percepção, enquanto Hume investigou causalidade, indução, identidade pessoal e os limites da razão. A oposição didática entre racionalismo e empirismo ajuda a organizar debates, mas simplifica a diversidade do período e não descreve perfeitamente todos os autores. O problema central era compreender o que podemos conhecer e com que justificativa.' },
      { title: 'Kant e a virada crítica', text: 'Immanuel Kant procurou responder ao conflito entre racionalismo e empirismo perguntando pelas condições que tornam a experiência e o conhecimento possíveis. Na filosofia teórica, investigou os limites do conhecimento humano; na ética, formulou uma concepção de autonomia e dever; na estética, analisou juízos de gosto e finalidade. Sua obra não encerrou os debates, mas reorganizou problemas que marcariam o idealismo alemão e boa parte da filosofia posterior.' },
      { title: 'Liberdade, direitos e contradições da modernidade', text: 'A filosofia política moderna discutiu soberania, contrato social, tolerância, propriedade, direitos e legitimidade do poder. Hobbes, Locke, Rousseau, Montesquieu, Wollstonecraft e outros autores formularam respostas distintas para a organização da vida coletiva. Ao mesmo tempo, a modernidade esteve ligada à colonização, à escravização e a hierarquias de gênero e raça. Uma história crítica precisa estudar tanto as ideias de liberdade quanto as contradições históricas que limitaram quem podia exercê-la e ser reconhecido como sujeito político.' }
    ],
    references: [
      { title: 'Early Modern Rationalism', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/rationalism-early-modern/' },
      { title: 'Locke: Epistemology', institution: 'Internet Encyclopedia of Philosophy', url: 'https://iep.utm.edu/locke-ep/' },
      { title: 'Immanuel Kant: Metaphysics', institution: 'Internet Encyclopedia of Philosophy', url: 'https://iep.utm.edu/kantmeta/' },
      { title: 'The Enlightenment', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/enlightenment/' }
    ]
  },
  'Filosofia contemporânea': {
    eyebrow: 'FILOSOFIA / CONTEMPORANEIDADE',
    title: 'Filosofia contemporânea',
    period: 'Séculos XIX, XX e XXI',
    area: 'Linguagem, existência, sociedade, ciência e tecnologia',
    readingTime: '40 MIN DE LEITURA',
    subtitle: 'Um campo plural que questiona a sociedade, a linguagem, a experiência, o poder, a ciência e o futuro humano.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Simone_de_Beauvoir_.jpg?width=1400',
    imageAlt: 'Retrato em tinta e aquarela da filósofa Simone de Beauvoir.',
    artwork: 'Simone de Beauvoir · retrato em tinta e aquarela',
    introduction: 'A filosofia contemporânea não é uma escola única nem um período com fronteiras universalmente aceitas. Ela reúne tradições que se desenvolveram desde o século XIX e continuam em transformação. Mudanças industriais, revoluções políticas, guerras, movimentos de emancipação, avanços científicos e novas tecnologias alteraram os problemas filosóficos. Ao lado de debates clássicos sobre verdade e realidade, ganharam força questões sobre linguagem, corpo, gênero, raça, trabalho, colonialismo, ambiente e inteligência artificial.',
    sections: [
      { title: 'O século XIX: história, sociedade e crítica', text: 'O século XIX foi marcado por industrialização, urbanização, revoluções e novas ciências humanas. Hegel investigou a história, a liberdade e as formas de consciência; Marx analisou as relações de produção, a exploração e as contradições do capitalismo; Kierkegaard enfatizou a existência singular, a escolha e a angústia; Nietzsche criticou valores morais e formas tradicionais de verdade. Esses autores não formam uma corrente homogênea, mas abriram caminhos decisivos para debates posteriores.' },
      { title: 'Filosofia analítica: linguagem e argumentação', text: 'A tradição analítica desenvolveu-se a partir de trabalhos sobre lógica, linguagem, matemática e conhecimento. Frege, Russell, Moore e Wittgenstein participaram de debates sobre sentido, referência, proposições e estrutura lógica. Ao longo do século XX, a filosofia analítica ampliou seu campo para ética, mente, ciência, política e linguagem comum. Não é apenas um estilo técnico: trata-se de uma tradição diversa, com disputas internas sobre método e problemas.' },
      { title: 'Fenomenologia e filosofia continental', text: 'A fenomenologia, associada a Edmund Husserl, investiga como as coisas aparecem à experiência e como a consciência se dirige a objetos e significados. Heidegger, Merleau-Ponty e outros autores transformaram essas questões ao discutir existência, corpo, tempo, mundo e intersubjetividade. A expressão “filosofia continental” agrupa correntes heterogêneas, entre elas fenomenologia, hermenêutica, existencialismo, estruturalismo e pós-estruturalismo; não deve ser tratada como uma doutrina uniforme ou como simples oposto da filosofia analítica.' },
      { title: 'Existência, liberdade e responsabilidade', text: 'O existencialismo colocou no centro a experiência concreta de existir, a finitude, a liberdade, a responsabilidade e a busca de sentido. Kierkegaard e Nietzsche são antecedentes importantes; no século XX, Sartre, Simone de Beauvoir, Camus e outros desenvolveram respostas diferentes. A liberdade não aparece como poder ilimitado: ela é vivida em situações históricas, relações sociais e condições materiais. Por isso, questões existenciais também se conectam à ética e à política.' },
      { title: 'Pragmatismo, teoria crítica e emancipação', text: 'O pragmatismo, desenvolvido por Peirce, William James e John Dewey, relaciona investigação, experiência e ação, embora seus autores discordem sobre verdade, significado e método. A teoria crítica examinou como economia, cultura, ideologia e poder moldam a vida social. Filosofias feministas, antirracistas, africanas, latino-americanas, indígenas e pós-coloniais questionaram exclusões do cânone e investigaram quem pode produzir conhecimento, como desigualdades são naturalizadas e quais formas de emancipação são possíveis.' },
      { title: 'Os desafios do presente', text: 'Debates atuais incluem mudanças climáticas, biotecnologia, vigilância digital, inteligência artificial, desinformação, desigualdade, migrações e transformações do trabalho. A filosofia da tecnologia pergunta como sistemas técnicos reorganizam autonomia, responsabilidade e poder; a ética ambiental discute o valor da vida não humana e os deveres entre gerações; a filosofia política investiga democracia, justiça e direitos. A contemporaneidade permanece aberta: suas perguntas mudam junto com o mundo que tentamos compreender.' }
    ],
    references: [
      { title: 'Existentialism', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/existentialism/' },
      { title: 'Phenomenology', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/phenomenology/' },
      { title: 'Pragmatism', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/pragmatism/' },
      { title: 'Feminist Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/feminist-philosophy/' }
    ]
  },
  'Grandes questões humanas': {
    eyebrow: 'FILOSOFIA / QUESTÕES FUNDAMENTAIS',
    title: 'Grandes questões humanas',
    period: 'Problemas permanentes · respostas em transformação',
    area: 'Metafísica, epistemologia, ética, política e estética',
    readingTime: '30 MIN DE LEITURA',
    subtitle: 'Perguntas que atravessam épocas: o que existe, o que podemos saber, como devemos viver e o que dá sentido à experiência.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Thinker_%28Le_Penseur%29_MET_4522.jpg?width=1400',
    imageAlt: 'A escultura O Pensador, de Auguste Rodin, fotografada no Metropolitan Museum of Art.',
    artwork: 'Auguste Rodin · O Pensador',
    introduction: 'A filosofia pode ser estudada por períodos e tradições, mas também pelas perguntas que retornam em diferentes contextos. O que é real? Como distinguir conhecimento de opinião? Existe uma vida boa? O que torna uma sociedade justa? Somos livres? O que é a consciência? Essas questões não possuem respostas definitivas compartilhadas por todos. Seu valor está também em explicitar pressupostos, comparar argumentos e compreender por que pessoas e escolas chegam a conclusões diferentes.',
    sections: [
      { title: 'O que existe? Realidade, ser e mudança', text: 'A metafísica investiga questões sobre existência, identidade, causalidade, tempo, possibilidade e a estrutura fundamental da realidade. O que significa dizer que algo existe? Uma pessoa continua sendo a mesma ao longo da vida? O tempo é uma dimensão do mundo ou uma forma de organizar a experiência? Há universais ou apenas coisas particulares? As respostas variam entre realismo, idealismo, materialismo, dualismo e outras posições, cada uma com problemas e argumentos próprios.' },
      { title: 'O que podemos saber? Verdade e conhecimento', text: 'A epistemologia pergunta o que é conhecimento, como crenças podem ser justificadas e quais são os limites da investigação humana. Percepção, memória, testemunho, razão e ciência são fontes possíveis de conhecimento, mas também podem falhar. A distinção entre verdade e certeza é central: sentir-se seguro de uma ideia não garante que ela seja verdadeira. Ceticismo, falibilismo e teorias da justificação oferecem respostas diferentes sobre como lidar com erro e dúvida.' },
      { title: 'Quem somos? Identidade, mente e consciência', text: 'A filosofia da mente investiga a relação entre experiência subjetiva, corpo, cérebro, linguagem e mundo. O que é estar consciente? Como explicar a sensação de dor, a memória ou a percepção de cores? A identidade pessoal depende do corpo, da continuidade psicológica, das relações sociais ou de uma combinação desses elementos? O debate envolve dualismo, fisicalismo, funcionalismo, teorias da consciência e discussões sobre inteligência artificial.' },
      { title: 'Como devemos viver? Ética e responsabilidade', text: 'A ética examina o que torna ações certas ou erradas, quais valores merecem orientar a vida e como lidar com conflitos morais. Consequencialistas avaliam resultados; teorias do dever enfatizam princípios e obrigações; a ética das virtudes investiga caráter, hábitos e formas de florescimento humano. Também existem perspectivas do cuidado, comunitárias, feministas, indígenas e religiosas. Dilemas concretos mostram que princípios podem entrar em conflito e que decisões exigem atenção às circunstâncias e às pessoas afetadas.' },
      { title: 'Como viver juntos? Justiça, poder e liberdade', text: 'A filosofia política pergunta por que governos são legítimos, quais direitos devem ser protegidos e como distribuir poder, recursos e oportunidades. Liberdade pode significar ausência de interferência, capacidade real de agir ou participação nas decisões coletivas. Justiça envolve igualdade, equidade, reconhecimento, reparação e condições materiais. Debates sobre democracia, autoridade, propriedade, punição, fronteiras e direitos sociais mostram que a organização da sociedade é também uma questão filosófica.' },
      { title: 'O que torna a vida significativa?', text: 'A pergunta pelo sentido da vida pode envolver propósito, vínculos, criação, responsabilidade, espiritualidade, finitude e participação em algo maior que o indivíduo. Algumas tradições relacionam sentido à virtude; outras, à liberdade, ao cuidado, à comunidade ou à construção de projetos. A filosofia não precisa impor uma resposta única: pode esclarecer o que diferentes pessoas querem dizer com “sentido” e investigar se uma vida significativa depende de propósito objetivo, escolhas pessoais ou relações compartilhadas.' },
      { title: 'O que é belo? Arte, gosto e expressão', text: 'A estética investiga beleza, experiência artística, interpretação, imaginação e valor cultural. Uma obra é arte por sua forma, intenção, contexto, recepção ou por uma combinação desses elementos? O gosto é individual ou pode ser discutido publicamente? A arte representa o mundo, transforma a percepção ou cria realidades próprias? Essas perguntas conectam estética à política, à história, à identidade e às formas pelas quais comunidades expressam experiências.' }
    ],
    references: [
      { title: 'Plato’s Middle Period Metaphysics and Epistemology', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/plato-metaphysics/' },
      { title: 'Epistemology', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/epistemology/' },
      { title: 'Ethics', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/ethics-virtue/' },
      { title: 'Political Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/political-philosophy/' },
      { title: 'Aesthetics', institution: 'Internet Encyclopedia of Philosophy', url: 'https://iep.utm.edu/aesthetics/' }
    ]
  },
  'Correntes filosóficas': {
    eyebrow: 'FILOSOFIA / ESCOLAS E MOVIMENTOS',
    title: 'Correntes filosóficas',
    period: 'Da Antiguidade ao século XXI',
    area: 'Escolas, métodos e tradições de pensamento',
    readingTime: '40 MIN DE LEITURA',
    subtitle: 'Um mapa de escolas e movimentos: suas ideias centrais, diferenças, diálogos e conflitos.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Philosophen.jpg?width=1400',
    imageAlt: 'Representação de três filósofos chineses: Laozi, Wen Wang e Confúcio.',
    artwork: 'Tradições chinesas · Laozi, Wen Wang e Confúcio',
    introduction: 'Uma corrente filosófica reúne autores, problemas ou métodos que compartilham algumas ideias, mas raramente constitui um bloco uniforme. Os nomes das escolas podem ser criados muito depois de seus primeiros representantes, e pensadores associados a uma mesma tradição frequentemente discordam entre si. Este panorama apresenta algumas correntes influentes sem sugerir que esgotem a filosofia mundial: tradições africanas, asiáticas, indígenas e latino-americanas também possuem escolas, debates e conceitos próprios.',
    sections: [
      { title: 'Estoicismo: virtude, razão e natureza', text: 'Fundado em Atenas por Zenão de Cítio, o estoicismo antigo articulava lógica, física e ética. A virtude era considerada o bem fundamental, enquanto riqueza, saúde e prestígio não garantiam por si mesmos uma vida boa. A escola investigava como compreender a natureza, avaliar impressões e agir com responsabilidade. Seus autores romanos, como Sêneca, Epicteto e Marco Aurélio, desenvolveram temas que continuam a ser discutidos, embora versões populares atuais frequentemente simplifiquem a doutrina antiga.' },
      { title: 'Epicurismo e ceticismo: prazer, tranquilidade e dúvida', text: 'Epicuro defendia que uma vida feliz depende de prazeres estáveis, amizade e ausência de perturbação, e não de consumo ilimitado. O epicurismo também elaborou uma filosofia da natureza para afastar medos infundados. Os céticos, por sua vez, examinaram a possibilidade de alcançar conhecimento seguro e, em algumas versões, recomendaram suspender o juízo quando os argumentos se equilibram. Essas escolas responderam de modos diferentes à pergunta sobre como viver diante da incerteza.' },
      { title: 'Racionalismo e empirismo: caminhos do conhecimento', text: 'Na filosofia moderna, racionalismo e empirismo são categorias usadas para organizar debates sobre a origem e a justificação do conhecimento. Racionalistas costumam destacar o papel da razão e de princípios não derivados diretamente dos sentidos; empiristas dão prioridade à experiência e à observação. Descartes, Spinoza e Leibniz são associados ao racionalismo; Locke, Berkeley e Hume ao empirismo. A distinção é útil, mas não absoluta: os autores são mais complexos que os rótulos e não formavam dois grupos perfeitamente separados.' },
      { title: 'Idealismo e materialismo: o que fundamenta a realidade?', text: 'Idealismos atribuem papel fundamental à mente, às ideias, à consciência ou a estruturas conceituais na compreensão da realidade, mas diferem bastante entre si. Materialismos enfatizam a realidade material e procuram explicar fenômenos sem recorrer a entidades imateriais como fundamento último. O idealismo alemão, associado a Kant e Hegel em sentidos diferentes, não é idêntico ao idealismo de Berkeley; o materialismo histórico de Marx também não se reduz a uma tese simples de que “só existe matéria”.' },
      { title: 'Marxismo e teoria crítica: sociedade e transformação', text: 'O marxismo investiga as relações entre produção, classes sociais, ideologia, Estado e transformação histórica. A partir de Marx e Engels, diferentes autores desenvolveram interpretações e estratégias políticas diversas, muitas vezes em desacordo. A teoria crítica, especialmente associada à Escola de Frankfurt, examinou como economia, cultura, racionalidade instrumental e formas de dominação se articulam. Essas tradições perguntam não apenas como a sociedade funciona, mas também quais condições permitem criticá-la e transformá-la.' },
      { title: 'Fenomenologia e existencialismo: experiência e existência', text: 'A fenomenologia estuda estruturas da experiência e os modos como o mundo aparece à consciência. O existencialismo enfatiza existência concreta, liberdade, finitude, escolha e responsabilidade. Husserl, Heidegger, Sartre, Beauvoir e Merleau-Ponty são associados a esses debates, mas não defendem uma mesma doutrina. A experiência corporal, a situação histórica e as relações com outras pessoas ocupam papéis centrais em diferentes versões dessas correntes.' },
      { title: 'Pragmatismo: ideias, investigação e consequências', text: 'O pragmatismo surgiu nos Estados Unidos no final do século XIX, com autores como Charles S. Peirce, William James e John Dewey. Em linhas gerais, relaciona significado, conhecimento e investigação às práticas e consequências da ação. Isso não significa simplesmente que “verdade é aquilo que funciona”: os pragmatistas discordam sobre o que conta como investigação, experiência, comunidade e justificação. A tradição também influenciou debates sobre educação, democracia, ciência e reforma social.' },
      { title: 'Filosofias feministas, anticoloniais e outras perspectivas', text: 'Filosofias feministas investigam gênero, poder, corpo, cuidado e as condições sociais de produção do conhecimento. Pensamentos antirracistas, africanos, indígenas, latino-americanos e pós-coloniais questionam hierarquias históricas e a exclusão de experiências e autores dos cânones. Essas perspectivas não são um complemento decorativo à história da filosofia: transformam os próprios problemas, métodos e critérios usados para definir o que é conhecimento, liberdade, justiça e humanidade.' }
    ],
    references: [
      { title: 'Stoicism', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/stoicism/' },
      { title: 'Pragmatism', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/pragmatism/' },
      { title: 'Phenomenology', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/phenomenology/' },
      { title: 'Existentialism', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/existentialism/' },
      { title: 'Africana Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/africana/' }
    ]
  }

  ,
  'Filósofos': {
    title: 'Filósofos', eyebrow: 'PERSONALIDADES · FILOSOFIA',
    period: 'Da Antiguidade ao presente', area: 'História global do pensamento',
    readingTime: 'ACERVO DE PERSONAGENS',
    subtitle: 'Vidas, épocas e ideias que mudaram a maneira como diferentes sociedades pensaram o mundo.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%20School%20of%20Athens.jpg?width=1400',
    imageAlt: 'Afresco A Escola de Atenas, de Rafael, reunindo filósofos da Antiguidade.',
    artwork: 'Rafael · A Escola de Atenas',
    introduction: 'Este acervo reúne filósofos e pensadores de diferentes épocas, regiões e tradições. Cada perfil situa a pessoa em seu próprio mundo histórico: suas instituições, conflitos, línguas, interlocutores e problemas. A seleção não pretende estabelecer um cânone definitivo nem tratar a filosofia europeia como medida universal. Ela funciona como uma porta de entrada para percursos que atravessam África, Ásia, Américas, Europa e Oriente Médio.',
    backgroundImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%20School%20of%20Athens.jpg?width=1800',
    sections: [
      { title: 'Pensar em muitos mundos', text: 'A filosofia não nasceu de uma única cidade nem seguiu uma única linha. Diferentes sociedades elaboraram perguntas sobre a realidade, a justiça, a vida boa, a linguagem, o poder e o conhecimento. Este acervo aproxima essas trajetórias sem apagar suas diferenças históricas.' },
      { title: 'Como explorar os perfis', text: 'Abra cada personagem para conhecer seu contexto, suas ideias, suas obras e seu legado. As datas e classificações variam conforme a documentação disponível; quando houver controvérsia, ela deve ser entendida como parte da própria história do pensamento.' }
    ],
    references: [
      { title: 'Africana Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/africana/' },
      { title: 'Chinese Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/chinese-phil/' },
      { title: 'Indian Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/indian-philosophy/' },
      { title: 'Latin American Philosophy', institution: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/latin-american-philosophy/' }
    ]
  },

  'Mitologia nórdica': {
    eyebrow: 'MITOLOGIAS / MUNDO NÓRDICO',
    title: 'Mitologia nórdica',
    period: 'Escandinávia medieval · tradições preservadas sobretudo entre os séculos XIII e XIV',
    area: 'Cosmologia, deuses e narrativas nórdicas',
    readingTime: '18 MIN DE LEITURA',
    subtitle: 'Uma visão de mundos entrelaçados, deuses sujeitos ao destino e uma batalha final que transforma o próprio cosmos.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Odin_yggdrasil.jpg?width=1600',
    imageAlt: 'Yggdrasil, a árvore que conecta os mundos na tradição nórdica, em gravura de Oluf Bagge.',
    artwork: 'Oluf Bagge · Yggdrasil · gravura publicada em tradução da Edda em prosa, 1847',
    introduction: 'A mitologia nórdica reúne narrativas de diferentes comunidades germânicas do norte da Europa. Conhecemos boa parte delas por poemas éddicos e pela prosa de Snorri Sturluson, registrados na Islândia medieval, séculos depois de muitas das tradições terem circulado oralmente. Por isso, não existe uma única versão fixa: nomes, genealogias e episódios variam entre fontes. No centro desse universo estão mundos conectados, divindades que enfrentam limites e um destino cósmico que nem mesmo os deuses conseguem evitar.',
    sections: [
      {
        title: 'Um cosmos tecido por mundos',
        text: 'As fontes descrevem diferentes regiões ligadas por Yggdrasil, a árvore do mundo. As listas e a organização desses mundos variam entre poemas e interpretações posteriores, mas a imagem da árvore expressa relações entre deuses, gigantes, mortos e seres humanos. O cosmos não é um cenário imóvel: é uma estrutura viva, atravessada por forças que o sustentam e ameaçam.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Odin_yggdrasil.jpg?width=1200',
        imageCaption: 'Yggdrasil, a árvore-mundo em uma representação publicada no século XIX.'
      },
      {
        title: 'A origem: Ginnungagap, fogo e gelo',
        text: 'Na cosmogonia preservada pela Edda em prosa, o vazio chamado Ginnungagap separava regiões de frio e calor. Do encontro dessas forças surgiu Ymir, ancestral dos gigantes de gelo, e também a vaca primordial Auðumbla. A partir desse cenário, os deuses ligados a Borr mataram Ymir e organizaram o mundo com partes de seu corpo. Trata-se de uma narrativa de criação por transformação e violência cósmica, não de uma doutrina única compartilhada por todos os povos nórdicos.'
      },
      {
        title: 'Os Æsir, os Vanir e a ordem divina',
        text: 'Entre os grupos divinos mais conhecidos estão os Æsir, associados a figuras como Odin, Thor e Frigg, e os Vanir, ligados em algumas fontes à fertilidade, à prosperidade e à relação com a natureza. A guerra entre esses grupos termina em acordo, troca de reféns e integração. O episódio sugere que a ordem divina também se constrói por conflito, negociação e aliança.'
      },
      {
        title: 'Odin, Thor, Loki e os limites dos deuses',
        text: 'Odin busca conhecimento, mesmo quando isso exige sacrifício; Thor protege os deuses e os humanos contra forças ameaçadoras; Loki transita entre a ajuda e a ruptura, e suas ações contribuem para a crise que antecede o fim do mundo. Essas figuras não são personagens de uma moral simples. Suas histórias exploram poder, astúcia, lealdade, honra, risco e o preço de conhecer o destino.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Odin%20%28Manual%20of%20Mythology%29.jpg?width=1200',
        imageCaption: 'Odin entronizado, acompanhado por seus corvos e lobos, em ilustração de 1874.'
      },
      {
        title: 'O destino e o Ragnarök',
        text: 'Ragnarök é a sequência de acontecimentos que conduz ao confronto final entre deuses e forças adversárias. A morte de Baldr, a ruptura de vínculos, sinais de desordem e a libertação de seres ameaçadores preparam o conflito. Odin enfrenta Fenrir; Thor combate a serpente Jörmungandr; e vários deuses encontram seu próprio fim. O episódio não representa apenas destruição: algumas fontes descrevem a renovação da terra e a continuidade da vida depois da catástrofe.',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Thor%20and%20J%C3%B6rmungandr%20by%20Fr%C3%B8lich.svg',
        imageCaption: 'Thor e a serpente do mundo em uma ilustração de Lorenz Frølich.'
      },
      {
        title: 'Como essas histórias chegaram até nós',
        text: 'A maior parte dos textos que hoje consultamos foi escrita na Islândia medieval. A Edda poética preserva poemas de diferentes épocas e estilos; a Edda em prosa, composta por Snorri Sturluson no século XIII, organiza narrativas e oferece explicações para a poesia. Essas fontes foram registradas em sociedades cristianizadas e devem ser lidas com atenção à distância entre a tradição oral, a escrita medieval e as interpretações modernas.'
      }
    ],
    references: [
      { title: 'The Poetic Edda', institution: 'The Viking Society for Northern Research · edição e tradução acadêmica', url: 'https://vsnr.org/publications/poetic-edda/' },
      { title: 'The Prose Edda', institution: 'The Viking Society for Northern Research', url: 'https://vsnr.org/publications/prose-edda/' },
      { title: 'Norse Mythology', institution: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/topic/Norse-mythology' }
    ]
  },


  'Mitologia egípcia': {
    eyebrow: 'MITOLOGIAS / VALE DO NILO', title: 'Mitologia egípcia', period: 'Egito antigo · tradições registradas ao longo de milênios', area: 'Cosmogonia, deuses, morte e renovação', readingTime: '16 MIN DE LEITURA', subtitle: 'Às margens do Nilo, criação, realeza e eternidade se entrelaçam em histórias de deuses e humanos.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Book_of_the_Dead_of_Ani.jpg?width=1600', imageAlt: 'Vinheta do Papiro de Ani, conjunto funerário ilustrado do Egito antigo.', artwork: 'Papiro de Ani · Livro dos Mortos',
    introduction: 'A religião egípcia não formava um sistema único e imutável. Cultos locais, centros sacerdotais e práticas funerárias mudaram ao longo de mais de três milênios. Mitos sobre a criação, a realeza divina, a morte e a renovação ajudavam a pensar a ordem do mundo, frequentemente expressa pela ideia de maat: equilíbrio, justiça e harmonia.',
    sections: [
      {title:'Muitos começos para o mundo',text:'Heliópolis, Mênfis e Hermópolis preservaram cosmogonias diferentes. Em uma tradição, Atum emerge das águas primordiais de Nun; em outra, Ptah cria por pensamento e palavra. Essas narrativas não precisam ser fundidas numa cronologia única: mostram como diferentes centros explicavam a origem e a organização do cosmos.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Atum.svg?width=1000'},
      {title:'Osíris, Ísis e Hórus',text:'O mito de Osíris reúne morte, recomposição e continuidade da realeza. Ísis procura e reúne o corpo do companheiro; Hórus cresce e disputa com Seth a legitimidade do trono. O ciclo articulava fertilidade, sucessão política e esperança de renovação após a morte.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Isis_and_Horus.jpg?width=1200'},
      {title:'Rá, o Sol e a viagem diária',text:'Rá atravessa o céu durante o dia e percorre o mundo subterrâneo à noite. A viagem noturna envolve o enfrentamento de Apófis, força do caos que ameaça interromper o ciclo solar. O nascer do Sol representa a restauração cotidiana da ordem.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Ra_%28Egyptian_sun_god%29.svg?width=1000'},
      {title:'Maat e a ordem do mundo',text:'Maat é princípio de verdade, justiça e equilíbrio, associado à deusa de mesmo nome. O faraó tinha a responsabilidade ritual e política de sustentar essa ordem, mas ela também orientava a conduta individual e a avaliação moral dos mortos.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Maat.svg?width=1000'},
      {title:'A morte e a vida depois da vida',text:'Textos funerários como os Textos das Pirâmides, os Textos dos Sarcófagos e o chamado Livro dos Mortos reuniam fórmulas, imagens e orientações para a jornada do falecido. A pesagem do coração diante de Osíris expressava a avaliação da vida em relação à maat.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Weighing_of_the_heart.jpg?width=1200'}
    ], references:[{title:'Ancient Egyptian Religion',institution:'UCLA Encyclopedia of Egyptology',url:'https://escholarship.org/uc/nelc_uee'},{title:'Book of the Dead',institution:'The British Museum',url:'https://www.britishmuseum.org/collection/galleries/egyptian-death-and-afterlife'}]
  },
  'Mitologia romana': {
    eyebrow:'MITOLOGIAS / ROMA ANTIGA',title:'Mitologia romana',period:'Roma antiga · da tradição arcaica ao período imperial',area:'Deuses, fundação e destino de Roma',readingTime:'15 MIN DE LEITURA',subtitle:'Uma tradição de ritos, ancestrais e narrativas que ligavam a cidade à memória dos deuses.',
    image:'https://commons.wikimedia.org/wiki/Special:FilePath/Aeneas_fleeing_Troy_by_Federico_Barocci.jpg?width=1600',imageAlt:'Eneias deixa Troia carregando o pai, em pintura de Federico Barocci.',artwork:'Federico Barocci · Eneias fugindo de Troia',
    introduction:'A religião romana combinava cultos domésticos, ritos públicos, divindades itálicas e apropriações de tradições gregas e de outros povos. Seus mitos de origem não eram apenas histórias: ajudavam a explicar instituições, deveres cívicos e a relação entre Roma, seus antepassados e o sagrado.',
    sections:[
      {title:'Antes dos grandes deuses',text:'Jano, Vesta, os Lares e os Penates mostram a importância romana de limiares, fogo doméstico e proteção da casa. Muitos cultos eram definidos por ritos precisos, calendários e responsabilidades familiares e cívicas.'},
      {title:'Júpiter, Juno e Minerva',text:'A chamada Tríade Capitolina ocupava lugar central na religião pública. Júpiter representava soberania e juramentos; Juno, proteção e comunidade; Minerva, inteligência, artes e ofícios. A configuração dos cultos variou ao longo da história romana.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Capitoline_Triad.jpg?width=1200'},
      {title:'A fundação: Eneias, Rômulo e Remo',text:'A tradição ligava Roma aos sobreviventes de Troia por meio de Eneias, cuja jornada foi narrada por Virgílio. Em outra camada lendária, Rômulo e Remo, filhos de Reia Sílvia e associados a Marte, são amamentados por uma loba. Rômulo torna-se o fundador da cidade após o conflito com o irmão.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Romulus_and_Remus.jpg?width=1200'},
      {title:'Deuses, ritos e vida pública',text:'Sacrifícios, votos, augúrios e festivais estruturavam a relação com os deuses. A pax deorum, ou harmonia com as potências divinas, dependia da execução correta dos ritos e era entendida como condição para a segurança coletiva.'},
      {title:'A Eneida e o destino romano',text:'Na Eneida, Virgílio transforma a jornada de Eneias em narrativa sobre sofrimento, dever e fundação. O poema conecta a memória troiana ao destino histórico de Roma, sem ser tratado como relato documental da origem da cidade.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Vergilius_Augusteus.jpg?width=1200'}
    ],references:[{title:'Roman Religion',institution:'Encyclopaedia Britannica',url:'https://www.britannica.com/topic/Roman-religion'},{title:'The Aeneid',institution:'Perseus Digital Library',url:'https://www.perseus.tufts.edu/hopper/text?doc=Verg.+A.'}]
  },
  'Mitologia japonesa': {
    eyebrow:'MITOLOGIAS / JAPÃO',title:'Mitologia japonesa',period:'Tradições japonesas · registros escritos a partir do século VIII',area:'Kami, criação das ilhas e linhagens divinas',readingTime:'16 MIN DE LEITURA',subtitle:'Ilhas nascidas do oceano, kami ligados à natureza e histórias de luz, purificação e transformação.',
    image:'https://commons.wikimedia.org/wiki/Special:FilePath/Izanagi_and_Izanami.jpg?width=1600',imageAlt:'Representação artística de Izanagi e Izanami na tradição japonesa.',artwork:'Narrativas do Kojiki e do Nihon Shoki',
    introduction:'As narrativas hoje chamadas de mitologia japonesa foram preservadas em fontes como o Kojiki (712) e o Nihon Shoki (720), textos que também organizavam memórias políticas e linhagens imperiais. Elas dialogam com práticas xintoístas, cultos locais e, em períodos posteriores, com o budismo. Não existe uma única versão de todos os episódios.',
    sections:[
      {title:'Izanagi e Izanami: a criação das ilhas',text:'O casal primordial recebe a tarefa de organizar a terra. Com a lança celestial, agita o oceano e dá origem à primeira ilha; depois, em diferentes episódios, gera outras ilhas e numerosos kami. A criação aparece como gesto ritual e relação entre forças divinas.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Izanagi_and_Izanami.jpg?width=1200'},
      {title:'Amaterasu e a luz do céu',text:'Amaterasu, kami solar, ocupa posição central nas narrativas e na tradição imperial japonesa. Após um conflito com Susanoo, recolhe-se numa caverna, mergulhando o mundo na escuridão. A astúcia dos outros kami consegue atraí-la para fora e restaurar a luz.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Amaterasu_emerging_from_the_cave.jpg?width=1200'},
      {title:'Susanoo e a serpente de oito cabeças',text:'Expulso do domínio celeste em algumas versões, Susanoo encontra uma família ameaçada por Yamata-no-Orochi. Ele derrota a serpente e encontra em sua cauda uma espada, associada posteriormente às insígnias imperiais.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Susanoo_slays_the_eight-headed_dragon.jpg?width=1200'},
      {title:'Ōkuninushi e a construção da terra',text:'Ōkuninushi participa de narrativas sobre a organização do território, alianças e cura. Em uma passagem conhecida, ajuda uma lebre ferida, episódio que destaca cuidado, reciprocidade e inteligência.'},
      {title:'Kami, lugares e rituais',text:'Kami podem estar associados a montanhas, rios, árvores, ancestrais e forças extraordinárias. Santuários, oferendas e ritos de purificação expressam relações entre comunidades e lugares sagrados. O conceito não corresponde exatamente à ideia ocidental de deus.'}
    ],references:[{title:'Kojiki',institution:'Japanese Text Initiative · University of Virginia',url:'https://jti.lib.virginia.edu/japanese/kojiki/'},{title:'Japanese Mythology',institution:'Encyclopaedia Britannica',url:'https://www.britannica.com/topic/Japanese-mythology'}]
  },
}

const topicDescriptions = {
  'A origem da Filosofia': 'Como surgiram algumas das primeiras tradições filosóficas e quais perguntas abriram esse caminho.',
  'Filosofias pelo mundo': 'Um panorama das tradições de pensamento de diferentes regiões, povos e continentes.',
  'Filosofia africana': 'Tradições africanas e da diáspora: oralidade, comunidade, ética, história e emancipação.',
  'Filosofias da Ásia': 'Explore escolas indianas, chinesas, japonesas e as muitas rotas do pensamento budista.',
  'Filosofias das Américas': 'Pensamentos indígenas, civilizações pré-coloniais e debates filosóficos latino-americanos.',
  'Filosofias da Europa': 'Da filosofia grega e romana às transformações medievais, modernas e contemporâneas.',
  'Filosofias do Oriente Médio': 'Mesopotâmia, Pérsia e os encontros entre tradições filosóficas em árabe, hebraico e siríaco.',
  'Pensadores': 'Uma cronologia de 20 filósofos da tradição grega antiga, com datas, lugares, contextos e ideias.',
  'Filósofos': 'Uma galeria ampliada de pensadores de diferentes épocas, regiões e tradições, com contexto, ideias, obras e legado.',
  'Filosofia antiga': 'Tradições antigas do Mediterrâneo, da África, da Índia e da China: natureza, ética, política e conhecimento.',
  'Filosofia medieval': 'Redes intelectuais cristãs, judaicas, islâmicas e bizantinas, entre razão, fé, lógica e política.',
  'Filosofia moderna': 'As transformações do conhecimento, da ciência, da política e das ideias de liberdade entre os séculos XV e XVIII.',
  'Filosofia contemporânea': 'Existência, linguagem, sociedade, poder, ciência e tecnologia nos séculos XIX, XX e XXI.',
  'Grandes questões humanas': 'O que existe, o que podemos saber, como devemos viver e o que dá sentido à experiência.',
  'Correntes filosóficas': 'Mapeie escolas e movimentos, suas ideias centrais, diferenças, diálogos e conflitos.',
  'Astrologia': 'Explore o zodíaco, os planetas, as casas, os aspectos e a história das tradições que interpretaram o céu.',
  'Zodíaco e os 12 signos': 'Os doze setores do zodíaco tropical, seus elementos, modalidades, regências e histórias simbólicas.',
  'Planetas e seus significados': 'Conheça os luminares e planetas, suas funções simbólicas e transformações históricas.',
  'Casas astrológicas': 'Os doze campos da carta natal e as diferentes formas de dividi-los.',
  'Aspectos planetários': 'Relações angulares entre planetas: conjunção, sextil, quadratura, trígono e oposição.',
  'Como interpretar um mapa astral': 'Entenda os componentes de uma carta natal e como as escolas astrológicas os combinam.',
  'História da astrologia': 'Da observação mesopotâmica aos sistemas helenísticos, medievais e modernos.',
  'Astrologias pelo mundo': 'Tradições mesopotâmicas, egípcias, persas, árabes, indianas, chinesas e ocidentais.',
  'Constelações': 'Mapas culturais do céu e as constelações reconhecidas pela astronomia moderna.',
  'Lua e ciclos': 'Fases lunares, calendários, ciclos observacionais e seus significados em diferentes culturas.'
}

const normalizeSearchText = (value = '') =>
  String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

const relatedTopicSuggestions = {
  'A origem da Filosofia': [
    {
      'title': 'Pensadores',
      'category': 'Filosofia',
      'description': 'Conheça os filósofos em uma cronologia própria, fora do artigo de origem.'
    },
    {
      'title': 'Filosofias pelo mundo',
      'category': 'Filosofia',
      'description': 'Explore tradições filosóficas de diferentes regiões e continentes.'
    },
    {
      'title': 'Filosofia antiga',
      'category': 'Filosofia',
      'description': 'Aprofunde-se nas escolas e nos debates do mundo antigo.'
    }
  ],
  'Filosofias pelo mundo': [
    {
      'title': 'Filosofia africana',
      'category': 'Filosofia',
      'description': 'Tradições do continente africano e de suas diásporas.'
    },
    {
      'title': 'Filosofias da Ásia',
      'category': 'Filosofia',
      'description': 'Índia, China, Japão e a circulação do pensamento budista.'
    },
    {
      'title': 'Filosofias das Américas',
      'category': 'Filosofia',
      'description': 'Pensamentos indígenas e filosofias latino-americanas.'
    },
    {
      'title': 'Filosofias da Europa',
      'category': 'Filosofia',
      'description': 'Da Antiguidade às correntes contemporâneas.'
    },
    {
      'title': 'Filosofias do Oriente Médio',
      'category': 'Filosofia',
      'description': 'Tradições mesopotâmicas, persas, judaicas, cristãs e islâmicas.'
    }
  ],
  'Pensadores': [
    {
      'title': 'A origem da Filosofia',
      'category': 'Filosofia',
      'description': 'Volte ao contexto histórico em que essas perguntas ganharam forma.'
    },
    {
      'title': 'Filosofia antiga',
      'category': 'Filosofia',
      'description': 'Conheça escolas, disputas e transformações do pensamento antigo.'
    }
  ],
  'Filosofia africana': [
    {
      'title': 'Filosofias pelo mundo',
      'category': 'Filosofia',
      'description': 'Veja como esta tradição se conecta a outras regiões.'
    }
  ],
  'Filosofias da Ásia': [
    {
      'title': 'Filosofias pelo mundo',
      'category': 'Filosofia',
      'description': 'Veja como esta tradição se conecta a outras regiões.'
    }
  ],
  'Filosofias das Américas': [
    {
      'title': 'Filosofias pelo mundo',
      'category': 'Filosofia',
      'description': 'Veja como esta tradição se conecta a outras regiões.'
    }
  ],
  'Filosofias da Europa': [
    {
      'title': 'Filosofias pelo mundo',
      'category': 'Filosofia',
      'description': 'Veja como esta tradição se conecta a outras regiões.'
    }
  ],
  'Filosofias do Oriente Médio': [
    {
      'title': 'Filosofias pelo mundo',
      'category': 'Filosofia',
      'description': 'Veja como esta tradição se conecta a outras regiões.'
    }
  ],
  'Filosofia africana': [
    { name: 'Ptahhotep', role: 'Sabedoria e vida pública', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ptahhotep.jpg?width=600' },
    { name: 'Anton Wilhelm Amo', role: 'Razão e experiência', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Anton_Wilhelm_Amo.jpg?width=600' },
    { name: 'Kwame Nkrumah', role: 'Consciência e emancipação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kwame_Nkrumah.jpg?width=600' },
    { name: 'Frantz Fanon', role: 'Colonialismo e libertação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Frantz_Fanon.jpg?width=600' },
    { name: 'Achille Mbembe', role: 'Poder e pós-colonialidade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Achille_Mbembe.jpg?width=600' }
  ],
  'Filosofias da Ásia': [
    { name: 'Confúcio', role: 'Ética e relações humanas', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Confucius_Tang_Dynasty.jpg?width=600' },
    { name: 'Laozi', role: 'Dao e espontaneidade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Laozi.jpg?width=600' },
    { name: 'Buda', role: 'Sofrimento e libertação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gautama_Buddha_statue.jpg?width=600' },
    { name: 'Nāgārjuna', role: 'Vacuidade e caminho do meio', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nagarjuna.jpg?width=600' },
    { name: 'Dōgen', role: 'Prática e existência', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dogen.jpg?width=600' }
  ],
  'Filosofias das Américas': [
    { name: 'Nezahualcóyotl', role: 'Poesia, verdade e mortalidade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nezahualcoyotl.jpg?width=600' },
    { name: 'Sor Juana Inés', role: 'Conhecimento e educação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sor_Juana_Ines_de_la_Cruz.jpg?width=600' },
    { name: 'José Martí', role: 'Identidade e emancipação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jose_Marti.jpg?width=600' },
    { name: 'Paulo Freire', role: 'Educação e liberdade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Deputado_Paulo_Freire.jpg?width=600' },
    { name: 'Enrique Dussel', role: 'Filosofia da libertação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Enrique_Dussel.jpg?width=600' }
  ],
  'Filosofias da Europa': [
    { name: 'Platão', role: 'Formas e justiça', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Plato_Silanion_Musei_Capitolini_MC1377.jpg?width=600' },
    { name: 'Tomás de Aquino', role: 'Fé e razão', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/St-thomas-aquinas.jpg?width=600' },
    { name: 'René Descartes', role: 'Dúvida e método', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg?width=600' },
    { name: 'Friedrich Nietzsche', role: 'Crítica da moral', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nietzsche187a.jpg?width=600' },
    { name: 'Hannah Arendt', role: 'Ação e política', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hannah_Arendt_1975.jpg?width=600' }
  ],
  'Filosofias do Oriente Médio': [
    { name: 'Al-Kindī', role: 'Filosofia e tradução', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al-Kindi.jpg?width=600' },
    { name: 'Al-Fārābī', role: 'Lógica e cidade virtuosa', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al-Farabi.jpg?width=600' },
    { name: 'Avicena', role: 'Ser e existência', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Avicenna.jpg?width=600' },
    { name: 'Maimônides', role: 'Razão e interpretação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Maimonides.jpg?width=600' },
    { name: 'Averróis', role: 'Razão e comentário', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Averroes.jpg?width=600' }
  ],
  'Filosofia antiga': [
    { 'title': 'Pensadores', 'category': 'Filosofia', 'description': 'Conheça alguns nomes e contextos da tradição grega antiga.' },
    { 'title': 'Correntes filosóficas', 'category': 'Filosofia', 'description': 'Explore escolas como estoicismo, epicurismo e ceticismo.' },
    { 'title': 'Filosofias pelo mundo', 'category': 'Filosofia', 'description': 'Compare tradições antigas de diferentes regiões.' }
  ],
  'Filosofia medieval': [
    { 'title': 'Filosofias pelo mundo', 'category': 'Filosofia', 'description': 'Veja as tradições regionais que se cruzaram durante a Idade Média.' },
    { 'title': 'Filosofia moderna', 'category': 'Filosofia', 'description': 'Acompanhe transformações posteriores nos debates sobre razão e conhecimento.' }
  ],
  'Filosofia moderna': [
    { 'title': 'Filosofia contemporânea', 'category': 'Filosofia', 'description': 'Acompanhe as críticas e os desdobramentos da modernidade.' },
    { 'title': 'Grandes questões humanas', 'category': 'Filosofia', 'description': 'Retorne aos problemas de conhecimento, liberdade e justiça.' },
    { 'title': 'Correntes filosóficas', 'category': 'Filosofia', 'description': 'Compare racionalismo, empirismo, idealismo e outras correntes.' }
  ],
  'Filosofia contemporânea': [
    { 'title': 'Grandes questões humanas', 'category': 'Filosofia', 'description': 'Explore os problemas que continuam em disputa.' },
    { 'title': 'Correntes filosóficas', 'category': 'Filosofia', 'description': 'Conheça movimentos e tradições dos séculos XIX ao XXI.' }
  ],
  'Grandes questões humanas': [
    { 'title': 'Correntes filosóficas', 'category': 'Filosofia', 'description': 'Veja como diferentes escolas respondem às mesmas perguntas.' },
    { 'title': 'Filosofia contemporânea', 'category': 'Filosofia', 'description': 'Conheça debates atuais sobre consciência, justiça e tecnologia.' }
  ],
  'Correntes filosóficas': [
    { 'title': 'Filosofia antiga', 'category': 'Filosofia', 'description': 'Volte às escolas que marcaram a Antiguidade.' },
    { 'title': 'Filosofia moderna', 'category': 'Filosofia', 'description': 'Explore os debates modernos sobre razão, experiência e política.' },
    { 'title': 'Filosofia contemporânea', 'category': 'Filosofia', 'description': 'Acompanhe os movimentos filosóficos mais recentes.' }
  ]
}


const topicAtmospheres = {
  'Filósofos': 'https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%20School%20of%20Athens.jpg?width=1800',
  'A origem da Filosofia': 'https://commons.wikimedia.org/wiki/Special:FilePath/The_theater_of_Miletus.jpg?width=1800',
  'Pensadores': 'https://commons.wikimedia.org/wiki/Special:FilePath/Parthenon_from_west.jpg?width=1800',
  'Filosofias pelo mundo': 'https://commons.wikimedia.org/wiki/Special:FilePath/World_map_blank_without_borders.svg',
  'Filosofia africana': 'https://commons.wikimedia.org/wiki/Special:FilePath/Great_Mosque_of_Djenn%C3%A9_1.jpg?width=1800',
  'Filosofias da Ásia': 'https://commons.wikimedia.org/wiki/Special:FilePath/Borobudur-Nothwest-view.jpg?width=1800',
  'Filosofias das Américas': 'https://commons.wikimedia.org/wiki/Special:FilePath/Machu_Picchu%2C_Peru.jpg?width=1800',
  'Filosofias da Europa': 'https://commons.wikimedia.org/wiki/Special:FilePath/Library_of_the_University_of_Coimbra.jpg?width=1800',
  'Filosofias do Oriente Médio': 'https://commons.wikimedia.org/wiki/Special:FilePath/Isfahan-Naqsh-e_Jahan_Square.jpg?width=1800',
  'Filosofia antiga': 'https://commons.wikimedia.org/wiki/Special:FilePath/Ancient_Agora_of_Athens.jpg?width=1800',
  'Filosofia medieval': 'https://commons.wikimedia.org/wiki/Special:FilePath/Hagia_Sophia_Inside.jpg?width=1800',
  'Filosofia moderna': 'https://commons.wikimedia.org/wiki/Special:FilePath/John_Locke.jpg?width=1800',
  'Filosofia contemporânea': 'https://commons.wikimedia.org/wiki/Special:FilePath/Simone_de_Beauvoir_.jpg?width=1800',
  'Grandes questões humanas': 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Thinker_%28Le_Penseur%29_MET_4522.jpg?width=1800',
  'Correntes filosóficas': 'https://commons.wikimedia.org/wiki/Special:FilePath/Philosophen.jpg?width=1800'
}

const philosophyFigures = {
  'A origem da Filosofia': [
    { name: 'Tales de Mileto', role: 'A pergunta pela arché', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Thales_in_Thomas_Stanley_History_of_Philosophy.jpg?width=600' },
    { name: 'Anaximandro', role: 'O ápeiron e a origem', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Anaximander.jpg?width=600' },
    { name: 'Heráclito', role: 'Mudança e conflito', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Heraclitus_in_Thomas_Stanley_History_of_Philosophy.jpg?width=600' },
    { name: 'Parmênides', role: 'Ser e pensamento', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parmenides.jpg?width=600' }
  ],
  'Filosofia antiga': [
    { name: 'Sócrates', role: 'Ética e diálogo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Socrate_du_Louvre.jpg?width=600' },
    { name: 'Platão', role: 'Conhecimento e justiça', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Plato_Silanion_Musei_Capitolini_MC1377.jpg?width=600' },
    { name: 'Aristóteles', role: 'Lógica e natureza', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Aristotle_Altemps_Inv8575.jpg?width=600' },
    { name: 'Hipátia', role: 'Filosofia e matemática', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hypatia_portrait.png?width=600' },
    { name: 'Epicuro', role: 'Prazer e tranquilidade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Epicurus_bust.jpg?width=600' },
    { name: 'Zenão de Cítio', role: 'Origem do estoicismo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zeno_of_Citium.jpg?width=600' },
    { name: 'Confúcio', role: 'Ética, ritos e vida pública', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Confucius_Tang_Dynasty.jpg?width=600' },
    { name: 'Mêncio', role: 'Natureza humana e virtude', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mencius.jpg?width=600' },
    { name: 'Nāgārjuna', role: 'Vacuidade e caminho do meio', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nagarjuna.jpg?width=600' }
  ],
  'Filosofia medieval': [
    { name: 'Agostinho de Hipona', role: 'Memória, tempo e fé', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Saint_Augustine_by_Philippe_de_Champaigne.jpg?width=600' },
    { name: 'Avicena', role: 'Metafísica e medicina', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Avicenna.jpg?width=600' },
    { name: 'Maimônides', role: 'Razão e tradição judaica', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Maimonides.jpg?width=600' },
    { name: 'Averróis', role: 'Aristóteles e interpretação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Averroes.jpg?width=600' },
    { name: 'Tomás de Aquino', role: 'Fé, razão e ser', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/St-thomas-aquinas.jpg?width=600' },
    { name: 'Al-Fārābī', role: 'Lógica e cidade virtuosa', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al-Farabi.jpg?width=600' },
    { name: 'Ibn ʿArabī', role: 'Existência e experiência espiritual', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ibn_Arabi.jpg?width=600' },
    { name: 'Saadia Gaon', role: 'Razão, revelação e tradição', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Saadia_Gaon.jpg?width=600' }
  ],
  'Filosofia moderna': [
    { name: 'René Descartes', role: 'Dúvida e sujeito', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg?width=600' },
    { name: 'Baruch Spinoza', role: 'Deus, natureza e liberdade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Spinoza.jpg?width=600' },
    { name: 'John Locke', role: 'Experiência e governo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/John_Locke.jpg?width=600' },
    { name: 'David Hume', role: 'Causalidade e experiência', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/David_Hume.jpg?width=600' },
    { name: 'Immanuel Kant', role: 'Limites da razão', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kant_gemaelde_3.jpg?width=600' },
    { name: 'Mary Wollstonecraft', role: 'Educação e igualdade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mary_Wollstonecraft_by_John_Opie.jpg?width=600' },
    { name: 'Olympe de Gouges', role: 'Cidadania e direitos das mulheres', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Olympe_de_Gouges.jpg?width=600' }
  ],
  'Filosofia contemporânea': [
    { name: 'Karl Marx', role: 'Capital, trabalho e história', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Karl_Marx_001.jpg?width=600' },
    { name: 'Friedrich Nietzsche', role: 'Moral e niilismo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nietzsche187a.jpg?width=600' },
    { name: 'Hannah Arendt', role: 'Política e responsabilidade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hannah_Arendt_1975.jpg?width=600' },
    { name: 'Simone de Beauvoir', role: 'Liberdade e condição feminina', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Simone_de_Beauvoir2.jpg?width=600' },
    { name: 'Frantz Fanon', role: 'Colonialismo e emancipação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Frantz_Fanon.jpg?width=600' },
    { name: 'Kwasi Wiredu', role: 'Descolonização conceitual', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kwasi_Wiredu.jpg?width=600' },
    { name: 'Achille Mbembe', role: 'Poder, raça e pós-colônia', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Achille_Mbembe.jpg?width=600' },
    { name: 'Enrique Dussel', role: 'Filosofia da libertação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Enrique_Dussel.jpg?width=600' },
    { name: 'Paulo Freire', role: 'Educação crítica e autonomia', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Deputado_Paulo_Freire.jpg?width=600' }
  ],
  'Grandes questões humanas': [
    { name: 'Sócrates', role: 'Como devemos viver?', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Socrate_du_Louvre.jpg?width=600' },
    { name: 'Confúcio', role: 'Como viver em comunidade?', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Confucius_Tang_Dynasty.jpg?width=600' },
    { name: 'Buda', role: 'Por que sofremos?', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gautama_Buddha_statue.jpg?width=600' },
    { name: 'Mary Wollstonecraft', role: 'Quem tem direito à liberdade?', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mary_Wollstonecraft_by_John_Opie.jpg?width=600' },
    { name: 'Simone de Beauvoir', role: 'O que significa existir?', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Simone_de_Beauvoir2.jpg?width=600' },
    { name: 'Mêncio', role: 'A natureza humana pode ser cultivada?', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mencius.jpg?width=600' },
    { name: 'Ailton Krenak', role: 'Humanidade e relação com a Terra', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ailton_Krenak.jpg?width=600' }
  ],
  'Correntes filosóficas': [
    { name: 'Zenão de Cítio', role: 'Estoicismo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zeno_of_Citium.jpg?width=600' },
    { name: 'Epicuro', role: 'Epicurismo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Epicurus_bust.jpg?width=600' },
    { name: 'René Descartes', role: 'Racionalismo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg?width=600' },
    { name: 'Karl Marx', role: 'Materialismo histórico', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Karl_Marx_001.jpg?width=600' },
    { name: 'William James', role: 'Pragmatismo', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/William_James_b1842c.jpg?width=600' },
    { name: 'Edmund Husserl', role: 'Fenomenologia', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Edmund_Husserl_1900.jpg?width=600' },
    { name: 'Confúcio', role: 'Ética confuciana', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Confucius_Tang_Dynasty.jpg?width=600' },
    { name: 'Nāgārjuna', role: 'Madhyamaka', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nagarjuna.jpg?width=600' },
    { name: 'Kwasi Wiredu', role: 'Filosofia africana contemporânea', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kwasi_Wiredu.jpg?width=600' }
  ],
  'Filosofia africana': [
    { name: 'Ptahhotep', role: 'Sabedoria e vida pública', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ptahhotep.jpg?width=600' },
    { name: 'Anton Wilhelm Amo', role: 'Razão, corpo e experiência', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Anton_Wilhelm_Amo.jpg?width=600' },
    { name: 'Kwame Nkrumah', role: 'Consciência e emancipação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kwame_Nkrumah.jpg?width=600' },
    { name: 'Frantz Fanon', role: 'Colonialismo e libertação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Frantz_Fanon.jpg?width=600' },
    { name: 'Achille Mbembe', role: 'Poder e pós-colonialidade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Achille_Mbembe.jpg?width=600' },
    { name: 'Kwasi Wiredu', role: 'Descolonização conceitual', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kwasi_Wiredu.jpg?width=600' },
    { name: 'Sophie Oluwole', role: 'Filosofia iorubá e tradição oral', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sophie_Oluwole.jpg?width=600' }
  ],
  'Filosofias da Ásia': [
    { name: 'Confúcio', role: 'Ética e relações humanas', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Confucius_Tang_Dynasty.jpg?width=600' },
    { name: 'Laozi', role: 'Dao e espontaneidade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Laozi.jpg?width=600' },
    { name: 'Buda', role: 'Sofrimento e libertação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gautama_Buddha_statue.jpg?width=600' },
    { name: 'Mêncio', role: 'Natureza humana e virtude', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mencius.jpg?width=600' },
    { name: 'Mozi', role: 'Cuidado imparcial e crítica da guerra', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mozi.jpg?width=600' },
    { name: 'Nāgārjuna', role: 'Vacuidade e caminho do meio', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nagarjuna.jpg?width=600' },
    { name: 'Śaṅkara', role: 'Advaita Vedānta', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Adi_Shankara.jpg?width=600' },
    { name: 'Dōgen', role: 'Prática e existência', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dogen.jpg?width=600' }
  ],
  'Filosofias das Américas': [
    { name: 'Nezahualcóyotl', role: 'Poesia, verdade e mortalidade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nezahualcoyotl.jpg?width=600' },
    { name: 'Sor Juana Inés de la Cruz', role: 'Conhecimento e educação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sor_Juana_Ines_de_la_Cruz.jpg?width=600' },
    { name: 'José Martí', role: 'Identidade e emancipação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jose_Marti.jpg?width=600' },
    { name: 'Paulo Freire', role: 'Educação e liberdade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Deputado_Paulo_Freire.jpg?width=600' },
    { name: 'Enrique Dussel', role: 'Filosofia da libertação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Enrique_Dussel.jpg?width=600' },
    { name: 'Ailton Krenak', role: 'Pensamento indígena e ecologia', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ailton_Krenak.jpg?width=600' },
    { name: 'Vine Deloria Jr.', role: 'Soberania e pensamento indígena', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vine_Deloria_Jr.jpg?width=600' }
  ],
  'Filosofias da Europa': [
    { name: 'Platão', role: 'Formas e justiça', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Plato_Silanion_Musei_Capitolini_MC1377.jpg?width=600' },
    { name: 'Tomás de Aquino', role: 'Fé e razão', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/St-thomas-aquinas.jpg?width=600' },
    { name: 'René Descartes', role: 'Dúvida e método', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg?width=600' },
    { name: 'Friedrich Nietzsche', role: 'Crítica da moral', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nietzsche187a.jpg?width=600' },
    { name: 'Karl Marx', role: 'Crítica da economia política', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Karl_Marx_001.jpg?width=600' },
    { name: 'Hannah Arendt', role: 'Ação e política', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hannah_Arendt_1975.jpg?width=600' },
    { name: 'Simone de Beauvoir', role: 'Liberdade e gênero', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Simone_de_Beauvoir2.jpg?width=600' }
  ],
  'Filosofias do Oriente Médio': [
    { name: 'Al-Kindī', role: 'Filosofia e tradução', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al-Kindi.jpg?width=600' },
    { name: 'Al-Fārābī', role: 'Lógica e cidade virtuosa', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al-Farabi.jpg?width=600' },
    { name: 'Avicena', role: 'Ser e existência', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Avicenna.jpg?width=600' },
    { name: 'Maimônides', role: 'Razão e interpretação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Maimonides.jpg?width=600' },
    { name: 'Averróis', role: 'Razão e comentário', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Averroes.jpg?width=600' },
    { name: 'Al-Ghazālī', role: 'Conhecimento, dúvida e espiritualidade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al-Ghazali.jpg?width=600' },
    { name: 'Ibn ʿArabī', role: 'Existência e interpretação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ibn_Arabi.jpg?width=600' }
  ]
}


philosophyFigures['Pensadores pelo mundo'] = [
  { name: 'Zera Yacob', role: 'Razão, fé e investigação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zera_Yacob.jpg?width=700' },
  { name: 'Ibn Khaldun', role: 'História, sociedade e poder', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ibn_Khaldun.jpg?width=700' },
  { name: 'Wang Yangming', role: 'Conhecimento e ação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wang_Yangming.jpg?width=700' },
  { name: 'Rabindranath Tagore', role: 'Humanismo, educação e liberdade', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rabindranath_Tagore.jpg?width=700' },
  { name: 'Savitribai Phule', role: 'Educação e emancipação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Savitribai_Phule.jpg?width=700' },
  { name: 'José Carlos Mariátegui', role: 'Marxismo e realidade latino-americana', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jose_Carlos_Mariategui.jpg?width=700' },
  { name: 'Lélia Gonzalez', role: 'Raça, gênero e sociedade brasileira', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lelia_Gonzalez.jpg?width=700' },
  { name: 'Davi Kopenawa', role: 'Cosmologia yanomami e floresta', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Davi_Kopenawa.jpg?width=700' },
  { name: 'W. E. B. Du Bois', role: 'Raça, democracia e dupla consciência', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/W.E.B._Du_Bois_1918.jpg?width=700' },
  { name: 'Judith Butler', role: 'Gênero, linguagem e poder', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Judith_Butler_2018.jpg?width=700' },
  { name: 'Angela Davis', role: 'Prisão, raça e emancipação', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Angela_Davis_in_a_half-length_portrait_by_Bernard_Gotfryd.jpg?width=700' },
  { name: 'bell hooks', role: 'Feminismo, educação e crítica cultural', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bell_hooks_1992.jpg?width=700' },
  { name: 'Al-Kindī', role: 'Filosofia e tradução', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al-Kindi.jpg?width=700' },
  { name: 'Sophie Oluwole', role: 'Filosofia iorubá e tradição oral', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sophie_Oluwole.jpg?width=700' }
]

const philosopherProfiles = {
  'Karl Marx': { context: 'Karl Marx (1818–1883) foi filósofo, economista, historiador e crítico social alemão. Viveu entre a industrialização acelerada, a expansão do capitalismo e conflitos políticos europeus. Trabalhou em diálogo intelectual e político com Friedrich Engels; sua obra atravessa filosofia, economia e história.', ideas: 'Investigou como as formas de produzir e distribuir riqueza organizam as relações sociais. Desenvolveu a crítica da economia política, a análise da luta de classes e o materialismo histórico. Nos escritos de juventude, examinou a alienação do trabalho; em O capital, analisou mercadoria, valor, exploração e mais-valia. Sua abordagem não deve ser reduzida à ideia simplista de que “a economia explica tudo”: Marx estudou relações históricas concretas e suas contradições.', works: 'Manuscritos econômico-filosóficos (1844), A ideologia alemã (com Engels), Manifesto do Partido Comunista (1848) e O capital (volume I, 1867).', legacy: 'Influenciou movimentos operários, partidos socialistas, estudos históricos, sociologia, teoria crítica e debates contemporâneos sobre desigualdade e poder. As interpretações de sua obra são diversas e frequentemente conflitantes.', source: 'https://plato.stanford.edu/entries/marx/' },
  'Confúcio': { context: 'Kongzi, conhecido no Ocidente como Confúcio (tradicionalmente 551–479 a.C.), viveu durante o período das Primaveras e Outonos, marcado por fragmentação política na China. Seus ensinamentos foram transmitidos e organizados por discípulos, sobretudo nos Analectos.', ideas: 'Defendeu o cultivo moral, a humanidade (ren), a retidão, a aprendizagem e a importância dos ritos como práticas que educam afetos e relações. A política deveria se apoiar no exemplo virtuoso e não apenas na coerção.', works: 'Analectos, coleção de diálogos e ensinamentos transmitidos por sua tradição.', legacy: 'Sua recepção moldou debates sobre educação, família, governo e ética em diferentes períodos da história chinesa. Não existe uma única interpretação imutável de Confúcio.', source: 'https://plato.stanford.edu/entries/confucius/' },
  'Mêncio': { context: 'Mèngzǐ, ou Mêncio (século IV a.C.), foi um pensador confuciano que percorreu cortes e reinos chineses em uma época de guerras e disputas entre governantes.', ideas: 'Defendeu que a natureza humana possui inclinações iniciais para o bem, que precisam ser cultivadas. Usou a imagem de brotos morais, como compaixão e senso de justiça, para explicar como a educação e as condições sociais podem favorecer ou sufocar a virtude.', works: 'Mêncio, coleção de diálogos e debates preservada por seus seguidores.', legacy: 'Tornou-se uma das figuras centrais da tradição confuciana e influenciou discussões sobre educação, natureza humana e legitimidade política.', source: 'https://plato.stanford.edu/entries/mencius/' },
  'Frantz Fanon': { context: 'Frantz Fanon (1925–1961), psiquiatra e pensador martinicano, atuou na Argélia durante a luta anticolonial. Sua experiência clínica e política atravessa sua reflexão sobre racismo, violência e subjetividade.', ideas: 'Analisou como o colonialismo estrutura instituições, linguagem, corpo e identidade. Investigou os efeitos psíquicos da racialização e discutiu a descolonização como transformação política e também humana.', works: 'Pele negra, máscaras brancas (1952) e Os condenados da terra (1961).', legacy: 'Sua obra influenciou estudos pós-coloniais, teoria crítica, movimentos antirracistas e debates sobre libertação.' },
  'Kwasi Wiredu': { context: 'Kwasi Wiredu (1931–2022) foi filósofo ganês, ligado à reflexão sobre conceitos, linguagem e tradições intelectuais africanas.', ideas: 'Defendeu a descolonização conceitual: examinar criticamente categorias herdadas da filosofia europeia e investigar como línguas e conceitos africanos podem iluminar problemas filosóficos. Não propôs rejeitar toda filosofia ocidental, mas evitar sua adoção automática.', works: 'Philosophy and an African Culture (1980) e Cultural Universals and Particulars (1996).', legacy: 'É uma referência central na filosofia africana contemporânea e nos debates sobre tradução, universalidade e pluralidade filosófica.' },
  'Achille Mbembe': { context: 'Achille Mbembe (1957–) é historiador e teórico camaronês cuja obra dialoga com filosofia política, história colonial e crítica social.', ideas: 'Investiga as formas de soberania, violência e gestão da vida e da morte. Seu conceito de necropolítica analisa como poderes políticos expõem determinados grupos à morte e à precariedade.', works: 'On the Postcolony (2000) e Necropolitics (2019, edição em inglês).', legacy: 'Sua obra tornou-se influente em debates sobre colonialidade, racismo, fronteiras, Estado e violência contemporânea.' },
  'Paulo Freire': { context: 'Paulo Freire (1921–1997) foi educador e pensador brasileiro, cuja experiência com alfabetização de adultos e exílio durante a ditadura militar marcou sua obra.', ideas: 'Criticou a educação “bancária”, na qual estudantes apenas recebem informações, e propôs uma educação dialógica, ligada à leitura crítica do mundo e à práxis: reflexão e ação transformadora.', works: 'Educação como prática da liberdade (1967) e Pedagogia do oprimido (1968/1970).', legacy: 'Influenciou pedagogias críticas, movimentos de educação popular e debates sobre autonomia, participação e emancipação.' },
  'Enrique Dussel': { context: 'Enrique Dussel (1934–2023) foi filósofo argentino-mexicano e uma das principais referências da filosofia da libertação latino-americana.', ideas: 'Questionou narrativas eurocêntricas da modernidade e colocou no centro da reflexão as experiências históricas de povos colonizados, pobres e excluídos. Sua ética parte da responsabilidade diante da vida concreta do outro.', works: 'Filosofia da libertação (1977) e Ética da libertação na idade da globalização e da exclusão (1998).', legacy: 'Sua obra ampliou o debate sobre colonialidade, modernidade, dependência e produção filosófica a partir da América Latina.' },
  'Ailton Krenak': { context: 'Ailton Krenak (1953–) é escritor, pensador e liderança indígena do povo Krenak, no Brasil. Sua atuação combina reflexão pública, defesa territorial e crítica à separação moderna entre humanidade e natureza.', ideas: 'Questiona a ideia de que a humanidade está separada da Terra e critica modelos de progresso que tratam rios, florestas e outros seres como recursos. Propõe escutar outras formas de existência e parentesco com o mundo vivo.', works: 'Ideias para adiar o fim do mundo (2019) e A vida não é útil (2020).', legacy: 'Tornou-se uma voz importante nos debates brasileiros sobre pensamento indígena, ecologia, colonialismo e modos de vida.' },
  'Laozi': { context: 'Laozi é a figura tradicionalmente associada ao Dao De Jing. Sua historicidade e a datação do texto são debatidas; a obra tomou forma em um contexto de transformações intelectuais na China antiga.', ideas: 'O Dao (Caminho) não é uma coisa que se possa dominar por definições rígidas. O wu wei, frequentemente traduzido como agir sem forçar, sugere uma ação ajustada aos processos do mundo, em vez de controle excessivo.', works: 'Dao De Jing (Tao Te Ching), texto transmitido em diferentes versões.', legacy: 'A tradição daoista influenciou filosofia, religião, medicina, artes e concepções de governo na China e em outras sociedades do Leste Asiático.' },
  'Nāgārjuna': { context: 'Nāgārjuna (provavelmente entre os séculos II e III d.C.) foi um filósofo budista indiano, associado à escola Madhyamaka.', ideas: 'Desenvolveu a análise da vacuidade (śūnyatā): fenômenos não possuem existência independente e fixa, pois surgem em dependência de condições e relações. A crítica também alcança conceitos que parecem sólidos quando isolados.', works: 'Mūlamadhyamakakārikā (Versos fundamentais do caminho do meio).', legacy: 'Sua filosofia tornou-se decisiva para diversas tradições budistas e para debates sobre linguagem, causalidade e existência.' },
  'Avicena': { context: 'Ibn Sīnā, conhecido como Avicena (c. 980–1037), foi filósofo e médico persa que escreveu em um mundo intelectual de língua árabe, marcado por traduções e debates entre filosofia, medicina e teologia.', ideas: 'Distinguiu essência e existência e desenvolveu argumentos sobre o ser necessário e os seres contingentes. Sua filosofia dialoga criticamente com Aristóteles e com tradições neoplatônicas.', works: 'O Livro da cura (Kitāb al-Shifāʾ) e O Cânone da Medicina.', legacy: 'Influenciou profundamente a filosofia no mundo islâmico e debates escolásticos na Europa medieval.' },
  'Averróis': { context: 'Ibn Rushd, Averróis (1126–1198), foi jurista, médico e filósofo de al-Andalus, conhecido por seus comentários sobre Aristóteles.', ideas: 'Defendeu a investigação racional e examinou a relação entre demonstração filosófica e interpretação religiosa. Seus comentários ajudaram a reintroduzir debates aristotélicos em diferentes contextos.', works: 'A incoerência da incoerência e comentários sobre obras de Aristóteles.', legacy: 'Influenciou a filosofia judaica e cristã medieval e debates sobre razão, religião e autoridade.' },
  'Sor Juana Inés de la Cruz': { context: 'Sor Juana Inés de la Cruz (1648–1695) foi escritora e pensadora da Nova Espanha. Viveu em uma sociedade colonial na qual o acesso das mulheres à educação formal era fortemente limitado.', ideas: 'Defendeu o direito das mulheres ao estudo e à investigação intelectual. Em sua obra, poesia, teologia, ciência e crítica das hierarquias culturais se entrelaçam.', works: 'Respuesta a Sor Filotea de la Cruz (1691) e Primero sueño.', legacy: 'É uma referência da história intelectual das Américas e da reflexão sobre gênero, educação e autoridade.' },
  'Nezahualcóyotl': { context: 'Nezahualcóyotl (1402–1472) foi governante de Texcoco, poeta e figura intelectual do mundo nahua, no atual México. Parte de sua produção chegou até nós por meio de compilações posteriores.', ideas: 'Poemas atribuídos a ele interrogam a brevidade da vida, a instabilidade das coisas, a verdade e a relação entre seres humanos e o sagrado. É importante reconhecer os limites e debates sobre autoria e transmissão desses textos.', works: 'Conjunto de cantos e poemas nahuas posteriormente associados à sua figura.', legacy: 'Sua memória ocupa lugar central na tradição literária nahua e nas discussões sobre pensamento pré-colonial das Américas.' },
  'Mozi': { context: 'Mozi (c. 470–391 a.C.) foi pensador chinês e fundador da tradição moísta, em diálogo e disputa com escolas como a confuciana.', ideas: 'Defendeu o cuidado imparcial (jian ai), criticou guerras de conquista e gastos rituais considerados excessivos e valorizou critérios de benefício público e mérito.', works: 'Mozi, coleção de textos atribuídos à escola moísta.', legacy: 'Sua crítica social e sua abordagem argumentativa oferecem uma alternativa importante às tradições dominantes da China antiga.' },
  'Śaṅkara': { context: 'Śaṅkara (tradicionalmente século VIII d.C.) foi filósofo indiano associado à tradição Advaita Vedānta. Os detalhes biográficos são transmitidos por fontes posteriores e envolvem elementos lendários.', ideas: 'Sua interpretação não dualista sustenta que a realidade última, Brahman, não é separada do Ātman. A ignorância produz a percepção de dualidade; o conhecimento libertador transforma essa compreensão.', works: 'Comentários aos Upaniṣads, Bhagavad Gītā e Brahma Sūtras, além de textos tradicionalmente atribuídos a ele.', legacy: 'Sua leitura do Vedānta tornou-se uma das correntes mais influentes da filosofia hindu.' },
  'Sophie Oluwole': { context: 'Sophie Bosede Oluwole (1935–2018) foi filósofa nigeriana que estudou criticamente a tradição filosófica iorubá e os modos de transmissão do conhecimento.', ideas: 'Questionou a ideia de que a filosofia africana seria apenas oralidade coletiva sem reflexão argumentativa. Comparou tradições de pensamento iorubá com a filosofia grega e valorizou a análise rigorosa de conceitos e narrativas.', works: 'Socrates and Orunmila: Two Patron Saints of Classical Philosophy (2014).', legacy: 'Contribuiu para ampliar o reconhecimento da filosofia africana e para debates sobre oralidade, autoria e cânones filosóficos.' },
  'Vine Deloria Jr.': { context: 'Vine Deloria Jr. (1933–2005), intelectual da nação Standing Rock Sioux, foi escritor e pensador indígena dos Estados Unidos.', ideas: 'Criticou o colonialismo, a apropriação de territórios e as formas de conhecimento que ignoram a experiência e a soberania dos povos indígenas. Sua obra enfatiza lugar, comunidade, memória e relação com a terra.', works: 'Custer Died for Your Sins (1969) e God Is Red (1973).', legacy: 'Influenciou estudos indígenas, debates jurídicos e reflexões sobre conhecimento, território e autodeterminação.' },
  'Ibn ʿArabī': { context: 'Ibn ʿArabī (1165–1240) foi filósofo, místico e autor andalusino cuja obra atravessou o mundo islâmico.', ideas: 'Refletiu sobre a unidade e multiplicidade da existência, imaginação, conhecimento e interpretação espiritual. Seus textos são complexos e receberam leituras diversas ao longo dos séculos.', works: 'Al-Futūḥāt al-Makkiyya e Fuṣūṣ al-ḥikam.', legacy: 'Influenciou profundamente tradições intelectuais e espirituais islâmicas, além de debates sobre metafísica e hermenêutica.' },
  'Al-Fārābī': { context: 'Al-Fārābī (c. 870–950) foi filósofo de língua árabe, importante intérprete de Platão e Aristóteles.', ideas: 'Trabalhou lógica, classificação das ciências, música e filosofia política. Em sua reflexão sobre a cidade virtuosa, relacionou conhecimento, educação e liderança política.', works: 'A cidade virtuosa e obras de lógica e classificação das ciências.', legacy: 'Sua síntese influenciou Avicena e a tradição filosófica islâmica posterior.' },
  'Mary Wollstonecraft': { context: 'Mary Wollstonecraft (1759–1797) foi filósofa e escritora britânica do Iluminismo, em um período de intensos debates sobre direitos e revoluções.', ideas: 'Argumentou que a aparente inferioridade das mulheres era produzida por educação desigual e dependência social, não por incapacidade natural. Defendeu educação racional e autonomia moral.', works: 'A Vindication of the Rights of Woman (1792).', legacy: 'É uma referência fundadora do pensamento feminista moderno.' },
  'Hannah Arendt': { context: 'Hannah Arendt (1906–1975) foi filósofa política alemã de origem judaica, refugiada do nazismo e posteriormente radicada nos Estados Unidos.', ideas: 'Investigou totalitarismo, liberdade, ação e responsabilidade. Distinguiu trabalho, obra e ação como dimensões da vida ativa e examinou como a esfera pública permite aparecer e agir entre iguais.', works: 'Origens do totalitarismo (1951), A condição humana (1958) e Eichmann em Jerusalém (1963).', legacy: 'Sua obra permanece central para pensar autoritarismo, cidadania, julgamento e vida política.' },
  'Simone de Beauvoir': { context: 'Simone de Beauvoir (1908–1986) foi filósofa e escritora francesa ligada ao existencialismo e aos debates feministas do século XX.', ideas: 'Examinou como a condição de mulher é construída historicamente por relações sociais, instituições e representações. Relacionou liberdade individual a situações concretas e desigualdades.', works: 'O segundo sexo (1949) e A ética da ambiguidade (1947).', legacy: 'Sua análise transformou debates sobre gênero, liberdade, corpo e emancipação.' },
  'Tales de Mileto': { context: 'Tales (séculos VII–VI a.C.) é associado à cidade grega de Mileto, na costa da Ásia Menor. Os relatos sobre sua vida foram escritos séculos depois e misturam memória histórica e tradição.', ideas: 'É lembrado por procurar uma explicação racional da natureza e por propor a água como princípio (arché) de todas as coisas. A importância está menos em aceitar essa resposta e mais em investigar a natureza por argumentos.', works: 'Nenhuma obra escrita de Tales sobreviveu; suas ideias são conhecidas por testemunhos posteriores.', legacy: 'Tornou-se símbolo das primeiras investigações filosóficas gregas sobre a origem e a ordem do cosmos.' },
  'Anaximandro': { context: 'Anaximandro (c. 610–546 a.C.) foi pensador de Mileto, ligado à geração seguinte à de Tales.', ideas: 'Propôs o ápeiron, o ilimitado ou indeterminado, como princípio de onde surgem os contrários. Também elaborou explicações cosmológicas e geográficas.', works: 'Restou apenas um fragmento atribuído a sua obra Sobre a natureza, preservado por autores posteriores.', legacy: 'Sua cosmologia representa uma tentativa antiga de explicar a ordem do mundo por processos naturais e princípios gerais.' },
  'Heráclito': { context: 'Heráclito (c. 540–480 a.C.) viveu em Éfeso, na Ásia Menor. Seus escritos chegaram em fragmentos, conhecidos por citações posteriores.', ideas: 'Investigou a transformação, a tensão entre opostos e o logos, uma ordem inteligível que atravessa o real. A mudança não significa simples caos: envolve relações e medidas.', works: 'Fragmentos preservados por autores antigos, tradicionalmente reunidos sob o título Sobre a natureza.', legacy: 'Influenciou debates sobre mudança, unidade, linguagem e racionalidade, embora sua obra tenha recebido interpretações muito diferentes.' },
  'Parmênides': { context: 'Parmênides (início do século V a.C.) foi pensador de Eleia, no sul da península Itálica, associado à reflexão sobre o ser.', ideas: 'Argumentou que aquilo que é não pode simplesmente surgir do nada ou deixar de ser. Seu poema contrapõe a via da verdade à opinião comum e desafia a confiança imediata nos sentidos.', works: 'Poema filosófico conhecido como Sobre a natureza, preservado em fragmentos.', legacy: 'Sua reflexão tornou-se decisiva para a metafísica e para os debates posteriores sobre ser, mudança e conhecimento.' },
  'Sócrates': { context: 'Sócrates (469–399 a.C.) viveu em Atenas e participou da vida pública da cidade. Não deixou textos; seu pensamento é reconstruído sobretudo a partir de Platão, Xenofonte e Aristófanes, que oferecem retratos distintos.', ideas: 'Praticava o diálogo e o exame crítico de crenças. Perguntava o que são justiça, coragem e virtude, expondo contradições e insistindo que uma vida sem exame merece ser questionada.', works: 'Não escreveu livros. Os diálogos de Platão e os relatos de Xenofonte são fontes fundamentais, mas não equivalem a uma transcrição neutra de suas conversas.', legacy: 'Tornou-se referência para a filosofia moral, o método dialógico e a ideia de que pensar exige revisar as próprias certezas.' },
  'Platão': { context: 'Platão (c. 427–347 a.C.) foi filósofo ateniense e discípulo de Sócrates. Fundou a Academia, uma das instituições de ensino mais influentes da Antiguidade.', ideas: 'Seus diálogos investigam conhecimento, justiça, alma, linguagem e organização política. A teoria das Formas procura explicar como conceitos e realidades inteligíveis se relacionam com o mundo sensível.', works: 'A República, Fédon, Banquete, Fedro, Timeu e Apologia de Sócrates, entre outros diálogos.', legacy: 'Sua obra marcou profundamente a filosofia antiga, medieval e moderna, e ajudou a definir problemas centrais da metafísica e da política.' },
  'Aristóteles': { context: 'Aristóteles (384–322 a.C.) nasceu em Estagira, estudou na Academia de Platão e mais tarde fundou o Liceu em Atenas.', ideas: 'Desenvolveu investigações sobre lógica, biologia, física, metafísica, ética, política, poesia e retórica. Na ética, a virtude envolve hábitos e escolhas orientadas pela razão; na metafísica, investiga substância, causas e mudança.', works: 'Ética a Nicômaco, Política, Metafísica, Poética, Da alma e tratados lógicos reunidos posteriormente no Organon.', legacy: 'Seu pensamento influenciou a ciência e a filosofia por séculos, sendo continuamente comentado, criticado e reinterpretado.' },
  'Hipátia': { context: 'Hipátia (c. 355–415 d.C.) foi matemática, astrônoma e professora em Alexandria, no Egito romano. As fontes sobre sua vida são limitadas e foram escritas por autores com posições distintas.', ideas: 'Ensinava matemática e filosofia em um ambiente intelectual ligado às tradições platônicas. Sua atuação mostra a continuidade das escolas filosóficas na Antiguidade tardia.', works: 'Nenhum escrito completo sobreviveu; fontes antigas atribuem a ela comentários e trabalhos matemáticos hoje perdidos.', legacy: 'Sua memória tornou-se importante para a história da educação, da ciência antiga e da participação das mulheres na vida intelectual.' },
  'Epicuro': { context: 'Epicuro (341–270 a.C.) foi filósofo grego que fundou uma comunidade de estudo em Atenas conhecida como Jardim.', ideas: 'Defendeu que a vida boa busca prazer entendido como ausência de sofrimento corporal e perturbação da alma. A amizade, a reflexão sobre desejos e a perda do medo dos deuses e da morte são centrais.', works: 'Sobre a natureza, obra extensa hoje perdida, além de cartas e máximas preservadas.', legacy: 'O epicurismo ofereceu uma ética da tranquilidade e influenciou debates sobre felicidade, desejo e vida comunitária.' },
  'Zenão de Cítio': { context: 'Zenão de Cítio (c. 334–262 a.C.) foi pensador cipriota que ensinou em Atenas e deu origem à escola estoica.', ideas: 'A tradição estoica associa a vida boa à virtude e à compreensão racional da natureza. A liberdade envolve distinguir o que depende de nossas escolhas do que não está sob nosso controle.', works: 'Seus escritos se perderam; a doutrina é conhecida por testemunhos de estoicos posteriores.', legacy: 'O estoicismo tornou-se uma das escolas mais duradouras da filosofia helenística e romana.' },
  'Agostinho de Hipona': { context: 'Agostinho (354–430) foi bispo de Hipona, no norte da África romana, e um dos autores cristãos mais influentes da Antiguidade tardia.', ideas: 'Refletiu sobre memória, tempo, vontade, mal, interioridade e relação entre fé e razão. O mal não é uma substância independente, mas uma privação do bem.', works: 'Confissões, A cidade de Deus e Sobre o livre-arbítrio.', legacy: 'Sua obra moldou a teologia e a filosofia medieval latina e continua central nos debates sobre subjetividade, tempo e liberdade.' },
  'Tomás de Aquino': { context: 'Tomás de Aquino (c. 1225–1274) foi frade dominicano e professor, atuante nas universidades medievais europeias.', ideas: 'Articulou a filosofia de Aristóteles com a teologia cristã. Investigou lei natural, virtude, causalidade e os limites e possibilidades da razão na reflexão sobre Deus.', works: 'Suma Teológica, Suma contra os Gentios e comentários a Aristóteles.', legacy: 'Sua síntese tornou-se uma referência duradoura na escolástica e na filosofia da religião.' },
  'Al-Kindī': { context: 'Al-Kindī (c. 801–873) foi filósofo e cientista de língua árabe, ativo no ambiente intelectual abássida de Bagdá.', ideas: 'Defendeu a investigação filosófica e participou do movimento de tradução e comentário de textos gregos. Escreveu sobre metafísica, matemática, música, medicina e óptica.', works: 'Sobre a filosofia primeira e tratados sobre diferentes ciências, muitos preservados de forma fragmentária.', legacy: 'É frequentemente apresentado como uma das primeiras grandes figuras da filosofia em língua árabe.' },
  'Al-Ghazālī': { context: 'Abū Ḥāmid al-Ghazālī (1058–1111) foi teólogo, jurista e pensador persa, cuja trajetória incluiu uma crise intelectual e uma renovação espiritual.', ideas: 'Examinou os limites da demonstração filosófica e criticou posições de filósofos sobre temas metafísicos, sem rejeitar toda lógica ou investigação racional. Sua obra articula teologia, ética e espiritualidade.', works: 'A incoerência dos filósofos e A revivificação das ciências religiosas.', legacy: 'Sua crítica provocou respostas filosóficas importantes, inclusive de Averróis, e marcou profundamente o pensamento islâmico.' },
  'Maimônides': { context: 'Moisés Maimônides (1138–1204) foi filósofo, médico e jurista judeu nascido em Córdoba, em al-Andalus, e ativo no Egito.', ideas: 'Investigou como conciliar interpretação da tradição, razão filosófica e linguagem sobre Deus. Defendeu que muitas afirmações religiosas exigem leitura cuidadosa e não literal.', works: 'Guia dos perplexos e Mishné Torá.', legacy: 'É uma das figuras centrais da filosofia judaica medieval e influenciou debates cristãos e islâmicos.' },
  'Saadia Gaon': { context: 'Saadia Gaon (882–942) foi filósofo, exegeta e líder rabínico nascido no Egito e ativo no mundo judaico de língua árabe.', ideas: 'Defendeu a possibilidade de diálogo entre razão e revelação, abordando criação, linguagem, livre-arbítrio e justiça divina.', works: 'Livro das crenças e opiniões (Kitāb al-Amānāt wa-l-Iʿtiqādāt).', legacy: 'Contribuiu para a formação da filosofia judaica medieval em diálogo com tradições intelectuais árabes.' },
  'Anton Wilhelm Amo': { context: 'Anton Wilhelm Amo (c. 1703–1759) nasceu na região que hoje corresponde a Gana, foi levado ainda criança à Europa e tornou-se professor de filosofia em universidades germânicas.', ideas: 'Escreveu sobre mente e corpo, conhecimento e direitos. Em sua dissertação sobre a ausência de sensação no corpo humano, dialogou criticamente com debates cartesianos.', works: 'Dissertatio inauguralis de humanae mentis apatheia (1734) e tratados sobre direito e filosofia.', legacy: 'Sua trajetória desafia narrativas excludentes sobre a presença africana na história da filosofia moderna.' },
  'Kwame Nkrumah': { context: 'Kwame Nkrumah (1909–1972) foi líder político ganês e pensador anticolonial, central na independência de Gana em 1957.', ideas: 'Desenvolveu o consciencismo, uma tentativa de articular tradições africanas, ideias socialistas e influências filosóficas modernas em resposta ao colonialismo e à fragmentação social.', works: 'Consciencism (1964) e Africa Must Unite (1963).', legacy: 'Sua obra permanece relevante para debates sobre pan-africanismo, unidade continental, socialismo e descolonização.' },
  'Ptahhotep': { context: 'Ptahhotep é associado a um texto de instruções éticas do Egito antigo, tradicionalmente situado no Reino Antigo. A autoria e a datação do texto são discutidas pelos estudiosos.', ideas: 'As máximas tratam de autocontrole, escuta, justiça, humildade, administração e relações sociais. São parte de uma tradição de sabedoria escrita, não um sistema filosófico no sentido acadêmico moderno.', works: 'Ensinamentos de Ptahhotep, preservados em manuscritos posteriores.', legacy: 'O texto é uma fonte importante para estudar ética, educação e pensamento político no Egito antigo.' },
  'Buda': { context: 'Siddhārtha Gautama, o Buda, viveu no norte do subcontinente indiano, provavelmente entre os séculos VI e V a.C. Os relatos biográficos foram transmitidos por tradições budistas posteriores.', ideas: 'Ensinou as Quatro Nobres Verdades, a origem dependente e um caminho de prática para compreender e cessar o sofrimento. A noção de não-eu questiona a existência de uma identidade permanente e independente.', works: 'Os ensinamentos foram preservados em diferentes coleções canônicas, como o Cânone Páli.', legacy: 'Suas ideias deram origem a tradições filosóficas e religiosas diversas em toda a Ásia.' },
  'Dōgen': { context: 'Dōgen (1200–1253) foi mestre budista japonês que ajudou a estabelecer a tradição Sōtō Zen no Japão.', ideas: 'Relacionou prática meditativa e realização, recusando tratá-las como etapas separadas. Sua reflexão sobre tempo, existência e prática enfatiza a experiência concreta do despertar.', works: 'Shōbōgenzō e Eihei Kōroku.', legacy: 'É uma das figuras centrais do pensamento budista japonês e da tradição Zen.' },
  'Baruch Spinoza': { context: 'Baruch Spinoza (1632–1677) foi filósofo de origem sefardita, nascido em Amsterdã, cuja obra enfrentou controvérsias religiosas e políticas.', ideas: 'Defendeu que Deus e Natureza expressam uma única realidade infinita. Liberdade não é ausência de causas, mas compreensão das determinações que nos atravessam e ampliação da potência de agir.', works: 'Ética demonstrada segundo a ordem geométrica e Tratado teológico-político.', legacy: 'Influenciou o Iluminismo, a crítica bíblica, a filosofia política e debates contemporâneos sobre afetos e liberdade.' },
  'John Locke': { context: 'John Locke (1632–1704) foi filósofo inglês ligado ao empirismo e aos debates políticos do século XVII.', ideas: 'Sustentou que o conhecimento deriva da experiência e defendeu direitos naturais, governo por consentimento e limites ao poder político.', works: 'Ensaio sobre o entendimento humano e Dois tratados sobre o governo.', legacy: 'Influenciou o liberalismo político, teorias de direitos e debates sobre tolerância e conhecimento.' },
  'David Hume': { context: 'David Hume (1711–1776) foi filósofo escocês do Iluminismo, conhecido por sua investigação da experiência e dos limites da razão.', ideas: 'Questionou se a causalidade pode ser conhecida por demonstração ou se nossa expectativa deriva do hábito. Também examinou paixões, moralidade e religião.', works: 'Tratado da natureza humana e Investigação sobre o entendimento humano.', legacy: 'Sua filosofia influenciou Kant, o empirismo, a ciência cognitiva e a epistemologia contemporânea.' },
  'Immanuel Kant': { context: 'Immanuel Kant (1724–1804) foi filósofo prussiano que procurou responder ao racionalismo e ao empirismo no contexto do Iluminismo.', ideas: 'Investigou as condições que tornam possível a experiência e defendeu uma ética baseada na autonomia e em princípios que possam valer universalmente.', works: 'Crítica da razão pura, Fundamentação da metafísica dos costumes e Crítica da razão prática.', legacy: 'Sua obra transformou epistemologia, ética, estética e filosofia política.' },
  'Friedrich Nietzsche': { context: 'Friedrich Nietzsche (1844–1900) foi filósofo alemão que escreveu em diálogo crítico com a moral, a religião e a cultura europeias.', ideas: 'Investigou a genealogia dos valores, o niilismo, a vontade de potência e as possibilidades de criação de novos modos de afirmar a vida. Seus conceitos são controversos e não formam um sistema simples.', works: 'A gaia ciência, Assim falou Zaratustra, Além do bem e do mal e Genealogia da moral.', legacy: 'Influenciou existencialismo, teoria crítica, filosofia continental, psicologia e crítica cultural.' },
  'William James': { context: 'William James (1842–1910) foi filósofo e psicólogo norte-americano, uma das figuras fundadoras do pragmatismo.', ideas: 'Defendeu que ideias devem ser examinadas também por suas consequências na experiência. Investigou consciência, hábito, religião e pluralismo.', works: 'Pragmatismo (1907), Os princípios da psicologia e As variedades da experiência religiosa.', legacy: 'Sua obra marcou a filosofia norte-americana, a psicologia e debates sobre verdade e experiência.' },
  'Edmund Husserl': { context: 'Edmund Husserl (1859–1938) foi filósofo alemão e fundador da fenomenologia.', ideas: 'Propôs descrever estruturas da experiência e a maneira como objetos aparecem à consciência, suspendendo pressupostos não examinados por meio da epoché.', works: 'Investigações lógicas, Ideias para uma fenomenologia pura e Meditações cartesianas.', legacy: 'Influenciou Heidegger, Merleau-Ponty, Sartre e grande parte da filosofia continental do século XX.' },
  'José Martí': { context: 'José Martí (1853–1895) foi escritor, jornalista e pensador cubano, envolvido na luta pela independência de Cuba.', ideas: 'Refletiu sobre emancipação, educação, unidade latino-americana e responsabilidade pública. Criticou a imitação automática de modelos estrangeiros e defendeu instituições enraizadas nas realidades locais.', works: 'Nossa América (1891), ensaios, crônicas e poesia.', legacy: 'É uma referência do pensamento latino-americano e dos debates sobre soberania e identidade cultural.' },
  'Olympe de Gouges': { context: 'Olympe de Gouges (1748–1793) foi escritora e ativista francesa durante a Revolução Francesa.', ideas: 'Denunciou a exclusão das mulheres da cidadania revolucionária e reivindicou igualdade civil e política. Expôs a contradição entre discursos universais de direitos e sua aplicação seletiva.', works: 'Declaração dos Direitos da Mulher e da Cidadã (1791).', legacy: 'Sua atuação tornou-se referência na história dos direitos das mulheres e da crítica às exclusões políticas.' },
  'René Descartes': { context: 'René Descartes (1596–1650) foi filósofo, matemático e cientista francês, atuante em uma Europa marcada por conflitos religiosos e pela transformação da ciência.', ideas: 'Usou a dúvida metódica para procurar uma base segura para o conhecimento. Seu argumento do cogito estabelece a certeza do pensamento enquanto se duvida. Também contribuiu para a geometria analítica e para debates sobre mente e corpo.', works: 'Discurso do método (1637), Meditações sobre filosofia primeira (1641) e Princípios da filosofia (1644).', legacy: 'É uma figura central do racionalismo moderno e da formação da filosofia moderna, embora suas teses tenham sido intensamente criticadas e reformuladas.' },
  'Zera Yacob': { context: 'Zera Yacob (1599–1692) foi um filósofo etíope que viveu em um período de conflitos religiosos e disputas políticas no reino da Etiópia. Sua obra conhecida, o Hatata, foi escrita em ge’ez e chegou até nós por uma tradição manuscrita cuja história também é objeto de pesquisa.', ideas: 'Defendeu o uso da razão como instrumento para examinar crenças, costumes e autoridades. Questionou práticas religiosas que justificavam desigualdade e violência, argumentando que a capacidade racional é compartilhada pelos seres humanos.', works: 'Hatata (Investigação), texto filosófico autobiográfico e argumentativo.', legacy: 'É uma figura central nos debates sobre a história da filosofia etíope e sobre a necessidade de reconhecer tradições filosóficas africanas em seus próprios contextos.' },
  'Ibn Khaldun': { context: 'Ibn Khaldun (1332–1406) nasceu em Túnis e atuou no Norte da África e na Península Ibérica, em meio a mudanças dinásticas, guerras e disputas entre Estados. Foi historiador, jurista, diplomata e pensador político.', ideas: 'Investigou como solidariedade de grupo (ʿasabiyya), economia, ambiente, autoridade e instituições influenciam a formação e a transformação das sociedades. Criticou relatos históricos sem exame das condições sociais que os tornariam plausíveis.', works: 'Muqaddimah, introdução metodológica e teórica a uma história universal.', legacy: 'Sua análise da dinâmica dos Estados e das sociedades tornou-se referência para historiografia, sociologia e filosofia da história.' },
  'Wang Yangming': { context: 'Wang Yangming (1472–1529) foi filósofo, administrador e comandante militar chinês da dinastia Ming. Sua reflexão se desenvolveu no interior do neoconfucionismo, em diálogo crítico com a tradição de Zhu Xi.', ideas: 'Defendeu a unidade entre conhecimento e ação e a ideia de que a consciência moral possui uma capacidade inata de distinguir o certo. Conhecer verdadeiramente exige agir, não apenas acumular informações.', works: 'Instruções para a vida prática (Chuanxilu), coleção de ensinamentos e diálogos.', legacy: 'Sua escola influenciou o pensamento chinês, japonês e coreano, especialmente debates sobre consciência, educação e responsabilidade moral.' },
  'Rabindranath Tagore': { context: 'Rabindranath Tagore (1861–1941) foi escritor, educador, compositor e pensador bengali, nascido em Calcutá durante o domínio colonial britânico na Índia. Sua reflexão atravessou literatura, religião, política e educação.', ideas: 'Defendeu uma concepção humanista de liberdade, criatividade e encontro entre culturas. Criticou o nacionalismo agressivo e valorizou uma educação aberta à arte, à natureza e ao diálogo intercultural.', works: 'Sadhana, Nationalism, Gitanjali e ensaios sobre educação e sociedade.', legacy: 'Sua obra conectou pensamento indiano e debates globais sobre humanismo, educação, espiritualidade e liberdade.' },
  'Savitribai Phule': { context: 'Savitribai Phule (1831–1897) foi educadora, poeta e reformadora social indiana. Ao lado de Jyotirao Phule, enfrentou a discriminação de castas e as barreiras impostas à educação de meninas e mulheres.', ideas: 'Sua atuação expressou uma filosofia prática da igualdade: educação, dignidade e transformação social eram meios de enfrentar hierarquias de casta, gênero e acesso ao conhecimento.', works: 'Kavya Phule (1854) e Bavan Kashi Subodh Ratnakar (1892), além de cartas, discursos e iniciativas educacionais.', legacy: 'É reconhecida como pioneira da educação feminina na Índia e como referência para movimentos anticastas e feministas.' },
  'José Carlos Mariátegui': { context: 'José Carlos Mariátegui (1894–1930) foi jornalista, ensaísta e pensador peruano. Estudou as relações entre economia, cultura, comunidades indígenas e formação histórica do Peru.', ideas: 'Reelaborou o marxismo a partir das condições latino-americanas, recusando a simples cópia de modelos europeus. Analisou a questão indígena em conexão com terra, propriedade e estrutura social, e não apenas como problema cultural.', works: 'Sete ensaios de interpretação da realidade peruana (1928) e textos reunidos em Defesa do marxismo.', legacy: 'Tornou-se uma das principais referências do marxismo latino-americano e dos debates sobre pensamento situado e realidade indígena.' },
  'Lélia Gonzalez': { context: 'Lélia Gonzalez (1935–1994) foi filósofa, antropóloga, professora e ativista brasileira. Sua produção intelectual se formou em diálogo com movimentos negros e feministas e com a crítica à desigualdade racial no Brasil.', ideas: 'Analisou como racismo e sexismo se articulam na sociedade brasileira. Desenvolveu reflexões sobre amefricanidade, linguagem, cultura e a centralidade das experiências negras e indígenas na formação das Américas.', works: 'Racismo e sexismo na cultura brasileira (1984), Por um feminismo afro-latino-americano e ensaios publicados em periódicos e coletâneas.', legacy: 'Sua obra é fundamental para o feminismo negro brasileiro, os estudos de relações raciais e a crítica ao mito da democracia racial.' },
  'Davi Kopenawa': { context: 'Davi Kopenawa (1956–) é xamã, escritor e liderança yanomami no Brasil. Sua atuação pública está ligada à defesa dos territórios, da floresta e dos direitos de seu povo.', ideas: 'Em sua reflexão, humanos, animais, espíritos, rios e floresta participam de relações de existência e responsabilidade. Critica a visão que transforma a floresta em mercadoria e denuncia os efeitos da mineração e da invasão territorial.', works: 'A queda do céu: palavras de um xamã yanomami (com Bruce Albert, 2010).', legacy: 'Sua obra amplia debates sobre conhecimento indígena, ecologia, colonialismo e diferentes concepções de humanidade e natureza.' },
  'W. E. B. Du Bois': { context: 'W. E. B. Du Bois (1868–1963) foi sociólogo, historiador, escritor e ativista norte-americano. Sua obra analisou a segregação racial, a escravidão e as estruturas políticas e econômicas dos Estados Unidos.', ideas: 'Formulou a noção de dupla consciência para descrever a experiência de perceber a si mesmo também através do olhar de uma sociedade racista. Defendeu direitos civis, educação e transformação das estruturas de desigualdade.', works: 'The Souls of Black Folk (1903), Black Reconstruction in America (1935) e extensa produção histórica e política.', legacy: 'É uma referência central do pensamento social negro, da sociologia e das lutas internacionais contra o racismo.' },
  'Judith Butler': { context: 'Judith Butler (1956–) é filósofa norte-americana cuja obra dialoga com filosofia continental, teoria feminista, psicanálise e estudos de gênero.', ideas: 'Sua teoria da performatividade analisa como normas sociais reiteradas produzem efeitos de identidade e naturalidade. Também investiga vulnerabilidade, reconhecimento, violência, luto e condições políticas de uma vida digna.', works: 'Gender Trouble (1990), Bodies That Matter (1993), Precarious Life (2004) e Frames of War (2009).', legacy: 'Influenciou filosofia, teoria política, estudos de gênero e debates sobre linguagem, identidade e poder. Suas teses são amplamente discutidas e contestadas.' },
  'Angela Davis': { context: 'Angela Davis (1944–) é filósofa, professora e ativista norte-americana. Sua trajetória intelectual e política está ligada aos movimentos por direitos civis, à crítica do racismo e à luta contra o sistema prisional.', ideas: 'Investiga as relações entre raça, classe, gênero, capitalismo e punição. Sua crítica abolicionista questiona a naturalização das prisões e propõe pensar formas coletivas de enfrentar violência e desigualdade.', works: 'Women, Race & Class (1981), Are Prisons Obsolete? (2003) e Freedom Is a Constant Struggle (2016).', legacy: 'Sua obra tornou-se referência internacional para feminismo negro, teoria crítica e movimentos abolicionistas penais.' },
  'bell hooks': { context: 'bell hooks (1952–2021), nome literário de Gloria Jean Watkins, foi escritora, professora e teórica feminista norte-americana. Sua produção articulou crítica cultural, educação, raça, gênero e classe.', ideas: 'Defendeu um feminismo atento às diferenças de raça e classe e uma pedagogia engajada, na qual aprender envolve liberdade, participação e transformação das relações de poder.', works: 'Ain’t I a Woman? (1981), Feminist Theory: From Margin to Center (1984), Teaching to Transgress (1994) e All About Love (2000).', legacy: 'Sua escrita acessível e crítica influenciou educação, estudos culturais, feminismo e debates sobre amor, comunidade e justiça.' },

}

const philosopherPortraitLookup = Object.values(philosophyFigures).flat().reduce((lookup, figure) => {
  lookup[figure.name] = figure.image
  return lookup
}, {})
philosophyFigures['Filósofos'] = Object.keys(philosopherProfiles).map((name) => ({
  name,
  role: philosopherProfiles[name].ideas.split(/[.;]/)[0].slice(0, 105),
  image: philosopherPortraitLookup[name] || ''
}))

const philosophyCardArt = {

  'A origem da Filosofia': 'https://commons.wikimedia.org/wiki/Special:FilePath/The_theater_of_Miletus.jpg?width=1000',
  'Filosofias pelo mundo': 'https://commons.wikimedia.org/wiki/Special:FilePath/World_map_blank_without_borders.svg',
  'Pensadores': 'https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%20School%20of%20Athens.jpg?width=1000',
  'Filosofia antiga': 'https://commons.wikimedia.org/wiki/Special:FilePath/Parthenon_from_west.jpg?width=1000',
  'Filosofia medieval': 'https://commons.wikimedia.org/wiki/Special:FilePath/Hagia_Sophia_Inside.jpg?width=1000',
  'Filosofia moderna': 'https://commons.wikimedia.org/wiki/Special:FilePath/John_Locke.jpg?width=1000',
  'Filosofia contemporânea': 'https://commons.wikimedia.org/wiki/Special:FilePath/Simone_de_Beauvoir_.jpg?width=1000',
  'Grandes questões humanas': 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Thinker_%28Le_Penseur%29_MET_4522.jpg?width=1000',
  'Correntes filosóficas': 'https://commons.wikimedia.org/wiki/Special:FilePath/Philosophen.jpg?width=1000'
}


const personalityCollections = {
  'Filósofos': {
    intro: 'Pensadores apresentados por suas ideias, obras, debates e intervenções no mundo. Cada perfil reúne trajetória, conceitos, textos fundamentais e legado, sem reduzir uma vida inteira a uma frase.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%20School%20of%20Athens.jpg?width=1600',
    profiles: [
      { name:'Sócrates', years:'c. 470–399 a.C.', role:'Filósofo ateniense · diálogo e exame da vida', image:'https://commons.wikimedia.org/wiki/Special:FilePath/Socrate_du_Louvre.jpg?width=900', context:'Atuou na Atenas do século V a.C., em uma cidade marcada por debates públicos, guerras e disputas políticas. Não deixou textos próprios; sua figura é conhecida sobretudo pelos diálogos de Platão, por Xenofonte e pela comédia de Aristófanes.', works:'Não há obras escritas por Sócrates preservadas. Os diálogos platônicos, como Apologia de Sócrates, Críton e Fédon, são fontes centrais, embora apresentem problemas de interpretação sobre o Sócrates histórico.', projects:'Sua prática era o diálogo público: examinava definições de justiça, coragem, virtude e conhecimento, interrogando interlocutores e expondo contradições.', marks:'Foi julgado e condenado à morte em Atenas em 399 a.C. O julgamento tornou-se um dos episódios mais influentes da história da filosofia.', legacy:'A figura socrática tornou-se referência para a filosofia como investigação crítica, exame de si e compromisso com a argumentação.' },
      { name:'Platão', years:'c. 427–347 a.C.', role:'Filósofo ateniense · Academia e teoria das Formas', image:'https://commons.wikimedia.org/wiki/Special:FilePath/Plato_Silanion_Musei_Capitolini_MC1377.jpg?width=900', context:'Viveu durante a crise política de Atenas e foi profundamente marcado pela condenação de Sócrates. Suas obras adotam principalmente a forma de diálogos.', works:'A República, O Banquete, Fédon, Fedro, Timeu e Apologia de Sócrates estão entre os diálogos mais estudados. A alegoria da caverna aparece no livro VII de A República.', projects:'Fundou a Academia em Atenas, instituição dedicada ao estudo e ao debate, tradicionalmente considerada um marco na história do ensino filosófico.', marks:'Elaborou investigações sobre justiça, conhecimento, educação, política, alma e realidade. Seus diálogos apresentam posições e argumentos que não devem ser confundidos automaticamente com uma doutrina única.', legacy:'Sua obra influenciou profundamente tradições filosóficas antigas, medievais e modernas, além de debates sobre educação e organização política.' },
      { name:'Aristóteles', years:'384–322 a.C.', role:'Filósofo macedônio · lógica, natureza e ética', image:'https://commons.wikimedia.org/wiki/Special:FilePath/Aristotle_Altemps_Inv8575.jpg?width=900', context:'Nascido em Estagira, estudou na Academia de Platão e mais tarde ensinou em diferentes lugares do mundo grego. Foi tutor de Alexandre da Macedônia por um período.', works:'Ética a Nicômaco, Política, Poética, Física, Metafísica, De Anima e tratados de lógica associados ao Organon.', projects:'Fundou o Liceu em Atenas. Sua escola desenvolveu pesquisas e classificações em áreas como biologia, política, retórica, lógica e estudo da natureza.', marks:'Organizou investigações sistemáticas sobre formas de argumentação, causas, virtude, constituições políticas, poesia e seres vivos.', legacy:'Seu pensamento estruturou debates centrais na filosofia e nas ciências por muitos séculos, embora várias de suas teses tenham sido revistas ou rejeitadas.' },
      { name:'Simone de Beauvoir', years:'1908–1986', role:'Filósofa e escritora francesa · existência e condição das mulheres', image:'https://commons.wikimedia.org/wiki/Special:FilePath/Simone_de_Beauvoir2.jpg?width=900', context:'Intelectual francesa ligada ao existencialismo, atuou em um século atravessado por guerras, transformações sociais e movimentos feministas.', works:'O Segundo Sexo, A Convidada, Os Mandarins e Memórias de uma moça bem-comportada são obras fundamentais de sua produção.', projects:'Participou de debates públicos, revistas e movimentos intelectuais; sua escrita articulou filosofia, literatura, autobiografia e intervenção política.', marks:'O Segundo Sexo, publicado em 1949, tornou-se uma obra decisiva para debates sobre construção social da feminilidade, liberdade e desigualdade.', legacy:'Sua obra permanece central nos estudos feministas, na filosofia existencialista e nas discussões sobre gênero, autonomia e experiência vivida.' }
    ]
  },
  'Cientistas': {
    intro:'Descobertas, experimentos, teorias e instrumentos que mudaram a maneira de investigar a natureza. Os perfis destacam tanto as ideias quanto as condições históricas e colaborativas da ciência.',
    image:'https://commons.wikimedia.org/wiki/Special:FilePath/Albert_Einstein_Head.jpg?width=1600',
    profiles:[
      {name:'Marie Curie',years:'1867–1934',role:'Física e química · radioatividade',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Marie_Curie_c1920.jpg?width=900',context:'Nascida em Varsóvia, desenvolveu sua carreira científica em Paris, em um ambiente que restringia fortemente o acesso das mulheres às instituições acadêmicas.',works:'Pesquisas sobre o polônio, o rádio e os fenômenos da radioatividade; publicou estudos fundamentais sobre substâncias radioativas.',projects:'Criou, com Pierre Curie e colaboradores, um programa experimental para isolar e estudar elementos radioativos. Durante a Primeira Guerra Mundial, ajudou a organizar unidades móveis de radiografia.',marks:'Recebeu o Nobel de Física em 1903, com Pierre Curie e Henri Becquerel, e o Nobel de Química em 1911. Foi a primeira mulher laureada com um Nobel e a primeira pessoa a receber Nobel em duas áreas científicas.',legacy:'Seu trabalho transformou a física e a química, mas também evidenciou os riscos ocupacionais da exposição à radiação.'},
      {name:'Albert Einstein',years:'1879–1955',role:'Físico teórico · relatividade e efeito fotoelétrico',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Albert_Einstein_Head.jpg?width=900',context:'Físico nascido na Alemanha, trabalhou em diferentes países e viveu a ascensão do nazismo, emigrando para os Estados Unidos em 1933.',works:'Artigos de 1905 sobre relatividade especial, movimento browniano e efeito fotoelétrico; trabalhos posteriores sobre relatividade geral.',projects:'Desenvolveu a relatividade especial e geral, contribuiu para a teoria quântica e participou de debates públicos sobre ciência, guerra e responsabilidade política.',marks:'Recebeu o Nobel de Física de 1921 por sua explicação do efeito fotoelétrico, não pela teoria da relatividade.',legacy:'Suas teorias alteraram profundamente a compreensão de espaço, tempo, gravidade e luz, e seguem fundamentais na física contemporânea.'},
      {name:'Charles Darwin',years:'1809–1882',role:'Naturalista inglês · evolução por seleção natural',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Charles_Darwin_by_Julia_Margaret_Cameron_2.jpg?width=900',context:'Naturalista britânico cuja viagem no HMS Beagle e décadas de observações, leituras e correspondência contribuíram para formular sua explicação da diversidade da vida.',works:'A Origem das Espécies (1859), A Descendência do Homem (1871) e estudos sobre plantas, animais e formação de recifes.',projects:'Reuniu evidências de geologia, biogeografia, criação de animais, fósseis e observação da natureza para sustentar a teoria da descendência com modificação.',marks:'A publicação de A Origem das Espécies provocou debates científicos, religiosos e sociais. A seleção natural foi desenvolvida também em paralelo por Alfred Russel Wallace.',legacy:'A evolução tornou-se um eixo organizador da biologia moderna, posteriormente integrada à genética e à biologia molecular.'},
      {name:'Katherine Johnson',years:'1918–2020',role:'Matemática norte-americana · trajetória espacial',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Katherine_Johnson_at_NASA_in_1966.jpg?width=900',context:'Matemática afro-americana que trabalhou na NACA e na NASA durante a segregação racial nos Estados Unidos.',works:'Seus cálculos e relatórios técnicos contribuíram para análises de trajetórias orbitais e missões espaciais tripuladas.',projects:'Participou de equipes responsáveis por cálculos de trajetória, janelas de lançamento e retorno de missões, incluindo o voo orbital de John Glenn.',marks:'Seu trabalho foi decisivo em missões do programa espacial norte-americano, embora por décadas tenha recebido menos reconhecimento público que colegas homens.',legacy:'Tornou-se referência na história da matemática aplicada, da exploração espacial e da luta por reconhecimento de mulheres negras na ciência.'}
    ]
  },
  'Artistas': {
    intro:'Obras, linguagens, experimentações e movimentos culturais. Cada trajetória reúne criações concretas, processos artísticos e marcas que transformaram a cultura visual, sonora ou performática.',
    image:'https://commons.wikimedia.org/wiki/Special:FilePath/Frida_Kahlo_%28self_portrait%29.jpg?width=1600',
    profiles:[
      {name:'Leonardo da Vinci',years:'1452–1519',role:'Artista, inventor e investigador do Renascimento',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Leonardo_self.jpg?width=900',context:'Atuou em centros como Florença, Milão e Roma, em uma época de intensa circulação entre arte, engenharia, anatomia e patronato político.',works:'Mona Lisa, A Última Ceia, Homem Vitruviano e cadernos de desenhos e estudos anatômicos.',projects:'Projetou máquinas, fortificações, sistemas hidráulicos e estudos de engenharia. Muitos projetos permaneceram como desenhos e não chegaram a ser construídos.',marks:'Sua produção combina observação minuciosa, experimentação técnica e pesquisa sobre luz, perspectiva, movimento e anatomia.',legacy:'Tornou-se um dos símbolos do ideal renascentista de integração entre arte, ciência e investigação.'},
      {name:'Frida Kahlo',years:'1907–1954',role:'Pintora mexicana · autorretrato e identidade',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Frida_Kahlo%2C_by_Guillermo_Kahlo.jpg?width=900',context:'Artista mexicana cuja obra dialoga com experiências pessoais, cultura mexicana, política, corpo e identidade.',works:'As Duas Fridas, A Coluna Partida, Autorretrato com Colar de Espinhos e Beija-flor.',projects:'Construiu uma linguagem visual própria por meio de autorretratos, símbolos populares, referências à cultura mexicana e composições autobiográficas.',marks:'Sua obra foi apresentada em exposições no México, nos Estados Unidos e na França durante sua vida; sua produção ganhou projeção internacional ainda maior posteriormente.',legacy:'É referência na arte moderna, em debates sobre identidade, representação do corpo, gênero e cultura mexicana.'},
      {name:'Vincent van Gogh',years:'1853–1890',role:'Pintor neerlandês · cor e expressão',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg?width=900',context:'Trabalhou nos Países Baixos e na França, desenvolvendo uma produção intensa em poucos anos, em contato com artistas e debates do pós-impressionismo.',works:'A Noite Estrelada, Girassóis, Quarto em Arles, Terraço do Café à Noite e numerosos autorretratos.',projects:'Experimentou séries, paisagens, retratos e naturezas-mortas, usando pinceladas marcadas e cores expressivas.',marks:'Vendeu poucas obras reconhecidas durante a vida; sua produção foi organizada e divulgada posteriormente com papel importante de seu irmão Theo e de Johanna van Gogh-Bonger.',legacy:'Sua pintura influenciou movimentos modernos e se tornou uma das referências mais reconhecidas da arte ocidental.'},
      {name:'Tarsila do Amaral',years:'1886–1973',role:'Pintora brasileira · modernismo e antropofagia',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Tarsila_do_Amaral%2C_ca._1925.jpg?width=900',context:'Artista brasileira ligada ao modernismo, participou de redes culturais entre São Paulo, Paris e outros centros artísticos.',works:'Abaporu, A Negra, Antropofagia e Operários.',projects:'Sua produção dialogou com o movimento modernista brasileiro e com a formulação visual de questões sobre identidade, industrialização e cultura nacional.',marks:'Abaporu, de 1928, inspirou o Manifesto Antropófago de Oswald de Andrade e tornou-se uma imagem central do modernismo brasileiro.',legacy:'Sua obra permanece fundamental para compreender a arte moderna no Brasil e as disputas sobre representação e identidade cultural.'}
    ]
  },
  'Líderes históricos': {
    intro:'Figuras que exerceram poder, organizaram movimentos ou conduziram transformações políticas. Os perfis contextualizam decisões, instituições, conflitos e consequências, sem transformar liderança em culto pessoal.',
    image:'https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Mandela_1994.jpg?width=1600',
    profiles:[
      {name:'Nelson Mandela',years:'1918–2013',role:'Líder sul-africano · luta contra o apartheid',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Nelson_Mandela_1994.jpg?width=900',context:'Advogado e dirigente do movimento contra o apartheid, sistema institucional de segregação racial na África do Sul.',works:'Long Walk to Freedom (autobiografia) registra sua trajetória e oferece um relato de sua experiência política.',projects:'Atuou no Congresso Nacional Africano e participou das negociações que levaram ao fim do regime de apartheid e à transição democrática.',marks:'Foi preso por 27 anos, libertado em 1990 e eleito presidente em 1994, nas primeiras eleições nacionais sul-africanas com sufrágio universal.',legacy:'Sua trajetória tornou-se símbolo internacional da resistência ao racismo e da negociação política, embora os desafios sociais e econômicos da África do Sul tenham permanecido.'},
      {name:'Martin Luther King Jr.',years:'1929–1968',role:'Pastor e ativista norte-americano · direitos civis',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Martin_Luther_King_Jr_NYWTS_3.jpg?width=900',context:'Líder do movimento dos direitos civis nos Estados Unidos, em uma sociedade marcada pela segregação racial e pela violência contra a população negra.',works:'Discursos e textos como Letter from Birmingham Jail e o discurso I Have a Dream são referências de sua atuação pública.',projects:'Organizou campanhas de ação direta não violenta, boicotes, marchas e mobilizações por direitos civis e justiça econômica.',marks:'Teve papel central na mobilização que acompanhou a aprovação do Civil Rights Act de 1964 e do Voting Rights Act de 1965.',legacy:'Seu pensamento e sua prática seguem debatidos em movimentos por igualdade racial, justiça social e resistência não violenta.'},
      {name:'Cleópatra VII',years:'69–30 a.C.',role:'Rainha do Egito ptolomaico · diplomacia e poder',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Cleopatra_VII_of_Egypt.jpg?width=900',context:'Última soberana ativa da dinastia ptolomaica, governou um reino cuja autonomia estava sob pressão crescente de Roma.',works:'Não há um conjunto de obras autorais preservado. Sua atuação é conhecida por fontes greco-romanas, moedas, inscrições e evidências arqueológicas.',projects:'Conduziu alianças diplomáticas e militares com Júlio César e Marco Antônio para preservar a posição do Egito no Mediterrâneo.',marks:'Após a derrota de Marco Antônio e Cleópatra diante de Otaviano, o Egito foi anexado por Roma em 30 a.C.',legacy:'Sua figura foi reinterpretada por autores antigos e pela cultura moderna; é importante distinguir evidências históricas das imagens literárias e políticas posteriores.'},
      {name:'Dom Pedro II',years:'1825–1891',role:'Imperador do Brasil · monarquia e modernização',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Pedro_II_of_Brazil_-_Brady-Handy.jpg?width=900',context:'Segundo e último imperador do Brasil, governou durante grande parte do século XIX, período de expansão econômica, conflitos internos e manutenção da escravidão até 1888.',works:'Deixou diários, correspondências e registros de viagens e interesses científicos e culturais.',projects:'Apoiou instituições educacionais, científicas e culturais, além de acompanhar debates sobre infraestrutura e modernização do Império.',marks:'Seu reinado atravessou a Guerra do Paraguai e a abolição da escravidão em 1888. Foi deposto pela proclamação da República em 1889.',legacy:'Sua imagem pública costuma enfatizar ciência e cultura, mas seu governo também deve ser analisado em relação à escravidão, à estrutura imperial e às desigualdades do período.'}
    ]
  },
  'Escritores': {
    intro:'Livros, poemas, personagens, ideias e intervenções públicas. Os perfis mostram como a escrita nasce em contextos concretos e passa a influenciar leitores, movimentos e debates.',
    image:'https://commons.wikimedia.org/wiki/Special:FilePath/Machado_de_Assis_1904.jpg?width=1600',
    profiles:[
      {name:'Machado de Assis',years:'1839–1908',role:'Escritor brasileiro · ironia e crítica social',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Machado_de_Assis_1904.jpg?width=900',context:'Nascido no Rio de Janeiro, construiu uma carreira literária e intelectual no Brasil do século XIX, atravessado pela escravidão, pelo Império e pela República.',works:'Memórias Póstumas de Brás Cubas, Quincas Borba, Dom Casmurro, Esaú e Jacó e contos como O Alienista.',projects:'Foi um dos fundadores e primeiro presidente da Academia Brasileira de Letras, criada em 1897.',marks:'Sua ficção renovou o romance brasileiro com narradores ambíguos, ironia, experimentação formal e observação das hierarquias sociais.',legacy:'É considerado um dos principais escritores da língua portuguesa e permanece central para estudos de literatura, sociedade e narrador.'},
      {name:'Clarice Lispector',years:'1920–1977',role:'Escritora brasileira · linguagem e interioridade',image:'https://commons.wikimedia.org/wiki/Special:FilePath/%221972%22_Clarice_Lispector.png?width=900',context:'Nascida na Ucrânia e criada no Brasil, atuou como jornalista e escritora em diferentes cidades e contextos culturais.',works:'Perto do Coração Selvagem, A Paixão segundo G.H., A Hora da Estrela e Laços de Família.',projects:'Desenvolveu uma escrita marcada por investigação da consciência, experiências cotidianas, linguagem e limites da representação.',marks:'A Hora da Estrela, publicado em 1977, tornou-se uma de suas obras mais conhecidas e recebeu adaptações para o cinema.',legacy:'Sua obra transformou a literatura brasileira e segue influente em debates sobre subjetividade, linguagem, gênero e existência.'},
      {name:'James Baldwin',years:'1924–1987',role:'Escritor norte-americano · raça, sexualidade e sociedade',image:'https://commons.wikimedia.org/wiki/Special:FilePath/James_Baldwin_37_Allan_Warren.jpg?width=900',context:'Escritor afro-americano que viveu entre os Estados Unidos e a França e escreveu em meio às lutas por direitos civis e aos debates sobre identidade.',works:'Go Tell It on the Mountain, Giovanni’s Room, The Fire Next Time e Notes of a Native Son.',projects:'Participou de debates públicos, ensaios, entrevistas e encontros com ativistas, articulando literatura e crítica social.',marks:'The Fire Next Time, de 1963, tornou-se uma intervenção influente sobre racismo, religião e sociedade norte-americana.',legacy:'Sua obra permanece central para literatura, estudos raciais, crítica cultural e discussões sobre pertencimento e liberdade.'},
      {name:'Carolina Maria de Jesus',years:'1914–1977',role:'Escritora brasileira · cotidiano da favela e desigualdade',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Carolina_Maria_de_Jesus_%28cropped%29.jpg?width=900',context:'Catadora de papel e escritora, viveu na favela do Canindé, em São Paulo, e registrou em diários a experiência da pobreza urbana.',works:'Quarto de Despejo: Diário de uma Favelada, Casa de Alvenaria e poemas reunidos em publicações posteriores.',projects:'Transformou cadernos e registros cotidianos em obra literária, documentando fome, trabalho, racismo, maternidade e vida urbana.',marks:'Quarto de Despejo foi publicado em 1960 e alcançou grande repercussão no Brasil e no exterior.',legacy:'Sua escrita é fundamental para a literatura brasileira e para a documentação das desigualdades vistas a partir da experiência de quem as vive.'}
    ]
  },
  'Revolucionários': {
    intro:'Lideranças e intelectuais que enfrentaram sistemas de dominação, colonialismo, escravidão, racismo e desigualdade. Os perfis contextualizam suas ideias, organizações, estratégias, realizações, conflitos e limites históricos, sem transformar trajetórias complexas em lendas sem contradições.',
    image:'https://commons.wikimedia.org/wiki/Special:FilePath/Liberty_Leading_the_People.jpg?width=1400',
    profiles:[
      {name:'Che Guevara',years:'1928–1967',role:'Médico argentino-cubano · guerrilheiro e dirigente revolucionário',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Che_Guevara.jpg?width=1000',context:'Ernesto Guevara nasceu em Rosário, na Argentina, em uma família de classe média. Formou-se em medicina e, durante viagens pela América Latina, entrou em contato com a pobreza, a exploração do trabalho e as desigualdades regionais. No México conheceu Fidel Castro e integrou o movimento que derrubou a ditadura de Fulgencio Batista em Cuba. Sua trajetória precisa ser entendida no contexto da Guerra Fria, das intervenções estrangeiras e das disputas sobre os caminhos da revolução latino-americana.',works:'Deixou diários, cartas e textos políticos. Entre os títulos mais conhecidos estão A Guerra de Guerrilhas, O Socialismo e o Homem em Cuba e os Diários de Motocicleta, publicados a partir de seus registros de viagem. Seus escritos discutem foco guerrilheiro, formação política, imperialismo e transformação social.',projects:'Na Revolução Cubana, participou da guerrilha na Sierra Maestra e de operações militares decisivas. Depois de 1959, ocupou funções no novo governo, entre elas a presidência do Banco Nacional e o Ministério da Indústria. Também representou Cuba em missões diplomáticas e defendeu a expansão de movimentos revolucionários para além da ilha.',marks:'A vitória revolucionária de 1959 transformou o cenário político do Caribe. Guevara participou da reorganização econômica cubana e de campanhas de alfabetização e mobilização. Deixou Cuba para apoiar movimentos armados no Congo e, depois, na Bolívia, onde foi capturado e executado em 1967.',legacy:'Sua imagem tornou-se um dos símbolos políticos mais difundidos do século XX, associada ao anti-imperialismo e à revolução. Ao mesmo tempo, sua participação em execuções, o uso da luta armada e o modelo político cubano são temas de debate histórico. Seu legado deve ser estudado com atenção tanto às aspirações de justiça social quanto à violência e às consequências das estratégias adotadas.'},
      {name:'Rosa Luxemburgo',years:'1871–1919',role:'Teórica marxista · militante socialista polonesa-alemã',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Rosa_Luxemburg.jpg?width=1000',context:'Nascida em Zamość, na então Polônia sob domínio russo, Rosa Luxemburgo cresceu em um ambiente marcado por restrições políticas e antissemitismo. Estudou em Zurique e participou do movimento socialista internacional. Viveu em uma época de industrialização acelerada, expansão dos partidos operários, imperialismo europeu e disputas sobre reforma ou ruptura revolucionária.',works:'Entre seus livros e textos estão Reforma ou Revolução, A Acumulação do Capital, Greve de Massas, Partido e Sindicatos e A Revolução Russa. Sua escrita combina economia política, crítica do imperialismo, análise histórica e defesa da participação democrática das massas.',projects:'Atuou no Partido Social-Democrata da Alemanha e no movimento socialista polonês. Foi uma crítica contundente do militarismo e da Primeira Guerra Mundial, participou da Liga Espartaquista e esteve entre as fundadoras do Partido Comunista da Alemanha. Defendia a ação coletiva de trabalhadores e a liberdade de crítica dentro do movimento socialista.',marks:'Sua oposição à guerra levou à prisão durante parte do conflito. Em 1918, participou da agitação revolucionária alemã e escreveu críticas ao rumo da Revolução Russa, alertando para os riscos à democracia. Foi assassinada em Berlim em janeiro de 1919, durante a repressão ao levante espartaquista.',legacy:'É uma referência do pensamento socialista e marxista, especialmente nas discussões sobre democracia, espontaneidade das massas, organização política e crítica ao capitalismo. Sua defesa da revolução não significava aceitar sem questionamento as decisões de qualquer governo que se declarasse socialista.'},
      {name:'Toussaint Louverture',years:'c. 1743–1803',role:'Líder da Revolução Haitiana · estrategista e governante',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Toussaint_Louverture.jpg?width=1000',context:'Nascido escravizado na colônia francesa de Saint-Domingue, atual Haiti, Toussaint Louverture viveu em uma sociedade baseada na plantation, na escravidão e na exportação de açúcar e café. A Revolução Francesa e as tensões entre pessoas escravizadas, libertas, colonos e autoridades metropolitanas abriram caminho para uma revolta que transformaria o mundo atlântico.',works:'Não deixou um livro teórico único. Cartas, proclamações, decretos e a Constituição de Saint-Domingue de 1801 são fontes fundamentais para estudar suas ideias sobre autonomia, ordem política, trabalho e emancipação. Sua correspondência revela negociações difíceis com França, Espanha, Grã-Bretanha e lideranças locais.',projects:'A partir de 1791, tornou-se uma das principais lideranças militares e políticas da revolução. Mudou de alianças conforme o conflito se desenvolveu, combateu forças coloniais e ajudou a expulsar invasores estrangeiros. Como governador, procurou reconstruir a economia e estabelecer uma administração autônoma, mantendo, porém, um regime de trabalho coercitivo nas plantations.',marks:'A abolição da escravidão foi proclamada na colônia em 1794, e Louverture consolidou grande poder político nos anos seguintes. Em 1801 promulgou uma constituição que ampliava a autonomia local. Napoleão enviou uma expedição para retomar o controle; Louverture foi capturado em 1802 e morreu preso na França em 1803. A independência haitiana foi proclamada em 1804 por outros líderes da revolução.',legacy:'É central para a história da emancipação negra, do anticolonialismo e das revoluções atlânticas. Sua trajetória mostra as tensões entre liberdade, soberania, produção econômica e autoridade política em uma sociedade que tentava sair da escravidão e da guerra.'},
      {name:'Emiliano Zapata',years:'1879–1919',role:'Líder camponês mexicano · defensor da reforma agrária',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Emiliano_Zapata.jpg?width=1000',context:'Nascido em Anenecuilco, no estado mexicano de Morelos, Zapata cresceu em uma região onde comunidades camponesas perdiam terras para grandes fazendas. A longa ditadura de Porfirio Díaz favoreceu a concentração fundiária e limitou a participação política. A defesa das terras comunais tornou-se o centro de sua atuação.',works:'O Plano de Ayala, divulgado em 1911, é o documento político mais associado ao zapatismo. Nele, o movimento rompeu com Francisco Madero e exigiu a restituição de terras tomadas de comunidades, além de propor a expropriação de parte dos grandes latifúndios.',projects:'Organizou o Exército Libertador do Sul e articulou comunidades rurais de Morelos. Sua força política vinha de redes locais, assembleias, lideranças comunitárias e combatentes que reivindicavam autonomia e restituição territorial. O zapatismo não era apenas uma força militar, mas também um movimento social ligado à vida rural.',marks:'Zapata participou da Revolução Mexicana contra Porfirio Díaz e depois entrou em conflito com os governos revolucionários que considerava incapazes de realizar a reforma agrária. Em 1914, forças zapatistas e villistas chegaram à Cidade do México. Zapata foi atraído para uma emboscada e assassinado em 1919.',legacy:'Seu nome permanece ligado à luta pela terra, à autonomia camponesa e à memória da Revolução Mexicana. O lema “Tierra y Libertad” sintetiza reivindicações que continuaram a influenciar movimentos agrários, especialmente no sul do México.'},
      {name:'Harriet Tubman',years:'c. 1822–1913',role:'Abolicionista norte-americana · condutora da Underground Railroad',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Harriet_Tubman_1895.jpg?width=1000',context:'Nascida Araminta Ross em Maryland, Harriet Tubman foi escravizada desde a infância e submetida a trabalhos forçados e violência. Em 1849, fugiu para a Filadélfia. Em vez de permanecer em segurança, retornou repetidas vezes ao sul dos Estados Unidos para ajudar familiares e outras pessoas escravizadas a escapar, em uma época em que leis federais também perseguiam quem oferecia abrigo a fugitivos.',works:'Tubman não deixou uma obra escrita extensa. Sua história é conhecida por testemunhos, entrevistas, biografias, registros militares e relatos de pessoas que ajudou. Esses materiais documentam a rede clandestina conhecida como Underground Railroad e a atuação de mulheres negras no abolicionismo.',projects:'Tornou-se uma das mais conhecidas “condutoras” da Underground Railroad, rede informal de rotas, casas seguras e colaboradores. Durante a Guerra Civil dos Estados Unidos, trabalhou para o Exército da União como enfermeira, cozinheira, batedora e espiã. Também participou de campanhas pelo sufrágio feminino e pela igualdade racial.',marks:'Conduziu diversas viagens de resgate antes da abolição nacional da escravidão em 1865. Em 1863, colaborou com uma operação militar na Carolina do Sul que libertou pessoas escravizadas e reuniu informações estratégicas para as forças da União. Após a guerra, continuou apoiando comunidades negras e causas sociais.',legacy:'É lembrada como símbolo de coragem, organização comunitária e resistência à escravidão. Sua atuação conecta abolicionismo, inteligência militar, direitos das mulheres e luta por cidadania. A imagem heroica não deve apagar o trabalho coletivo das pessoas e redes que tornaram as fugas possíveis.'},
      {name:'Simón Bolívar',years:'1783–1830',role:'Militar e estadista venezuelano · liderança das independências hispano-americanas',image:'https://commons.wikimedia.org/wiki/Special:FilePath/SimonBolivar.jpg?width=1000',context:'Nascido em Caracas em uma família crioula abastada, Bolívar recebeu educação influenciada pelo pensamento iluminista. A crise da monarquia espanhola após a invasão napoleônica abriu espaço para movimentos de independência na América. Bolívar tornou-se uma das figuras centrais das guerras que encerraram o domínio espanhol em grande parte do norte da América do Sul.',works:'Entre seus textos políticos estão o Manifesto de Cartagena, a Carta da Jamaica e o Discurso de Angostura. Neles discutiu independência, república, unidade continental, educação e os desafios de construir instituições estáveis em sociedades marcadas por hierarquias coloniais.',projects:'Liderou campanhas militares na Venezuela, Nova Granada, Quito e Peru. Foi uma figura central na criação da República da Colômbia, conhecida como Grã-Colômbia, que reuniu territórios hoje pertencentes a vários países. Defendeu a integração política regional, embora enfrentasse conflitos entre projetos centralistas e federalistas.',marks:'As campanhas de Boyacá, Carabobo e Ayacucho foram decisivas para a independência de diferentes territórios. A Grã-Colômbia entrou em crise diante de rivalidades regionais, disputas constitucionais e dificuldades de governabilidade. Bolívar morreu em 1830, sem ver consolidado seu projeto de unidade continental.',legacy:'É celebrado como “El Libertador” em vários países sul-americanos e permanece uma referência das independências latino-americanas. Seu legado também envolve debates sobre concentração de poder, autoritarismo, escravidão e os limites de um projeto de unidade conduzido por elites crioulas.'},
      {name:'Zumbi dos Palmares',years:'c. 1655–1695',role:'Líder quilombola brasileiro · símbolo da resistência à escravidão',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Zumbi_dos_palmares.jpg?width=1000',context:'Zumbi viveu no século XVII, quando a escravidão africana sustentava a economia colonial portuguesa. Sua vida está ligada ao Quilombo dos Palmares, conjunto de comunidades autônomas na região da Serra da Barriga, em área hoje pertencente a Alagoas. Parte dos relatos biográficos é posterior e controversa, por isso detalhes de sua infância e formação exigem cautela.',works:'Não há escritos pessoais conhecidos de Zumbi. Sua trajetória é reconstruída a partir de documentos coloniais, correspondências administrativas, relatos de expedições militares e pesquisas históricas sobre Palmares. A memória de Zumbi também aparece em literatura, música, artes visuais e movimentos negros.',projects:'Foi uma liderança política e militar de Palmares, articulando defesa territorial, alianças e resistência às expedições coloniais. Palmares reunia diferentes mocambos e formas de organização social, com atividades agrícolas, comércio, defesa e relações complexas com comunidades vizinhas.',marks:'Zumbi ganhou destaque nas disputas internas e externas de Palmares e recusou um acordo de paz negociado por Ganga Zumba com autoridades coloniais, por considerar insuficientes as garantias oferecidas. Foi morto em 1695, após a destruição de parte da resistência palmarina pelas forças coloniais.',legacy:'Tornou-se uma das principais referências da resistência negra no Brasil e da luta contra o racismo. O 20 de novembro, data associada à sua morte, é celebrado como Dia da Consciência Negra. Palmares deve ser compreendido como uma experiência histórica plural, não apenas como a ação de um único herói.'},
      {name:'Patrice Lumumba',years:'1925–1961',role:'Líder nacionalista congolês · primeiro-ministro do Congo independente',image:'https://commons.wikimedia.org/wiki/Special:FilePath/PatriceLumumba1960.jpg?width=1000',context:'Nascido no Congo sob domínio belga, Patrice Émery Lumumba trabalhou como funcionário e se envolveu com associações e debates políticos em uma sociedade submetida à exploração colonial. Defendeu a independência e a construção de um Estado congolês unido, em um contexto de rivalidades regionais, interesses minerais e interferência internacional durante a Guerra Fria.',works:'Seus discursos, cartas e pronunciamentos são fontes centrais para compreender seu nacionalismo e sua visão de soberania. O discurso pronunciado na cerimônia de independência, em 30 de junho de 1960, contestou a narrativa colonial de que a liberdade teria sido simplesmente concedida pela Bélgica.',projects:'Fundou o Movimento Nacional Congolês (MNC), organização que defendia a unidade nacional para além das divisões regionais. Após a independência, tornou-se o primeiro-ministro do Congo. Procurou preservar a integridade territorial do país durante a crise de secessão de Katanga e buscou apoio internacional para enfrentar a ruptura política e militar.',marks:'A independência foi proclamada em 1960, mas o novo Estado enfrentou motins, intervenção belga, secessão de Katanga e disputa entre lideranças congolesas. Lumumba foi afastado do cargo, preso e assassinado em janeiro de 1961, com participação de adversários congoleses e envolvimento de autoridades belgas; documentos posteriores também revelaram planos e responsabilidades de potências estrangeiras.',legacy:'É uma figura central do pan-africanismo e das lutas anticoloniais, lembrado por defender soberania e unidade congolesas. Seu assassinato tornou-se símbolo dos limites impostos à descolonização por interesses econômicos e geopolíticos. Seu projeto político e as decisões tomadas durante a crise continuam sendo objeto de debate histórico.'},
      {name:'Thomas Sankara',years:'1949–1987',role:'Militar e revolucionário burquinabê · presidente e pan-africanista',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Thomas_Sankara_photo.png?width=1000',context:'Nascido em Yako, na então colônia francesa do Alto Volta, Thomas Sankara formou-se como oficial militar e aproximou-se de ideias marxistas, anti-imperialistas e pan-africanistas. Assumiu o governo em 1983, aos 33 anos, em um país marcado por pobreza, dependência externa e estruturas herdadas do colonialismo.',works:'Seus discursos e entrevistas são referências para estudar sua visão política. Defendeu a autossuficiência, a mobilização popular, a crítica à dívida externa e a emancipação das mulheres. Suas intervenções em fóruns internacionais, incluindo a Organização da Unidade Africana, tornaram-se especialmente conhecidas.',projects:'Como presidente, liderou a chamada Revolução Democrática e Popular. O governo promoveu campanhas de vacinação, alfabetização, plantio de árvores, construção de infraestrutura e incentivo à produção local. Também adotou medidas para ampliar a participação feminina e combater práticas discriminatórias, embora o processo tenha sido conduzido por um regime revolucionário com restrições políticas.',marks:'Em 1984, o país deixou o nome colonial Alto Volta e passou a chamar-se Burkina Faso, “terra das pessoas íntegras”. O governo realizou campanhas sociais ambiciosas e buscou reduzir a dependência econômica. Sankara foi assassinado em 15 de outubro de 1987, em um golpe liderado por antigos aliados, entre eles Blaise Compaoré.',legacy:'Permanece uma referência para setores da esquerda africana, do pan-africanismo e dos movimentos contra o neocolonialismo. Sua experiência também exige análise crítica dos métodos de governo, das restrições a opositores e dos conflitos internos da revolução. O alcance real das reformas e suas contradições são parte essencial de sua história.'},
      {name:'Malcolm X',years:'1925–1965',role:'Ativista afro-americano · orador e defensor da autodeterminação negra',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Malcolm-x.jpg?width=1000',context:'Nascido Malcolm Little em Omaha, nos Estados Unidos, cresceu em meio ao racismo, à violência supremacista e à instabilidade familiar. Após passar pela prisão, aproximou-se da Nation of Islam e adotou o nome Malcolm X. Tornou-se um dos oradores mais conhecidos do movimento negro, defendendo orgulho racial, autonomia econômica e autodefesa diante da violência racista.',works:'Sua autobiografia, escrita com Alex Haley e publicada após sua morte, tornou-se um clássico. Discursos como The Ballot or the Bullet e entrevistas registram a evolução de suas ideias sobre nacionalismo negro, direitos humanos, religião e política internacional.',projects:'Foi porta-voz nacional da Nation of Islam, mas rompeu com a organização em 1964. Fundou a Muslim Mosque, Inc. e a Organization of Afro-American Unity, buscando ampliar a articulação internacional da luta negra e aproximá-la de movimentos anticoloniais e de direitos humanos.',marks:'A peregrinação a Meca, em 1964, ampliou sua visão sobre as relações raciais e o mundo muçulmano, sem apagar sua crítica ao racismo estrutural dos Estados Unidos. Passou a enquadrar a questão negra também como uma questão de direitos humanos internacionais. Foi assassinado em Nova York em fevereiro de 1965.',legacy:'Sua trajetória mostra mudanças e tensões dentro do movimento negro: da separação racial e nacionalismo negro a uma perspectiva internacionalista mais ampla. Seu pensamento influenciou movimentos de libertação, debates sobre identidade, autodefesa, racismo e dignidade.'},
      {name:'Angela Davis',years:'1944–',role:'Filósofa, professora e ativista norte-americana · feminismo negro e abolicionismo penal',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Angela_Davis_in_a_half-length_portrait_by_Bernard_Gotfryd.jpg?width=1000',context:'Nascida em Birmingham, Alabama, Angela Yvonne Davis cresceu em uma cidade marcada pela segregação racial e pela violência de grupos supremacistas. Estudou filosofia e aproximou-se de movimentos pelos direitos civis, do marxismo e do feminismo negro. Sua atuação intelectual e política relaciona racismo, classe, gênero, encarceramento e poder estatal.',works:'Entre seus livros mais conhecidos estão Mulheres, Raça e Classe, Mulheres, Cultura e Política, Are Prisons Obsolete? e Abolition Democracy. Sua produção combina filosofia, história, crítica social e análise dos sistemas penal e prisional.',projects:'Participou de organizações e redes de luta antirracista e socialista. Em 1970, foi presa e acusada em um processo relacionado a uma tentativa de fuga armada em um tribunal da Califórnia; após julgamento, foi absolvida em 1972. A campanha internacional pela sua libertação tornou-se um marco. Mais tarde, ajudou a fundar a Critical Resistance, organização que questiona o complexo industrial-prisional.',marks:'Sua demissão da Universidade da Califórnia em Los Angeles, em 1969, por sua filiação ao Partido Comunista, gerou controvérsia pública. A prisão e o julgamento mobilizaram solidariedade internacional. Ao longo das décadas seguintes, Davis desenvolveu uma crítica influente ao encarceramento em massa e às relações entre prisões, racismo e desigualdade.',legacy:'É uma das principais intelectuais do feminismo negro e do movimento abolicionista penal contemporâneo. Sua obra questiona soluções baseadas exclusivamente em punição e propõe pensar formas de segurança e justiça social que enfrentem as causas estruturais da violência. Suas posições políticas também são debatidas e devem ser estudadas em seus contextos históricos.'},
      {name:'Luiz Inácio Lula da Silva',years:'1945–',role:'Liderança sindical e política brasileira · presidente da República',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Foto_oficial_de_Luiz_In%C3%A1cio_Lula_da_Silva_(rosto).jpg?width=1000',context:'Metalúrgico pernambucano que migrou ainda criança para São Paulo, Lula entrou no movimento sindical durante a ditadura militar. Ganhou projeção nacional como liderança dos trabalhadores metalúrgicos do ABC paulista, em um período de arrocho salarial, repressão e reorganização da sociedade civil pela redemocratização.',works:'Sua trajetória é documentada por discursos, entrevistas, pronunciamentos, documentos sindicais e partidários. Também foi tema de biografias, documentários e estudos sobre o novo sindicalismo, a formação do Partido dos Trabalhadores e a política brasileira contemporânea.',projects:'Foi presidente do Sindicato dos Metalúrgicos de São Bernardo do Campo e Diadema, participou da fundação do Partido dos Trabalhadores em 1980 e da Central Única dos Trabalhadores em 1983. Atuou na campanha Diretas Já e disputou eleições presidenciais antes de vencer em 2002.',marks:'As greves do ABC no fim dos anos 1970 desafiaram a legislação sindical e a repressão da ditadura. Lula exerceu a Presidência da República entre 2003 e 2010 e voltou ao cargo em 2023. Seus governos foram marcados por políticas sociais, crescimento econômico em parte do período, controvérsias, investigações e disputas políticas.',legacy:'Sua atuação é central para estudar o sindicalismo, a redemocratização e a política brasileira recente. Sua trajetória e seus governos recebem avaliações distintas e devem ser examinados com fontes plurais. Nesta seção, aparece como liderança sindical e política ligada a transformações institucionais, não como revolucionário armado no mesmo sentido de outras figuras aqui apresentadas.'}
    ]
  }
}

const artistArtworkGallery = {
  'Leonardo da Vinci': [
    {title:'Mona Lisa',year:'c. 1503–1519',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg?width=1200'},
    {title:'A Última Ceia',year:'c. 1495–1498',image:'https://commons.wikimedia.org/wiki/Special:FilePath/The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg?width=1200'},
    {title:'Homem Vitruviano',year:'c. 1490',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Da_Vinci_Vitruve_Luc_Viatour.jpg?width=1000'}
  ],
  'Frida Kahlo': [
    {title:'As Duas Fridas',year:'1939',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Las_dos_Fridas.jpg?width=1200'},
    {title:'A Coluna Partida',year:'1944',image:'https://commons.wikimedia.org/wiki/Special:FilePath/La_columna_rota.jpg?width=1000'},
    {title:'Autorretrato com Colar de Espinhos',year:'1940',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Self-Portrait_with_Thorn_Necklace_and_Hummingbird.jpg?width=1000'}
  ],
  'Vincent van Gogh': [
    {title:'A Noite Estrelada',year:'1889',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg?width=1200'},
    {title:'Os Girassóis',year:'1888',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Vincent_van_Gogh_-_Sunflowers_-_VGM_F458.jpg?width=1000'},
    {title:'Quarto em Arles',year:'1888',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Vincent_van_Gogh_-_Bedroom_in_Arles_-_Google_Art_Project.jpg?width=1000'}
  ],
  'Tarsila do Amaral': [
    {title:'Abaporu',year:'1928',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Abaporu.jpg?width=1200'},
    {title:'A Negra',year:'1923',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Tarsila_do_Amaral_-_A_Negra.jpg?width=1000'},
    {title:'Operários',year:'1933',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Operarios.jpg?width=1000'}
  ]
}

const topicVisuals = {
  'Mitologia grega': 'https://commons.wikimedia.org/wiki/Special:FilePath/Parthenon_from_west.jpg?width=1400',
  'Mitologia nórdica': 'https://commons.wikimedia.org/wiki/Special:FilePath/Yggdrasil.jpg?width=1400',
  'Mitologia egípcia': 'https://commons.wikimedia.org/wiki/Special:FilePath/Book_of_the_Dead_of_Ani.jpg?width=1400',
  'Mitologia romana': 'https://commons.wikimedia.org/wiki/Special:FilePath/Aeneas_fleeing_Troy_by_Federico_Barocci.jpg?width=1400',
  'Mitologia japonesa': 'https://commons.wikimedia.org/wiki/Special:FilePath/Amaterasu_emerging_from_the_cave.jpg?width=1400',
  'Astrologia': 'https://commons.wikimedia.org/wiki/Special:FilePath/Cellarius_ptolemaic_systemFXD.jpg?width=1400',
  'Zodíaco e os 12 signos': 'https://commons.wikimedia.org/wiki/Special:FilePath/Dendera.Zodiak.jpg?width=1400',
  'Planetas e seus significados': 'https://commons.wikimedia.org/wiki/Special:FilePath/Solar_System.jpg?width=1400',
  'Casas astrológicas': 'https://commons.wikimedia.org/wiki/Special:FilePath/Cellarius_ptolemaic_systemFXD.jpg?width=1400',
  'Aspectos planetários': 'https://commons.wikimedia.org/wiki/Special:FilePath/Celestial_globe.jpg?width=1400',
  'Como interpretar um mapa astral': 'https://commons.wikimedia.org/wiki/Special:FilePath/Cellarius_ptolemaic_systemFXD.jpg?width=1400',
  'História da astrologia': 'https://commons.wikimedia.org/wiki/Special:FilePath/MulApin-BritishMuseum.jpg?width=1400',
  'Astrologias pelo mundo': 'https://commons.wikimedia.org/wiki/Special:FilePath/Dendera.Zodiak.jpg?width=1400',
  'Constelações': 'https://commons.wikimedia.org/wiki/Special:FilePath/Orion_constellation_Hevelius.jpg?width=1400',
  'Lua e ciclos': 'https://commons.wikimedia.org/wiki/Special:FilePath/FullMoon2010.jpg?width=1400',
  'Mitologias indígenas': 'https://commons.wikimedia.org/wiki/Special:FilePath/Machu_Picchu%2C_Peru.jpg?width=1400',
  'Cristianismo': 'https://commons.wikimedia.org/wiki/Special:FilePath/Christ_Pantocrator_Sinai.jpg?width=1400',
  'Islamismo': 'https://commons.wikimedia.org/wiki/Special:FilePath/Islamic_calligraphy_Bismillah.jpg?width=1400',
  'Hinduísmo': 'https://commons.wikimedia.org/wiki/Special:FilePath/Vishnu_Lakshmi_Garuda.jpg?width=1400',
  'Budismo': 'https://commons.wikimedia.org/wiki/Special:FilePath/Gandhara_Buddha_(tnm).jpg?width=1400',
  'Judaísmo': 'https://commons.wikimedia.org/wiki/Special:FilePath/Menorah.svg?width=1400',
  'Religiões africanas': 'https://commons.wikimedia.org/wiki/Special:FilePath/Yoruba_Orisha_shrine.jpg?width=1400',
  'Filósofos': 'https://commons.wikimedia.org/wiki/Special:FilePath/Raphael%20School%20of%20Athens.jpg?width=1400',
  'Cientistas': 'https://commons.wikimedia.org/wiki/Special:FilePath/Galileo_Galilei_1609.jpg?width=1400',
  'Artistas': 'https://commons.wikimedia.org/wiki/Special:FilePath/Rembrandt_self_portrait.jpg?width=1400',
  'Líderes históricos': 'https://commons.wikimedia.org/wiki/Special:FilePath/Napoleon_Bonaparte.jpg?width=1400',
  'Escritores': 'https://commons.wikimedia.org/wiki/Special:FilePath/Victor_Hugo.jpg?width=1400',
  'Revolucionários': 'https://commons.wikimedia.org/wiki/Special:FilePath/Liberty_Leading_the_People.jpg?width=1400',
  'Astronomia': 'https://commons.wikimedia.org/wiki/Special:FilePath/Carina_Nebula.jpg?width=1400',
  'Biologia': 'https://commons.wikimedia.org/wiki/Special:FilePath/Charles_Darwin_seated.jpg?width=1400',
  'Física': 'https://commons.wikimedia.org/wiki/Special:FilePath/Einstein_1921_by_F_Schmutzer.jpg?width=1400',
  'Química': 'https://commons.wikimedia.org/wiki/Special:FilePath/Periodic_table_large.svg',
  'Psicologia': 'https://commons.wikimedia.org/wiki/Special:FilePath/Sigmund_Freud_LIFE.jpg?width=1400',
  'Evolução': 'https://commons.wikimedia.org/wiki/Special:FilePath/Charles_Darwin_by_Julia_Margaret_Cameron.jpg?width=1400',
  'Antiguidade': 'https://commons.wikimedia.org/wiki/Special:FilePath/Ancient_Agora_of_Athens.jpg?width=1400',
  'Idade Média': 'https://commons.wikimedia.org/wiki/Special:FilePath/Hagia_Sophia_Inside.jpg?width=1400',
  'Idade Moderna': 'https://commons.wikimedia.org/wiki/Special:FilePath/Palace_of_Versailles.jpg?width=1400',
  'Idade Contemporânea': 'https://commons.wikimedia.org/wiki/Special:FilePath/Industrial_Revolution.jpg?width=1400',
  'Civilizações antigas': 'https://commons.wikimedia.org/wiki/Special:FilePath/Pyramids_of_Giza.jpg?width=1400',
  'Revoluções': 'https://commons.wikimedia.org/wiki/Special:FilePath/Liberty_Leading_the_People.jpg?width=1400'
}


// Imagens nórdicas: miniaturas do Wikimedia Commons para reduzir peso e tempo de resposta.
const norseCommonsImage = (file, width = 900) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`

// Atlas egípcio: a estrutura editorial acompanha a página grega, mas preserva
// as diferentes teologias locais (Heliópolis, Hermópolis e Mênfis).
const egyptImage = (file, width = 1000) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`
const egyptCharacters = [
 {id:'atum',name:'Atum',image:egyptImage('God Atum.png'),imageAlt:'Atum, divindade criadora de Heliópolis.',epithet:'Aquele que veio a existir por si',type:'DEUS CRIADOR',parents:[],attributes:'Criação, origem e totalidade.',origin:'Surge das águas primordiais de Nun na cosmogonia heliopolitana.',description:'Atum inicia a Enéada de Heliópolis. Dele procedem Shu e Tefnut, inaugurando uma genealogia que organiza céu, terra e as gerações divinas.',relatedEvents:['O surgimento de Atum']},
 {id:'shu',name:'Shu',image:egyptImage('Shu Egyptian God.jpg'),imageAlt:'Shu separando o céu da terra.',epithet:'O sopro que sustenta o céu',type:'DEUS DO AR',parents:['atum'],attributes:'Ar, espaço e separação cósmica.',origin:'Filho de Atum e irmão-consorte de Tefnut.',description:'Shu representa o ar e separa Nut, o céu, de Geb, a terra, permitindo que o mundo habitável exista.',relatedEvents:['A separação do céu e da terra']},
 {id:'tefnut',name:'Tefnut',image:egyptImage('Tefnut.svg'),imageAlt:'Tefnut, deusa da umidade.',epithet:'A força da umidade',type:'DEUSA',parents:['atum'],attributes:'Umidade, orvalho e equilíbrio natural.',origin:'Filha de Atum e irmã-consorte de Shu.',description:'Tefnut integra a primeira geração da Enéada e, com Shu, gera Geb e Nut.',relatedEvents:['A primeira geração divina']},
 {id:'geb',name:'Geb',image:egyptImage('Geb and Nut02.jpg'),imageAlt:'Geb e Nut na iconografia egípcia.',epithet:'A terra sob os pés dos vivos',type:'DEUS DA TERRA',parents:['shu','tefnut'],attributes:'Terra, fertilidade e realeza.',origin:'Filho de Shu e Tefnut; irmão e consorte de Nut.',description:'Geb personifica a terra. Sua separação de Nut estabelece a distinção entre o domínio terrestre e o céu.',relatedEvents:['A separação do céu e da terra']},
 {id:'nut',name:'Nut',image:egyptImage('Nut_swallows_the_sun.jpg'),imageAlt:'Nut arqueada sobre a terra, recebendo o Sol.',epithet:'O céu que renasce a cada dia',type:'DEUSA DO CÉU',parents:['shu','tefnut'],attributes:'Céu, estrelas, ciclos solares e renascimento.',origin:'Filha de Shu e Tefnut; irmã e consorte de Geb.',description:'Nut envolve o mundo como abóbada celeste e, em imagens funerárias, recebe o Sol durante a noite para devolvê-lo ao amanhecer.',relatedEvents:['O nascimento dos filhos de Nut','A viagem noturna de Rá']},
 {id:'osiris',name:'Osíris',image:egyptImage('Bronze statue of Osiris, Egypt, 1000-400 BCE Wellcome L0058405.jpg'),imageAlt:'Representação de Osíris com os atributos reais.',epithet:'Senhor da renovação e do além',type:'DEUS',parents:['geb','nut'],attributes:'Morte, regeneração, fertilidade e realeza funerária.',origin:'Filho de Geb e Nut; irmão e consorte de Ísis.',description:'Osíris é morto por Seth e passa a governar o mundo dos mortos após sua recomposição por Ísis e seus aliados. Seu mito associa renovação, legitimidade e continuidade.',relatedEvents:['O reinado de Osíris','A morte e recomposição de Osíris']},
 {id:'isis',name:'Ísis',image:egyptImage('Isis suckling Horus.png'),imageAlt:'Ísis com o trono sobre a cabeça.',epithet:'A grande maga e protetora',type:'DEUSA',parents:['geb','nut'],attributes:'Magia, proteção, maternidade e realeza.',origin:'Filha de Geb e Nut; irmã e consorte de Osíris.',description:'Ísis procura e recompõe Osíris, protege Hórus ainda criança e assegura a continuidade da linhagem real. Sua imagem e culto ganharam enorme difusão no mundo antigo.',relatedEvents:['A busca de Ísis','O nascimento e proteção de Hórus']},
 {id:'seth',name:'Seth',image:egyptImage('Set.svg'),imageAlt:'Seth, deus associado à força e ao deserto.',epithet:'A força indomável do deserto',type:'DEUS',parents:['geb','nut'],attributes:'Deserto, tempestade, força e conflito.',origin:'Filho de Geb e Nut; irmão de Osíris, Ísis e Néftis.',description:'Seth ocupa posições ambivalentes: antagonista de Osíris e Hórus em certos ciclos, mas também defensor de Rá contra Apófis em outras tradições.',relatedEvents:['O conflito entre Osíris e Seth','A disputa pelo trono']},
 {id:'nephthys',name:'Néftis',image:egyptImage('Egyptian - Statue of Nephthys - Walters 22255.jpg'),imageAlt:'Néftis com seu hieróglifo característico.',epithet:'A senhora da casa e dos ritos funerários',type:'DEUSA',parents:['geb','nut'],attributes:'Luto, proteção funerária e passagem.',origin:'Filha de Geb e Nut; irmã de Ísis, Osíris e Seth.',description:'Néftis acompanha Ísis nos ritos de luto e proteção de Osíris. Sua presença é importante nos textos e imagens funerárias.',relatedEvents:['A morte e recomposição de Osíris']},
 {id:'horus',name:'Hórus',image:egyptImage('Temple of Edfu, Statue of Horus, Egypt.jpg'),imageAlt:'Hórus representado como falcão.',epithet:'O herdeiro do trono',type:'DEUS',parents:['osiris','isis'],attributes:'Céu, realeza, proteção e legitimidade.',origin:'Filho de Osíris e Ísis.',description:'Hórus cresce sob a proteção de Ísis e disputa com Seth a sucessão de Osíris. O faraó vivo era associado a Hórus em ideologias reais.',relatedEvents:['A infância de Hórus','A disputa entre Hórus e Seth']},
 {id:'anubis',name:'Anúbis',image:egyptImage('The statue Anubis Egypt.jpg'),imageAlt:'Anúbis atendendo uma múmia em pintura funerária.',epithet:'O guardião dos ritos funerários',type:'DEUS FUNERÁRIO',parents:[],attributes:'Embalsamamento, necrópoles e proteção dos mortos.',origin:'Genealogia variável: em algumas tradições é filho de Néftis e Osíris; em outras, sua origem difere.',description:'Anúbis preside práticas de embalsamamento e acompanha o morto em representações da pesagem do coração. Sua filiação não é uniforme nas fontes.',relatedEvents:['O embalsamamento de Osíris','A pesagem do coração']},
 {id:'thoth',name:'Thoth',image:egyptImage('Djehuty - A740876.jpg'),imageAlt:'Thoth com cabeça de íbis.',epithet:'O escriba dos deuses',type:'DEUS DA SABEDORIA',parents:[],attributes:'Escrita, cálculo, conhecimento e mediação.',origin:'Possui diferentes origens conforme a cosmogonia; associado a Hermópolis.',description:'Thoth registra decisões divinas, mede o tempo e participa de narrativas sobre a ordem cósmica e o julgamento dos mortos.',relatedEvents:['Os dias epagômenos','A pesagem do coração']},
 {id:'maat',name:'Maat',image:egyptImage('Goddess Maat.jpg'),imageAlt:'Maat com a pena de avestruz.',epithet:'A medida da ordem',type:'DEUSA E PRINCÍPIO CÓSMICO',parents:[],attributes:'Verdade, justiça, equilíbrio e ordem.',origin:'Princípio central da religião egípcia, personificado como deusa; genealogias variam.',description:'Maat representa a ordem correta do cosmos e da vida social. Na iconografia funerária, seu princípio é evocado na avaliação do coração.',relatedEvents:['A afirmação de maat','A pesagem do coração']},
 {id:'ptah',name:'Ptah',image:egyptImage('Ptah.svg'),imageAlt:'Ptah envolto em manto e segurando o cetro composto.',epithet:'O criador pelo pensamento e pela palavra',type:'DEUS CRIADOR',parents:[],attributes:'Criação, artesãos, arquitetura e ofícios.',origin:'Divindade central da teologia de Mênfis; não pertence à genealogia heliopolitana padrão.',description:'Na teologia menfita, Ptah concebe o mundo no coração e o realiza pela palavra. Sua cosmogonia é distinta da narrativa de Atum.',relatedEvents:['A criação pela palavra de Ptah']},
 {id:'ra',name:'Rá',image:egyptImage('Ra-Horakhty.svg'),imageAlt:'Rá-Horakhty, forma solar da divindade.',epithet:'O Sol que renova o mundo',type:'DEUS SOLAR',parents:[],attributes:'Sol, criação, soberania e ciclo diário.',origin:'Criador em diferentes tradições; associado e fundido a outras divindades, como Atum e Amon.',description:'Rá atravessa o céu durante o dia e o mundo subterrâneo à noite. Sua viagem sustenta a renovação diária e envolve o confronto com Apófis.',relatedEvents:['A viagem solar de Rá','A batalha contra Apófis']},
 {id:'hathor',name:'Hathor',image:egyptImage('Hathor - Walters 571425 - Right.jpg'),imageAlt:'Hathor com chifres bovinos e disco solar.',epithet:'A senhora da alegria e da música',type:'DEUSA',parents:[],attributes:'Música, amor, maternidade, céu e proteção.',origin:'Identificações e relações genealógicas variam entre centros de culto e períodos.',description:'Hathor é uma das divindades mais difundidas do Egito. Pode surgir como mãe, consorte, protetora solar e senhora da alegria.',relatedEvents:['A manifestação de Hathor']},
 {id:'sobek',name:'Sobek',image:egyptImage('Sobek.svg'),imageAlt:'Sobek representado com cabeça de crocodilo.',epithet:'A potência das águas',type:'DEUS',parents:[],attributes:'Nilo, fertilidade, força e proteção.',origin:'Cultuado especialmente no Faium e em centros associados ao Nilo; genealogias locais variam.',description:'Sobek reúne a força perigosa e fecunda do crocodilo. Seu culto relacionava proteção, água e prosperidade.',relatedEvents:['A força sagrada do Nilo']},
 {id:'khnum',name:'Khnum',image:egyptImage('Khnum.svg'),imageAlt:'Khnum com cabeça de carneiro.',epithet:'O oleiro da vida',type:'DEUS CRIADOR',parents:[],attributes:'Criação, modelagem do corpo e nascente do Nilo.',origin:'Divindade cultuada em Elefantina e Esna, com teologias locais próprias.',description:'Khnum é representado moldando corpos em uma roda de oleiro. Em tradições locais, participa da criação dos seres humanos e da manutenção da vida.',relatedEvents:['Khnum molda a humanidade']},
 {id:'amon',name:'Amon',image:egyptImage('Amun.svg'),imageAlt:'Amon com coroa de plumas.',epithet:'O oculto que se torna soberano',type:'DEUS',parents:[],attributes:'Poder invisível, soberania e realeza.',origin:'Divindade tebana que, em certos períodos, foi associada a Rá como Amon-Rá.',description:'Amon ganhou centralidade política e religiosa a partir de Tebas. Sua associação com Rá expressa a integração de tradições divinas distintas.',relatedEvents:['A ascensão de Amon-Rá']},
 {id:'nun',name:'Nun',image:egyptImage('Nun.svg'),imageAlt:'Nun, personificação das águas primordiais.',epithet:'As águas anteriores à criação',type:'FORÇA PRIMORDIAL',parents:[],attributes:'Potencialidade, águas e origem cósmica.',origin:'Uma das forças primordiais das cosmogonias egípcias.',description:'Nun representa o estado aquático primordial de onde o mundo organizado emerge em diversas tradições egípcias.',relatedEvents:['As águas primordiais de Nun']},
 {id:'naunet',name:'Naunet',image:egyptImage('Naunet.svg'),imageAlt:'Naunet, contraparte feminina de Nun.',epithet:'A profundidade primordial',type:'FORÇA PRIMORDIAL',parents:[],attributes:'Águas primordiais e potencialidade.',origin:'Par de Nun na Ogdóade de Hermópolis.',description:'Naunet integra a Ogdóade hermopolitana, conjunto de quatro pares de forças primordiais.',relatedEvents:['A Ogdóade de Hermópolis']},
 {id:'heh',name:'Heh',image:egyptImage('Heh.svg'),imageAlt:'Heh, força primordial associada à infinitude.',epithet:'A infinitude',type:'FORÇA PRIMORDIAL',parents:[],attributes:'Eternidade, duração e infinitude.',origin:'Um dos pares da Ogdóade de Hermópolis.',description:'Heh representa a duração sem limite e participa da organização simbólica do estado anterior à criação.',relatedEvents:['A Ogdóade de Hermópolis']},
 {id:'hauhet',name:'Hauhet',image:egyptImage('Hehet.svg'),imageAlt:'Hauhet, contraparte feminina de Heh.',epithet:'A eternidade sem fronteiras',type:'FORÇA PRIMORDIAL',parents:[],attributes:'Infinitude e duração.',origin:'Contraparte feminina de Heh na Ogdóade.',description:'Hauhet compõe com Heh um dos quatro pares de forças primordiais de Hermópolis.',relatedEvents:['A Ogdóade de Hermópolis']},
 {id:'kek',name:'Kek',image:egyptImage('Kek.svg'),imageAlt:'Kek, força primordial da escuridão.',epithet:'A escuridão primordial',type:'FORÇA PRIMORDIAL',parents:[],attributes:'Escuridão e ausência de luz.',origin:'Um dos pares da Ogdóade de Hermópolis.',description:'Kek personifica a escuridão anterior à organização do mundo.',relatedEvents:['A Ogdóade de Hermópolis']},
 {id:'kauket',name:'Kauket',image:egyptImage('Kauket.svg'),imageAlt:'Kauket, contraparte feminina de Kek.',epithet:'A noite primordial',type:'FORÇA PRIMORDIAL',parents:[],attributes:'Escuridão e noite primordial.',origin:'Contraparte feminina de Kek na Ogdóade.',description:'Kauket integra o par que expressa a escuridão primordial na teologia hermopolitana.',relatedEvents:['A Ogdóade de Hermópolis']},
 {id:'amunet',name:'Amunet',image:egyptImage('Amunet.svg'),imageAlt:'Amunet, força feminina da Ogdóade.',epithet:'A presença oculta',type:'FORÇA PRIMORDIAL',parents:[],attributes:'Ocultamento e potencialidade.',origin:'Contraparte feminina de Amun em versões da Ogdóade.',description:'Amunet integra uma das versões da Ogdóade hermopolitana; sua relação com Amon muda conforme a época e o centro de culto.',relatedEvents:['A Ogdóade de Hermópolis']},
 {id:'apophis',name:'Apófis',image:egyptImage('Apep (Teriomorfo).png'),imageAlt:'Apófis, serpente que ameaça a viagem solar.',epithet:'A força que ameaça o ciclo solar',type:'SER PRIMORDIAL DO CAOS',parents:[],attributes:'Caos, ruptura e oposição à renovação.',origin:'Serpente do caos nas narrativas da viagem noturna de Rá.',description:'Apófis tenta impedir a travessia da barca solar e desfazer a ordem cósmica. Sua ameaça retorna a cada noite.',relatedEvents:['Rá enfrenta Apófis']}
]
const egyptGenerations = [
 {title:'A ENÉADA DE HELIÓPOLIS · ORIGEM',ids:['atum']},
 {title:'AR E UMIDADE',ids:['shu','tefnut']},
 {title:'TERRA E CÉU',ids:['geb','nut']},
 {title:'OS QUATRO FILHOS DE GEB E NUT',ids:['osiris','isis','seth','nephthys']},
 {title:'A LINHAGEM DE OSÍRIS',ids:['horus']}
]
const egyptEvents = [
 {id:'nun',period:'COSMOGONIA',title:'As águas primordiais de Nun',subtitle:'Antes da forma, o oceano sem limites',location:'O estado primordial do cosmos',image:egyptImage('Nun_and_the_cosmic_egg.jpg',1300),imageAlt:'Representação das águas primordiais e da criação egípcia.',characters:['atum','ra','ptah'],description:'Diferentes centros religiosos imaginaram a origem do mundo de maneiras próprias. As águas de Nun aparecem como estado primordial em diversas cosmogonias.',sections:[{title:'O estado anterior à criação',content:'Nun representa a extensão aquática primordial, anterior à organização do mundo. Não é simplesmente um oceano geográfico, mas uma condição cósmica de potencialidade.'},{title:'Tradições diferentes',content:'Heliópolis associa a criação a Atum; Mênfis destaca Ptah; Hermópolis organiza a origem por meio de oito forças primordiais. Essas narrativas coexistiram.'}],detail:'As cosmogonias egípcias não formam uma única sequência universal.',source:'https://www.metmuseum.org/exhibitions/divine-egypt/inside-the-exhibition'},
 {id:'atum',period:'HELIOPOLIS',title:'O surgimento de Atum',subtitle:'A primeira manifestação criadora',location:'Heliópolis · Iunu',image:egyptImage('Atum_creating_Shu_and_Tefnut.jpg',1300),imageAlt:'Atum e o início da genealogia heliopolitana.',characters:['atum','shu','tefnut'],description:'Atum emerge do estado primordial e inicia a linhagem divina que dará forma ao cosmos.',sections:[{title:'A origem por si mesmo',content:'Na tradição heliopolitana, Atum surge por si e inaugura o processo de criação.'},{title:'A primeira geração',content:'De Atum procedem Shu e Tefnut, associados ao ar e à umidade.'}],detail:'A narrativa é uma teologia local, não a única explicação egípcia da criação.',source:'https://www.ucl.ac.uk/museums-static/digitalegypt/religion/deitiescreation.html'},
 {id:'ptah',period:'MÊNFIS',title:'Ptah cria pela palavra',subtitle:'O mundo concebido no coração',location:'Mênfis',image:egyptImage('Memphis_Stela_of_Shabaqo.jpg',1300),imageAlt:'Estela de Shabaka, associada à teologia menfita.',characters:['ptah'],description:'A teologia menfita apresenta Ptah como criador que concebe as coisas no pensamento e as realiza pela palavra.',sections:[{title:'Pensamento e fala',content:'O coração concebe e a língua pronuncia. A criação é apresentada como uma ação intelectual e verbal.'},{title:'Uma teologia própria',content:'A tradição de Mênfis organiza o poder criador de modo distinto da genealogia de Atum.'}],detail:'A chamada Pedra de Shabaka preserva uma versão importante dessa teologia.',source:'https://www.metmuseum.org/exhibitions/divine-egypt/inside-the-exhibition'},
 {id:'shu-nut',period:'COSMOGONIA',title:'Shu separa o céu da terra',subtitle:'O espaço entre Geb e Nut',location:'O cosmos organizado',image:egyptImage('Shu separating Geb and Nut.svg',1300),imageAlt:'Shu ergue Nut acima de Geb.',characters:['shu','tefnut','geb','nut'],description:'A separação de Nut e Geb estabelece o espaço no qual a vida e os ciclos cósmicos podem acontecer.',sections:[{title:'A separação',content:'Shu sustenta Nut e mantém o céu afastado de Geb, que permanece abaixo como terra.'},{title:'A estrutura do mundo',content:'A imagem tornou-se uma das representações mais reconhecíveis da cosmogonia egípcia.'}],detail:'As imagens variam, mas a separação do céu e da terra é um tema recorrente.',source:'https://www.ucl.ac.uk/museums-static/digitalegypt/religion/deitiescreation.html'},
 {id:'nut-children',period:'ENÉADA',title:'Os filhos de Nut',subtitle:'Quatro divindades e novos destinos',location:'A genealogia de Heliópolis',image:egyptImage('Geb_Nut_and_children.jpg',1300),imageAlt:'Nut e a geração de Osíris, Ísis, Seth e Néftis.',characters:['geb','nut','osiris','isis','seth','nephthys'],description:'Geb e Nut são pais de Osíris, Ísis, Seth e Néftis, que protagonizam ciclos fundamentais da religião egípcia.',sections:[{title:'A geração seguinte',content:'Os quatro irmãos compõem a geração central da Enéada e dão origem a narrativas sobre realeza, morte e sucessão.'},{title:'Família e cosmos',content:'A genealogia divina também oferece uma linguagem para pensar legitimidade e continuidade.'}],detail:'A ordem dos nascimentos e as relações variam em versões e fontes.',source:'https://www.glencairnmuseum.org/newsletter/2021/7/13/ancient-egyptian-creation-myths-from-watery-chaos-to-cosmic-egg'},
 {id:'osiris-reign',period:'CICLO OSIRIANO',title:'O reinado de Osíris',subtitle:'O soberano que ensina e ordena',location:'Egito mítico',image:egyptImage('Osiris_on_throne.jpg',1300),imageAlt:'Osíris entronizado como soberano do além.',characters:['osiris','isis','seth','nephthys'],description:'Osíris é lembrado como rei justo, associado à fertilidade, à renovação e à ordem civilizadora.',sections:[{title:'O rei benéfico',content:'Osíris aparece como soberano que organiza a vida e estabelece uma ordem que será ameaçada por Seth.'},{title:'O conflito se aproxima',content:'A tradição prepara a ruptura que transforma Osíris em senhor do mundo dos mortos.'}],detail:'O ciclo é preservado por fontes de épocas distintas e não por um único texto canônico.',source:'https://www.ucl.ac.uk/museums-static/digitalegypt/religion/deitiescreation.html'},
 {id:'murder',period:'CICLO OSIRIANO',title:'A morte de Osíris',subtitle:'A ruptura da ordem real',location:'O palácio mítico',image:egyptImage('Set_kills_Osiris.jpg',1300),imageAlt:'Seth e o episódio da morte de Osíris em representação egípcia.',characters:['osiris','seth','isis','nephthys'],description:'Seth elimina Osíris e toma seu lugar, desencadeando a busca e a recomposição do rei morto.',sections:[{title:'O ataque de Seth',content:'Em versões posteriores muito difundidas, Seth assassina Osíris e dispersa seu corpo.'},{title:'A crise da sucessão',content:'A morte abre uma disputa sobre quem tem direito ao trono e como a ordem pode ser restaurada.'}],detail:'Os detalhes do assassinato variam; a narrativa completa é conhecida por composições posteriores e sínteses antigas.',source:'https://www.ucl.ac.uk/museums-static/digitalegypt/religion/deitiescreation.html'},
 {id:'isis-search',period:'CICLO OSIRIANO',title:'A busca de Ísis',subtitle:'Reunir o corpo e restaurar a vida',location:'As margens e regiões do Egito',image:egyptImage('Isis_searching_for_Osiris.jpg',1300),imageAlt:'Ísis em busca de Osíris.',characters:['isis','nephthys','osiris'],description:'Ísis, acompanhada por Néftis em tradições, procura os restos de Osíris e realiza os ritos que permitem sua renovação.',sections:[{title:'Luto e recomposição',content:'As deusas lamentam Osíris e recuperam seu corpo, associando cuidado ritual e poder mágico.'},{title:'A passagem ao além',content:'Osíris não retorna simplesmente à vida terrena: torna-se soberano dos mortos.'}],detail:'O episódio conecta o mito às práticas funerárias e à esperança de renascimento.',source:'https://www.britishmuseum.org/collection/galleries/egyptian-death-and-afterlife'},
 {id:'horus-birth',period:'CICLO OSIRIANO',title:'O nascimento e a proteção de Hórus',subtitle:'O herdeiro cresce escondido nos pântanos',location:'Delta do Nilo',image:egyptImage('Isis_with_Horus_child.jpg',1300),imageAlt:'Ísis protege e amamenta o jovem Hórus.',characters:['isis','horus','osiris'],description:'Ísis protege Hórus durante sua infância e prepara o herdeiro para reivindicar o trono.',sections:[{title:'A infância protegida',content:'A criança divina é escondida e protegida contra as ameaças de Seth.'},{title:'O herdeiro',content:'Hórus representa a continuidade da linhagem de Osíris e a legitimidade da realeza.'}],detail:'Amuletos e imagens de Ísis com Hórus tiveram longa circulação no Egito.',source:'https://www.metmuseum.org/exhibitions/divine-egypt/inside-the-exhibition'},
 {id:'horus-seth',period:'CICLO OSIRIANO',title:'A disputa entre Hórus e Seth',subtitle:'A legitimidade diante do tribunal divino',location:'As assembleias dos deuses',image:egyptImage('Horus_and_Seth.jpg',1300),imageAlt:'Hórus e Seth em composição ritual.',characters:['horus','seth','isis','osiris','thoth'],description:'Hórus e Seth disputam o direito de governar. O conflito envolve combates, decisões e mediação divina.',sections:[{title:'Força e legitimidade',content:'A disputa não é apenas física: trata da sucessão e da restauração da ordem.'},{title:'O julgamento',content:'Os deuses deliberam sobre a reivindicação de Hórus, em narrativas que exploram justiça, autoridade e conflito.'}],detail:'O ciclo é conhecido em especial por textos como as Contendas de Hórus e Seth.',source:'https://www.ucl.ac.uk/museums-static/digitalegypt/religion/deitiescreation.html'},
 {id:'maat',period:'ORDEM CÓSMICA',title:'A afirmação de maat',subtitle:'A manutenção do equilíbrio',location:'Templos e instituições do Egito',image:egyptImage('Pharaoh_offering_Maat.jpg',1300),imageAlt:'O faraó apresenta Maat como oferenda.',characters:['maat','ra','amon'],description:'Maat expressa a ordem, a verdade e a justiça que devem ser sustentadas por deuses, governantes e pessoas.',sections:[{title:'Um princípio abrangente',content:'Maat não é apenas uma deusa: é também a condição de equilíbrio que torna o cosmos habitável.'},{title:'Dever real',content:'O faraó é representado oferecendo maat aos deuses, afirmando sua responsabilidade em manter a ordem.'}],detail:'O conceito atravessa religião, ética, política e práticas rituais.',source:'https://www.metmuseum.org/exhibitions/divine-egypt/inside-the-exhibition'},
 {id:'ra-journey',period:'CICLO SOLAR',title:'A viagem diária de Rá',subtitle:'O Sol atravessa o céu',location:'Céu diurno e barca solar',image:egyptImage('Solar_barque_of_Ra.jpg',1300),imageAlt:'A barca solar de Rá em representação funerária.',characters:['ra','thoth','maat'],description:'Rá percorre o céu em sua barca, garantindo a repetição do ciclo diurno e a renovação da vida.',sections:[{title:'A travessia do dia',content:'O percurso solar organiza o tempo e associa o nascer do Sol à renovação da ordem.'},{title:'A barca divina',content:'A viagem é acompanhada por outras divindades e expressa a continuidade do cosmos.'}],detail:'A iconografia da barca solar aparece em templos e textos funerários.',source:'https://www.britishmuseum.org/collection/galleries/egyptian-death-and-afterlife'},
 {id:'apophis',period:'CICLO SOLAR',title:'Rá enfrenta Apófis',subtitle:'A noite como combate contra o caos',location:'Duat · mundo subterrâneo',image:egyptImage('Apep_Apophis.jpg',1300),imageAlt:'Apófis, serpente do caos, em papiro funerário.',characters:['ra','seth','thoth'],description:'Durante a noite, a barca de Rá atravessa o mundo subterrâneo e enfrenta Apófis, a serpente que ameaça interromper o ciclo solar.',sections:[{title:'A ameaça',content:'Apófis representa a força que busca desfazer a ordem e impedir o renascimento do Sol.'},{title:'A vitória renovada',content:'A derrota cotidiana da serpente permite que Rá reapareça no horizonte.'}],detail:'A vitória não elimina o caos para sempre: a ameaça retorna em cada ciclo.',source:'https://www.britishmuseum.org/collection/galleries/egyptian-death-and-afterlife'},
 {id:'weighing',period:'DESTINO DOS MORTOS',title:'A pesagem do coração',subtitle:'O coração diante da pena de Maat',location:'Salão das Duas Verdades · Duat',image:egyptImage('BD Weighing of the Heart.jpg',1300),imageAlt:'Cena da pesagem do coração no Livro dos Mortos.',characters:['anubis','maat','thoth','osiris'],description:'O coração do falecido é pesado em relação à pena de Maat, enquanto Anúbis conduz o procedimento e Thoth registra o resultado.',sections:[{title:'O julgamento',content:'A cena avalia simbolicamente a conduta do morto diante da ordem e da justiça.'},{title:'Registro e destino',content:'Thoth registra o resultado e Osíris preside o domínio funerário. Ammit aparece como ameaça ao coração considerado indigno.'}],detail:'A cena é especialmente conhecida por vinhetas do Livro dos Mortos.',source:'https://www.britishmuseum.org/collection/galleries/egyptian-death-and-afterlife'},
 {id:'amon',period:'NOVO REINO',title:'A ascensão de Amon-Rá',subtitle:'A divindade tebana e o poder real',location:'Tebas · Karnak',image:egyptImage('Amun_Ra_Karnak.jpg',1300),imageAlt:'Representação monumental de Amon-Rá em Karnak.',characters:['amon','ra'],description:'Amon ganha proeminência política e religiosa e é associado a Rá, formando Amon-Rá, uma das expressões mais influentes da religião egípcia.',sections:[{title:'O deus tebano',content:'A ascensão de Tebas fortalece o culto de Amon e amplia seu papel na ideologia real.'},{title:'A associação solar',content:'Amon-Rá une a dimensão oculta e soberana de Amon à potência solar de Rá.'}],detail:'A importância relativa de Amon varia conforme dinastia, região e contexto político.',source:'https://www.metmuseum.org/exhibitions/divine-egypt/inside-the-exhibition'},
 {id:'khnum',period:'CRIAÇÃO E VIDA',title:'Khnum molda a humanidade',subtitle:'A vida formada na roda do oleiro',location:'Elefantina e Esna',image:egyptImage('Khnum_creating_man.jpg',1300),imageAlt:'Khnum modela o corpo humano em uma roda de oleiro.',characters:['khnum'],description:'Khnum é associado à modelagem dos corpos e à formação da vida, especialmente em teologias do sul do Egito.',sections:[{title:'A roda do oleiro',content:'A imagem de Khnum moldando o corpo expressa a criação como trabalho artesanal e cuidadoso.'},{title:'A força do Nilo',content:'Sua associação com a água e a nascente do Nilo liga a criação à fertilidade.'}],detail:'As atribuições e relações de Khnum variam entre seus centros de culto.',source:'https://www.metmuseum.org/exhibitions/divine-egypt/inside-the-exhibition'}
]

// Acervo narrativo próprio da mitologia nórdica. As fontes medievais preservam
// versões diferentes; a cronologia abaixo é uma sequência didática, não histórica.
const norseCharacters = [
 {id:'buri',name:'Búri',image:norseCommonsImage('Treated NKS audhumla.jpg',760),imageAlt:'Búri revelado no gelo por Auðumbla, manuscrito islandês.',epithet:'O ancestral dos deuses',type:'ANCESTRAL DIVINO',parents:[],siblings:[],descendants:['bor'],origin:'Surge quando a vaca Auðumbla lambe o gelo salgado de Ginnungagap, segundo a Edda em prosa.',attributes:'Ancestralidade divina e origem da linhagem dos Æsir.',description:'Búri é o primeiro ancestral divino nomeado na cosmogonia preservada por Snorri Sturluson. Seu aparecimento estabelece a linhagem que levará a Borr e aos deuses que organizam o mundo.',relatedEvents:['O surgimento de Búri']},
 {id:'bor',name:'Borr',image:norseCommonsImage('Odin and Frigg from Vafþrúðnismál by Lorenz Frølich.jpg',760),imageAlt:'Ilustração de Lorenz Frølich ligada à linhagem dos Æsir.',epithet:'Filho de Búri',type:'ANCESTRAL DIVINO',parents:['buri'],siblings:[],descendants:['odin','vili','ve'],origin:'Filho de Búri; une-se à gigante Bestla.',attributes:'Genealogia dos Æsir e aliança entre linhagens.',description:'Borr é filho de Búri e pai de Odin, Vili e Vé. Sua união com Bestla conecta a linhagem divina a uma família de gigantes.',relatedEvents:['O nascimento dos filhos de Borr']},
 {id:'bestla',name:'Bestla',image:norseCommonsImage('FriggSpinning.jpg',760),imageAlt:'Cena de deusa nórdica em ambiente divino, associada à maternidade de Bestla.',epithet:'Mãe de Odin e seus irmãos',type:'GIGANTE',parents:['bolthorn'],siblings:[],descendants:['odin','vili','ve'],origin:'Filha do gigante Bölthorn, segundo Snorri.',attributes:'Maternidade e ligação entre gigantes e deuses.',description:'Bestla é apresentada como mãe de Odin, Vili e Vé. Sua origem entre os gigantes mostra que as fronteiras entre grupos cósmicos são atravessadas por parentesco, alianças e conflito.',relatedEvents:['O nascimento dos filhos de Borr']},
 {id:'odin',name:'Odin',image:norseCommonsImage('Odin (Manual of Mythology).jpg',760),imageAlt:'Odin entronizado com seus corvos e lobos.',epithet:'O pai de muitos nomes',type:'DEUS ÆSIR',parents:['bor','bestla'],siblings:['vili','ve'],descendants:['thor','baldr','vidar','vali'],origin:'Filho de Borr e Bestla; irmão de Vili e Vé.',attributes:'Sabedoria, poesia, guerra, magia, morte, runas e soberania.',description:'Odin é uma figura central entre os Æsir. Busca conhecimento por meio de sacrifícios e viagens, governa com sabedoria e estratégia e conhece a profecia de sua morte no Ragnarök. É associado a Hugin e Munin, seus corvos, e aos lobos Geri e Freki.',relatedEvents:['A criação do mundo','O sacrifício de Odin pela sabedoria','A morte de Baldr','O Ragnarök']},
 {id:'vili',name:'Vili',image:norseCommonsImage('Ymir gets killed by Froelich.jpg',760),imageAlt:'Odin e seus irmãos diante de Ymir, cena da criação.',epithet:'Um dos criadores do mundo',type:'DEUS ÆSIR',parents:['bor','bestla'],siblings:['odin','ve'],descendants:[],origin:'Filho de Borr e Bestla; irmão de Odin e Vé.',attributes:'Vontade, criação e organização do cosmos.',description:'Vili participa com Odin e Vé da morte de Ymir e da transformação de seu corpo no mundo. As fontes atribuem aos três irmãos diferentes aspectos da criação humana e cósmica.',relatedEvents:['A criação do mundo']},
 {id:'ve',name:'Vé',image:norseCommonsImage('Ask and Embla by Robert Engels.jpg',760),imageAlt:'A criação dos primeiros humanos pelos deuses.',epithet:'Um dos criadores do mundo',type:'DEUS ÆSIR',parents:['bor','bestla'],siblings:['odin','vili'],descendants:[],origin:'Filho de Borr e Bestla; irmão de Odin e Vili.',attributes:'Sagrado, criação e ordenação.',description:'Vé integra o grupo de irmãos que organiza o cosmos a partir do corpo de Ymir. Seu papel aparece sobretudo na narrativa cosmogônica preservada pela Edda em prosa.',relatedEvents:['A criação do mundo']},
 {id:'ymir',name:'Ymir',image:norseCommonsImage('Ymir.jpg',760),imageAlt:'Ymir e Auðumbla na cosmogonia nórdica.',epithet:'O ancestral dos gigantes',type:'SER PRIMORDIAL',parents:[],siblings:[],descendants:['thrudgelmir','berguelmir'],origin:'Surge do encontro entre o gelo de Niflheim e o calor de Muspelheim em Ginnungagap.',attributes:'Matéria primordial, gigantes e origem do mundo.',description:'Ymir é o ser primordial de cuja matéria os deuses formam a terra, o mar, as montanhas e o céu. Seu corpo dá origem à estrutura física do cosmos.',relatedEvents:['O nascimento de Ymir','A criação do mundo']},
 {id:'audumbla',name:'Auðumbla',image:norseCommonsImage('Abilgard-Audhhumla.JPG',760),imageAlt:'Auðumbla alimenta Ymir e revela Búri.',epithet:'A vaca primordial',type:'SER PRIMORDIAL',parents:[],siblings:[],descendants:[],origin:'Surge no cenário primordial de gelo e calor.',attributes:'Nutrição, origem e revelação de Búri.',description:'Auðumbla alimenta Ymir com seu leite e lambe os blocos de gelo salgado. Ao fazê-lo, revela Búri, ancestral da linhagem divina.',relatedEvents:['O nascimento de Ymir','O surgimento de Búri']},
 {id:'thor',name:'Thor',image:norseCommonsImage('Thor and Jörmungandr by Frølich.svg',760),imageAlt:'Thor enfrenta a serpente do mundo.',epithet:'O defensor de Ásgarðr',type:'DEUS ÆSIR',parents:['odin','jord'],siblings:[],descendants:['magni','modi','thrud'],origin:'Filho de Odin e da personificação da Terra, Jörð.',attributes:'Trovão, força, proteção, fertilidade e consagração.',description:'Thor protege deuses e humanos contra gigantes e ameaças cósmicas. Empunha Mjölnir, o martelo forjado pelos anões, e enfrenta a serpente Jörmungandr em mais de um episódio. Sua força convive com coragem, impulsividade e senso de proteção.',relatedEvents:['A obtenção de Mjölnir','A pescaria de Jörmungandr','O Ragnarök']},
 {id:'jord',name:'Jörð',image:norseCommonsImage('Moder Jord, Skavsta.jpg',760),imageAlt:'Figuras femininas ligadas às forças naturais do mundo nórdico.',epithet:'A personificação da Terra',type:'ENTIDADE DA TERRA',parents:[],siblings:[],descendants:['thor'],origin:'Entidade personificada como a Terra; aparece como mãe de Thor.',attributes:'Terra, origem e fertilidade.',description:'Jörð é a Terra personificada e mãe de Thor em tradições nórdicas. Sua genealogia varia conforme a fonte e não deve ser reduzida a uma árvore única e rígida.',relatedEvents:['O nascimento de Thor']},
 {id:'frigg',name:'Frigg',image:norseCommonsImage('Frigg and Odin by Frølich.jpg',760),imageAlt:'Frigg e Odin em uma cena mitológica.',epithet:'A senhora de Fensalir',type:'DEUSA ÆSIR',parents:[],siblings:[],descendants:['baldr'],origin:'Esposa de Odin e mãe de Baldr em fontes éddicas.',attributes:'Casamento, maternidade, soberania e presciência.',description:'Frigg ocupa posição elevada entre as deusas. No ciclo de Baldr, tenta proteger o filho de todos os perigos, mas uma exceção esquecida permite que a tragédia se cumpra.',relatedEvents:['A morte de Baldr']},
 {id:'baldr',name:'Baldr',image:norseCommonsImage('Treated NKS baldr.jpg',760),imageAlt:'Baldr em manuscrito islandês do século XVIII.',epithet:'O deus amado e luminoso',type:'DEUS ÆSIR',parents:['odin','frigg'],siblings:['hodr'],descendants:[],origin:'Filho de Odin e Frigg.',attributes:'Luz, beleza, bondade e renovação.',description:'Baldr é descrito como belo, sábio e amado. Sonhos anunciam sua morte; Frigg obtém promessas de quase todas as coisas para que não o firam, mas o visco fica de fora. Sua morte precipita a crise que antecede o Ragnarök.',relatedEvents:['Os sonhos de Baldr','A morte de Baldr','O retorno de Baldr']},
 {id:'hodr',name:'Höðr',image:norseCommonsImage('Baldr.jpg',760),imageAlt:'A morte de Baldr por Höðr em manuscrito islandês.',epithet:'O deus cego',type:'DEUS ÆSIR',parents:['odin','frigg'],siblings:['baldr'],descendants:[],origin:'Filho de Odin e Frigg em tradições preservadas por Snorri.',attributes:'Tragédia, vulnerabilidade e destino.',description:'Höðr é o irmão cego de Baldr. Enganado por Loki, lança o visco que mata Baldr. As fontes variam na forma como descrevem sua responsabilidade e seu destino.',relatedEvents:['A morte de Baldr','O retorno de Baldr']},
 {id:'loki',name:'Loki',image:norseCommonsImage('Loki and Idun.jpg',760),imageAlt:'Loki em episódio ligado a Iðunn.',epithet:'O agente da ruptura',type:'FIGURA LIMÍTROFE',parents:['farbauti','laufey'],siblings:[],descendants:['fenrir','jormungandr','hel','sleipnir'],origin:'Associado aos gigantes por sua ascendência; estabelece vínculos com os Æsir.',attributes:'Astúcia, transformação, ambiguidade e ruptura.',description:'Loki transita entre os deuses e os gigantes. Em alguns episódios resolve crises por meio da astúcia; em outros, provoca danos irreparáveis. É pai de Fenrir, Jörmungandr e Hel com Angrboða e participa da origem de Sleipnir.',relatedEvents:['A construção das muralhas de Ásgarðr','O nascimento dos filhos de Loki','A morte de Baldr','A prisão de Loki','O Ragnarök']},
 {id:'angrboda',name:'Angrboða',image:norseCommonsImage("Loki's children by Frølich.jpg",760),imageAlt:'Loki e seus filhos na tradição nórdica.',epithet:'A mãe dos grandes adversários',type:'GIGANTE',parents:[],siblings:[],descendants:['fenrir','jormungandr','hel'],origin:'Gigante associada a Jötunheimr; companheira de Loki em fontes nórdicas.',attributes:'Parentesco, destino e forças ameaçadoras.',description:'Angrboða é mãe de Fenrir, Jörmungandr e Hel. Seus filhos ocupam papéis decisivos na profecia do Ragnarök.',relatedEvents:['O nascimento dos filhos de Loki']},
 {id:'fenrir',name:'Fenrir',image:norseCommonsImage('Fenrir binded.png',760),imageAlt:'Fenrir preso pelos deuses com Gleipnir.',epithet:'O lobo destinado a romper as correntes',type:'LOBO MONSTRUOSO',parents:['loki','angrboda'],siblings:['jormungandr','hel'],descendants:[],origin:'Filho de Loki e Angrboða.',attributes:'Força, ameaça, destino e ruptura.',description:'Fenrir cresce entre os deuses até que seu poder desperta temor. É preso com a fita Gleipnir, feita por anões com elementos impossíveis. No Ragnarök, rompe sua contenção e devora Odin.',relatedEvents:['O nascimento dos filhos de Loki','A prisão de Fenrir','O Ragnarök']},
 {id:'jormungandr',name:'Jörmungandr',image:norseCommonsImage('AM 738 4to, 43r, BW Jörmungandr.jpeg',760),imageAlt:'Jörmungandr em manuscrito islandês do século XVII.',epithet:'A serpente que circunda Midgard',type:'SERPENTE CÓSMICA',parents:['loki','angrboda'],siblings:['fenrir','hel'],descendants:[],origin:'Filho de Loki e Angrboða; lançado ao oceano que circunda o mundo.',attributes:'Oceano, limite cósmico, veneno e destino.',description:'Jörmungandr cresce até envolver Midgard e morder a própria cauda. É inimiga de Thor; os dois se enfrentam na pescaria narrada nas fontes e voltam a se encontrar no Ragnarök.',relatedEvents:['O nascimento dos filhos de Loki','A pescaria de Jörmungandr','O Ragnarök']},
 {id:'hel',name:'Hel',image:norseCommonsImage('Hel (the personification of Hel).png',760),imageAlt:'Hel, personificação do mundo dos mortos.',epithet:'A senhora do reino dos mortos',type:'FIGURA DO SUBMUNDO',parents:['loki','angrboda'],siblings:['fenrir','jormungandr'],descendants:[],origin:'Filha de Loki e Angrboða; recebe domínio sobre o mundo dos mortos que leva seu nome.',attributes:'Morte, limiar e destino dos falecidos.',description:'Hel governa o reino dos mortos que também recebe seu nome. Nem todos os falecidos chegam a esse domínio, pois as fontes distinguem destinos como Valhöll e Fólkvangr.',relatedEvents:['O nascimento dos filhos de Loki','A morte de Baldr','A tentativa de resgatar Baldr']},
 {id:'freyja',name:'Freyja',image:norseCommonsImage('Freya.jpg',760),imageAlt:'Representação artística de Freyja.',epithet:'Senhora de Fólkvangr',type:'DEUSA VANIR',parents:['njord'],siblings:['freyr'],descendants:[],origin:'Pertence aos Vanir; filha de Njörðr e irmã de Freyr.',attributes:'Amor, desejo, riqueza, magia seiðr e guerra.',description:'Freyja é uma das deusas mais importantes das fontes nórdicas. Associada à magia seiðr, recebe parte dos mortos em Fólkvangr e possui o colar Brísingamen. Sua atuação não cabe em uma única função.',relatedEvents:['A guerra entre Æsir e Vanir','A troca de reféns entre os povos divinos']},
 {id:'freyr',name:'Freyr',image:norseCommonsImage('Freyr riding Gullinbursti.jpg',760),imageAlt:'Freyr montado no javali Gullinbursti.',epithet:'Senhor da prosperidade',type:'DEUS VANIR',parents:['njord'],siblings:['freyja'],descendants:[],origin:'Filho de Njörðr e irmão de Freyja.',attributes:'Fertilidade, paz, colheitas, prosperidade e realeza.',description:'Freyr está associado à fertilidade, à abundância e à paz. Entrega sua espada em troca do amor de Gerðr, decisão que o deixa vulnerável no confronto final com Surtr.',relatedEvents:['A guerra entre Æsir e Vanir','A troca de reféns entre os povos divinos','O Ragnarök']},
 {id:'njord',name:'Njörðr',image:norseCommonsImage('Njörðr (1832) from Die Helden und Götter des Nordens, oder Das Buch der sagen.jpg',760),imageAlt:'Cena marítima da tradição nórdica, associada ao domínio de Njörðr.',epithet:'O deus dos ventos e da navegação',type:'DEUS VANIR',parents:[],siblings:[],descendants:['freyja','freyr'],origin:'Deus Vanir enviado como refém aos Æsir após a guerra entre os grupos.',attributes:'Mar, ventos, navegação, riqueza e prosperidade.',description:'Njörðr é associado à navegação, à riqueza e à prosperidade. É pai de Freyr e Freyja. Seu casamento com Skaði revela tensões entre ambientes e modos de vida distintos.',relatedEvents:['A guerra entre Æsir e Vanir','A troca de reféns entre os povos divinos']},
 {id:'tyr',name:'Týr',image:norseCommonsImage('IB 299 4to Tyr.jpg',760),imageAlt:'Týr em manuscrito islandês.',epithet:'O deus que garantiu a prisão de Fenrir',type:'DEUS ÆSIR',parents:[],siblings:[],descendants:[],origin:'Sua genealogia varia nas fontes; é associado à coragem e aos juramentos.',attributes:'Coragem, guerra, justiça e compromisso.',description:'Týr coloca a mão na boca de Fenrir como garantia durante a amarração do lobo e a perde quando a armadilha se revela. Sua figura está ligada à coragem e à palavra empenhada.',relatedEvents:['A prisão de Fenrir','O Ragnarök']},
 {id:'heimdall',name:'Heimdallr',image:norseCommonsImage('SÁM 66, 80r, Heimdallr.jpg',760),imageAlt:'Heimdallr com Gjallarhorn em manuscrito islandês.',epithet:'O guardião da ponte Bifröst',type:'DEUS ÆSIR',parents:[],siblings:[],descendants:[],origin:'Sua origem é enigmática; é associado a nove mães em um poema éddico.',attributes:'Vigilância, audição, visão e proteção.',description:'Heimdallr vigia a entrada de Ásgarðr e possui sentidos extraordinários. No Ragnarök, sopra Gjallarhorn e enfrenta Loki.',relatedEvents:['A construção das muralhas de Ásgarðr','O Ragnarök']},
 {id:'skaði',name:'Skaði',image:norseCommonsImage('Skadi by Peters.jpg',760),imageAlt:'Skaði, senhora das montanhas e do inverno.',epithet:'A senhora das montanhas e do esqui',type:'GIGANTE / DEUSA',parents:[],siblings:[],descendants:[],origin:'Filha do gigante Þjazi; aproxima-se dos Æsir após a morte do pai.',attributes:'Montanhas, inverno, caça e esqui.',description:'Skaði busca reparação pela morte de Þjazi e acaba ligada aos deuses por um acordo matrimonial com Njörðr. A união não prospera porque cada um prefere um ambiente diferente.',relatedEvents:['A chegada de Skaði a Ásgarðr']},
 {id:'sigyn',name:'Sigyn',image:norseCommonsImage('Loki and Sigyn.jpg',760),imageAlt:'Loki punido, episódio em que Sigyn recolhe o veneno.',epithet:'A companheira de Loki',type:'DEUSA / FIGURA ÆSIR',parents:[],siblings:[],descendants:[],origin:'Esposa de Loki em fontes nórdicas.',attributes:'Fidelidade, sofrimento e resistência.',description:'Sigyn permanece ao lado de Loki durante sua punição. Segura uma tigela para recolher o veneno que pinga sobre ele; quando precisa esvaziá-la, o sofrimento de Loki provoca tremores na terra.',relatedEvents:['A prisão de Loki']},
 {id:'surtr',name:'Surtr',image:norseCommonsImage('The giant with the flaming sword by Dollman.jpg',760),imageAlt:'O gigante com a espada flamejante, associado a Surtr.',epithet:'O senhor das chamas de Muspelheim',type:'GIGANTE DE FOGO',parents:[],siblings:[],descendants:[],origin:'Associado a Muspelheim e às forças ígneas primordiais.',attributes:'Fogo, destruição e transformação cósmica.',description:'Surtr lidera as forças de fogo no Ragnarök. Seu confronto com Freyr e as chamas que consomem o mundo marcam a destruição da ordem cósmica conhecida.',relatedEvents:['O Ragnarök']},
 {id:'mimir',name:'Mímir',image:norseCommonsImage('Oden vid Mims lik.jpg',760),imageAlt:'Odin busca sabedoria junto à fonte de Mímir.',epithet:'O guardião da fonte da sabedoria',type:'SER SÁBIO',parents:[],siblings:[],descendants:[],origin:'Figura associada à fonte de conhecimento sob uma das raízes de Yggdrasil.',attributes:'Sabedoria, memória e conhecimento.',description:'Mímir guarda uma fonte de sabedoria. Odin sacrifica um olho para beber dela. Após a guerra entre Æsir e Vanir, a cabeça de Mímir também aparece como conselheira de Odin em algumas narrativas.',relatedEvents:['O sacrifício de Odin pela sabedoria','A guerra entre Æsir e Vanir']},
 {id:'gerd',name:'Gerðr',image:norseCommonsImage('Skírnir and Gerðr I by Frølich.jpg',760),imageAlt:'Freyr em episódio ligado à sua paixão por Gerðr.',epithet:'A gigante amada por Freyr',type:'GIGANTE',parents:[],siblings:[],descendants:[],origin:'Figura de Jötunheimr cortejada por Freyr.',attributes:'Beleza, autonomia e união entre mundos.',description:'Gerðr aparece no poema Skírnismál. Freyr se apaixona por ela e envia Skírnir como mensageiro. O episódio envolve desejo, negociação e coerção, e explica a perda da espada de Freyr.',relatedEvents:['O encontro de Freyr e Gerðr']},
 {id:'magni',name:'Magni',image:norseCommonsImage('Thor and the Mountain.jpg',760),imageAlt:'Thor e o universo de gigantes, contexto da geração de seus filhos.',epithet:'O filho de Thor',type:'DEUS DA NOVA GERAÇÃO',parents:['thor'],siblings:['modi','thrud'],descendants:[],origin:'Filho de Thor; sua mãe varia ou não é identificada com clareza nas fontes.',attributes:'Força e continuidade após o Ragnarök.',description:'Magni sobrevive ao Ragnarök e, junto de Móði, herda Mjölnir segundo a tradição preservada por Snorri.',relatedEvents:['O Ragnarök','O mundo renovado']},
 {id:'modi',name:'Móði',image:norseCommonsImage('Odin and his brothers create the world.jpg',760),imageAlt:'Thor em aventura mítica associada à sua descendência.',epithet:'O filho de Thor',type:'DEUS DA NOVA GERAÇÃO',parents:['thor'],siblings:['magni','thrud'],descendants:[],origin:'Filho de Thor.',attributes:'Coragem e continuidade divina.',description:'Móði é um dos filhos de Thor que sobrevivem ao Ragnarök e participa da geração divina que habita o mundo renovado.',relatedEvents:['O Ragnarök','O mundo renovado']},
 {id:'vidar',name:'Víðarr',image:norseCommonsImage('Fenrir devouring Odin.jpg',760),imageAlt:'A vingança de Víðarr contra Fenrir no Ragnarök.',epithet:'O deus silencioso da vingança',type:'DEUS ÆSIR',parents:['odin'],siblings:[],descendants:[],origin:'Filho de Odin.',attributes:'Silêncio, força e vingança.',description:'Víðarr vinga Odin no Ragnarök ao matar Fenrir. Sobrevive à catástrofe e integra a nova ordem do mundo.',relatedEvents:['O Ragnarök','O mundo renovado']},
 {id:'vali',name:'Váli',image:norseCommonsImage("Baldr's death by Doepler.jpg",760),imageAlt:'A morte de Baldr, episódio que antecede o nascimento vingador de Váli.',epithet:'O vingador de Baldr',type:'DEUS ÆSIR',parents:['odin'],siblings:[],descendants:[],origin:'Filho de Odin em uma união destinada à vingança pela morte de Baldr.',attributes:'Vingança e reparação.',description:'Váli nasce para vingar Baldr e mata Höðr em algumas versões preservadas. Sobrevive ao Ragnarök em tradições posteriores.',relatedEvents:['A morte de Baldr','O mundo renovado']},
 {id:'farbauti',name:'Fárbauti',image:norseCommonsImage('Loki and his children by Willy Pogany.jpg',760),imageAlt:'Ilustração ligada à linhagem de Loki.',epithet:'O pai de Loki',type:'GIGANTE',parents:[],siblings:[],descendants:['loki'],origin:'Gigante identificado como pai de Loki nas fontes nórdicas.',attributes:'Ascendência dos gigantes e origem de Loki.',description:'Fárbauti é mencionado como pai de Loki. A documentação sobre sua figura é escassa.',relatedEvents:['A origem de Loki']},
 {id:'laufey',name:'Laufey',image:norseCommonsImage('Loki and Idun.jpg',760),imageAlt:'Cena artística associada ao universo de Loki.',epithet:'A mãe de Loki',type:'FIGURA JÖTNAR',parents:[],siblings:[],descendants:['loki'],origin:'Identificada como mãe de Loki; também aparece sob o nome Nál em algumas fontes.',attributes:'Linhagem e parentesco de Loki.',description:'Laufey é a mãe de Loki nas fontes que nomeiam sua ascendência. As informações preservadas sobre ela são limitadas.',relatedEvents:['A origem de Loki']},
 {id:'thrud',name:'Þrúðr',image:norseCommonsImage('Thor and his daughter Thrud.jpg',760),imageAlt:'Representação artística de Þrúðr, filha de Thor.',epithet:'A filha de Thor',type:'DEUSA / VALQUÍRIA',parents:['thor'],siblings:['magni','modi'],descendants:[],origin:'Filha de Thor; a identificação de sua mãe não é uniforme nas fontes.',attributes:'Força e linhagem de Thor.',description:'Þrúðr é mencionada como filha de Thor. Detalhes de sua narrativa são escassos.',relatedEvents:['A linhagem de Thor']}

]

const norseTimelineImages = [
  {src:norseCommonsImage('Ymir.jpg',1100),alt:'Ymir e Auðumbla no vazio primordial.'},
  {src:norseCommonsImage('Abilgard-Audhhumla.JPG',1100),alt:'O nascimento de Ymir e a vaca primordial.'},
  {src:norseCommonsImage('Treated NKS audhumla.jpg',1100),alt:'Auðumbla revela Búri no gelo.'},
  {src:norseCommonsImage('Odin and Frigg from Vafþrúðnismál by Lorenz Frølich.jpg',1100),alt:'A linhagem divina de Borr, Bestla e seus filhos.'},
  {src:norseCommonsImage('Ymir gets killed by Froelich.jpg',1100),alt:'Odin, Vili e Vé derrotam Ymir.'},
  {src:norseCommonsImage('Odin yggdrasil.jpg',1100),alt:'O corpo primordial transformado em cosmos e árvore do mundo.'},
  {src:norseCommonsImage('Ask and Embla by Robert Engels.jpg',1100),alt:'A criação de Ask e Embla.'},
  {src:norseCommonsImage('Ancient Temple at Uppsala, from Suecia antiqua et hodierna - cropped from I-63.jpg',1100),alt:'A morada sagrada dos deuses e a construção de Ásgarðr.'},
  {src:norseCommonsImage('Asen gegen die Wanen by Karl Ehrenberg.jpg',1100),alt:'O conflito entre Æsir e Vanir.'},
  {src:norseCommonsImage('Heimdallr and valkyries by Frølich.jpg',1100),alt:'A aliança entre os grupos divinos e seus guardiões.'},
  {src:norseCommonsImage('The Sacrifice of Odin by Frølich (vector).svg',1100),alt:'O sacrifício de Odin em busca de sabedoria.'},
  {src:norseCommonsImage('Svafrlami and the dwarves.jpg',1100),alt:'A forja dos anões e a obtenção de artefatos divinos.'},
  {src:norseCommonsImage('Fenrir binded.png',1100),alt:'A prisão de Fenrir com Gleipnir.'},
  {src:norseCommonsImage('Thor and Jörmungandr by Frølich.svg',1100),alt:'A pescaria de Thor e o encontro com Jörmungandr.'},
  {src:norseCommonsImage("Baldr's death by Doepler.jpg",1100),alt:'Os presságios e a morte de Baldr.'},
  {src:norseCommonsImage('Treated NKS baldr.jpg',1100),alt:'Baldr em manuscrito islandês.'},
  {src:norseCommonsImage('Hermod before Hela.jpg',1100),alt:'Hermóðr diante de Hel em busca de Baldr.'},
  {src:norseCommonsImage('Loki and Svadilfari by Hardy.jpg',1100),alt:'Loki e a punição que antecede o Ragnarök.'},
  {src:norseCommonsImage('Johannes gehrts ragnarok mindre.JPG',1100),alt:'A batalha final do Ragnarök.'},
  {src:norseCommonsImage('Die Nornen.jpg',1100),alt:'As Nornas e o destino do mundo renovado.'}
]

const norseEvents = [
 ['O vazio de Ginnungagap','COSMOGONIA','Antes da forma','O cosmos começa em um vazio entre forças extremas.','Niflheim e Muspelheim são apresentados como regiões de frio e calor. O encontro de seus elementos inicia a formação da vida primordial.',['ymir','audumbla'],'Ginnungagap'],
 ['O nascimento de Ymir','COSMOGONIA','O primeiro gigante','Do gelo derretido surge o ancestral dos gigantes.','Ymir aparece como ser primordial. Enquanto dorme, outros seres surgem de seu corpo, dando início à linhagem dos gigantes de gelo.',['ymir','audumbla'],'Ginnungagap'],
 ['O surgimento de Búri','COSMOGONIA','A linhagem dos deuses','Auðumbla revela o ancestral dos Æsir.','Ao lamber o gelo salgado, Auðumbla revela Búri. Dele descende Borr, pai de Odin, Vili e Vé.',['audumbla','buri','bor'],'Gelo primordial'],
 ['O nascimento dos filhos de Borr','PRIMEIRAS GERAÇÕES','Odin, Vili e Vé','A linhagem divina se prepara para transformar o cosmos.','Borr e Bestla geram Odin, Vili e Vé. Os irmãos pertencem a uma genealogia que cruza a origem divina e o mundo dos gigantes.',['bor','bestla','odin','vili','ve'],'Antes da criação do mundo'],
 ['A morte de Ymir','COSMOGONIA','A matéria do mundo','Os irmãos enfrentam o ser primordial.','Odin, Vili e Vé matam Ymir. Seu sangue provoca uma inundação que elimina quase todos os gigantes, com exceção de Bergelmir e sua companheira.',['ymir','odin','vili','ve'],'Ginnungagap'],
 ['A criação do mundo','COSMOGONIA','O corpo transformado em cosmos','Terra, mares e céu são formados a partir de Ymir.','Os deuses organizam a matéria do gigante: carne torna-se terra, sangue torna-se água, ossos tornam-se montanhas e o crânio forma o céu. Faíscas de Muspelheim são colocadas no firmamento.',['odin','vili','ve','ymir'],'O mundo recém-formado'],
 ['A criação dos primeiros humanos','COSMOGONIA','Ask e Embla','A humanidade recebe vida e consciência.','Odin e seus irmãos encontram troncos ou árvores e lhes dão capacidades humanas. Os nomes e a distribuição dos dons variam conforme a fonte e a tradução.',['odin','vili','ve'],'Midgard'],
 ['A construção de Ásgarðr','ERA DOS DEUSES','A muralha dos deuses','Uma fortificação protege a morada dos Æsir.','Um construtor oferece erguer uma muralha em prazo impossível. Loki interfere no acordo, e a obra termina com consequências para os deuses e para a origem de Sleipnir.',['loki','odin','thor','heimdall'],'Ásgarðr'],
 ['A guerra entre Æsir e Vanir','ERA DOS DEUSES','Conflito entre grupos divinos','Duas comunidades divinas entram em guerra.','A guerra entre Æsir e Vanir termina sem vitória definitiva. O acordo posterior inclui troca de reféns e integração de figuras como Njörðr, Freyr e Freyja.',['odin','freyja','freyr','njord'],'Ásgarðr e Vanaheimr'],
 ['A troca de reféns entre os povos divinos','ERA DOS DEUSES','Uma paz negociada','A ordem divina nasce também da diplomacia.','Njörðr, Freyr e Freyja passam a integrar o mundo dos Æsir em narrativas ligadas ao acordo. A troca de reféns simboliza uma paz construída após o conflito.',['njord','freyja','freyr'],'Entre Vanaheimr e Ásgarðr'],
 ['O sacrifício de Odin pela sabedoria','BUSCA PELO CONHECIMENTO','O preço de saber','Odin aceita perder para conhecer.','Odin oferece um olho para beber da fonte de Mímir e, em outro episódio, permanece suspenso na árvore por nove noites para obter o conhecimento das runas. São narrativas distintas sobre sacrifício e saber.',['odin','mimir'],'Yggdrasil e a fonte de Mímir'],
 ['A obtenção de Mjölnir','ERA DOS DEUSES','O martelo de Thor','Uma disputa entre artesãos produz a arma dos deuses.','Loki provoca os anões Brokkr e Sindri. O resultado é Mjölnir, martelo de Thor, cuja haste curta é explicada pelo modo como Loki interferiu na forja.',['thor','loki'],'A forja dos anões'],
 ['A prisão de Fenrir','PRESSÁGIOS DO FIM','A fita Gleipnir','Os deuses tentam conter aquilo que temem.','Fenrir cresce e ameaça os deuses. Týr coloca a mão em sua boca como garantia; quando o lobo percebe o engano, morde a mão do deus.',['fenrir','tyr','odin'],'Ásgarðr'],
 ['A pescaria de Jörmungandr','CONFRONTOS','Thor e a serpente','O protetor dos deuses encontra seu grande adversário.','Thor pesca Jörmungandr usando uma cabeça de boi como isca. A narrativa possui versões diferentes sobre o desfecho, mas antecipa o confronto final entre ambos.',['thor','jormungandr'],'Oceano que circunda Midgard'],
 ['Os sonhos de Baldr','PRESSÁGIOS DO FIM','A morte anunciada','O destino começa a se fechar sobre os deuses.','Baldr sonha com perigos. Frigg busca proteger o filho e obtém juramentos de quase todas as coisas, sem perceber a exceção do visco.',['baldr','frigg','odin'],'Ásgarðr'],
 ['A morte de Baldr','PRESSÁGIOS DO FIM','O visco e a perda','A morte do deus amado rompe a estabilidade divina.','Loki descobre a exceção e conduz Höðr a lançar o visco contra Baldr. O deus morre, e os Æsir tentam negociar seu retorno do reino de Hel.',['baldr','hodr','loki','frigg','hel'],'Ásgarðr'],
 ['A tentativa de resgatar Baldr','PRESSÁGIOS DO FIM','Uma condição impossível','A esperança de retorno encontra uma recusa.','Hermóðr viaja ao reino de Hel. Baldr poderá voltar se todas as coisas chorarem por ele; uma figura que se recusa a chorar impede o retorno imediato.',['baldr','hel','loki'],'Hel'],
 ['A prisão de Loki','PRESSÁGIOS DO FIM','A ruptura dos laços','Os deuses punem o responsável pela morte de Baldr.','Loki é capturado e preso sob uma serpente que pinga veneno. Sigyn recolhe o veneno em uma tigela, mas precisa esvaziá-la periodicamente.',['loki','sigyn'],'Caverna subterrânea'],
 ['O Ragnarök','FIM E RENOVAÇÃO','A última batalha','Deuses e forças adversárias se enfrentam.','O Fimbulvetr, a ruptura dos vínculos e a libertação de forças ameaçadoras antecedem a batalha. Odin enfrenta Fenrir, Thor mata Jörmungandr mas cai pelo veneno, e Surtr incendeia o mundo.',['odin','thor','fenrir','jormungandr','loki','heimdall','surtr','freyr','tyr'],'Vigríðr e os mundos'],
 ['O mundo renovado','FIM E RENOVAÇÃO','Depois da catástrofe','A vida retorna após a destruição.','A terra ressurge das águas. Alguns deuses sobrevivem ou retornam, e os filhos de Thor herdam Mjölnir. Lif e Lifthrasir preservam a humanidade em uma das versões do relato.',['vidar','vali','magni','modi','baldr'],'O mundo renascido']
].map(([title,period,subtitle,description,content,characters,location],i)=>({id:`norse-${i+1}`,title,period,subtitle,description,short:title,location,characters,detail:content,image:norseTimelineImages[i]?.src,imageAlt:norseTimelineImages[i]?.alt || `Arte histórica relacionada a ${title}`,source:'https://vsnr.org/publications/poetic-edda/',sections:[{title:'O QUE ACONTECE',content},{title:'PERSONAGENS E FORÇAS',content:`O episódio envolve ${characters.map(id=>norseCharacters.find(c=>c.id===id)?.name).filter(Boolean).join(', ')}. As relações entre essas figuras ajudam a compreender o lugar do acontecimento no conjunto das narrativas.`},{title:'SIGNIFICADO NA TRADIÇÃO',content:description},{title:'VARIAÇÕES DAS FONTES',content:'A narrativa é conhecida por textos medievais que preservam tradições anteriores. A Edda poética e a Edda em prosa nem sempre organizam os episódios da mesma maneira; por isso, esta sequência é uma ferramenta de leitura, não uma cronologia histórica fechada.'}]}))

const norseGenerations = [
 {title:'ORIGENS PRIMORDIAIS',ids:['ymir','audumbla','surtr']},
 {title:'ANCESTRAIS DAS LINHAGENS',ids:['buri','bolthorn','farbauti','laufey','njord']},
 {title:'A GERAÇÃO DE BORR E BESTLA',ids:['bor','bestla']},
 {title:'OS DEUSES E SEUS VÍNCULOS',ids:['odin','vili','ve','loki','angrboda','frigg','jord','sigyn','skaði']},
 {title:'CASAS E UNIÕES DIVINAS',ids:['thor','freyja','freyr','gerd','tyr','heimdall','mimir']},
 {title:'DESCENDENTES E DESTINOS',ids:['baldr','hodr','fenrir','jormungandr','hel','vidar','vali','magni','modi','thrud']}
]

const norsePreloadCache = new Set()


const astrologySigns = [
  {id:'aries',name:'Áries',symbol:'♈',dates:'21 mar – 19 abr',element:'Fogo',modality:'Cardinal',ruler:'Marte',keywords:'iniciativa · impulso · coragem',description:'Na astrologia tropical, Áries abre o ciclo zodiacal no equinócio de março. É associado ao começo, à ação direta e à afirmação da vontade. Sua modalidade cardinal enfatiza movimento e iniciativa; o elemento fogo é usado como linguagem simbólica para energia e entusiasmo.',shadow:'Impulsividade, impaciência e dificuldade de sustentar processos longos.',myth:'O carneiro de lã dourada aparece em narrativas gregas ligadas a Frixo e Hele e à jornada dos Argonautas. A associação mitológica é uma camada cultural posterior, não a origem universal do signo.'},
  {id:'taurus',name:'Touro',symbol:'♉',dates:'20 abr – 20 mai',element:'Terra',modality:'Fixo',ruler:'Vênus',keywords:'estabilidade · corpo · permanência',description:'Touro é associado à construção de segurança, à relação com o corpo, os recursos e os ritmos materiais. A modalidade fixa representa continuidade e consolidação; a terra simboliza concretude, cultivo e consistência.',shadow:'Apego, resistência excessiva à mudança e possessividade.',myth:'O touro atravessa mitos mediterrâneos, incluindo narrativas de Zeus e Europa. Essas histórias variam e não devem ser reduzidas a uma única explicação do signo.'},
  {id:'gemini',name:'Gêmeos',symbol:'♊',dates:'21 mai – 20 jun',element:'Ar',modality:'Mutável',ruler:'Mercúrio',keywords:'linguagem · curiosidade · troca',description:'Gêmeos representa a circulação de informações, a aprendizagem, a linguagem e a multiplicidade de perspectivas. O elemento ar é associado ao pensamento e à comunicação; a modalidade mutável sugere adaptação e transição.',shadow:'Dispersão, inquietude e excesso de racionalização.',myth:'Os Dióscuros, Castor e Pólux, são uma associação tradicional do imaginário geminiano, ligados à fraternidade e à dualidade.'},
  {id:'cancer',name:'Câncer',symbol:'♋',dates:'21 jun – 22 jul',element:'Água',modality:'Cardinal',ruler:'Lua',keywords:'memória · cuidado · pertencimento',description:'Câncer é associado à experiência emocional, à memória, às raízes e à construção de abrigo. A água simboliza sensibilidade e vínculo; a modalidade cardinal sugere a iniciativa de proteger e nutrir.',shadow:'Defensividade, retraimento e apego ao passado.',myth:'O caranguejo enviado por Hera aparece em uma versão do ciclo dos trabalhos de Héracles.'},
  {id:'leo',name:'Leão',symbol:'♌',dates:'23 jul – 22 ago',element:'Fogo',modality:'Fixo',ruler:'Sol',keywords:'expressão · criação · presença',description:'Leão é associado à expressão criativa, à vitalidade e ao desejo de participar do mundo de forma autoral. O fogo é a linguagem do entusiasmo e da criação; a modalidade fixa dá continuidade àquilo que se quer irradiar.',shadow:'Orgulho ferido, necessidade de reconhecimento e centralização.',myth:'O Leão de Nemeia, derrotado por Héracles, tornou-se uma das figuras associadas à constelação.'},
  {id:'virgo',name:'Virgem',symbol:'♍',dates:'23 ago – 22 set',element:'Terra',modality:'Mutável',ruler:'Mercúrio',keywords:'análise · técnica · aperfeiçoamento',description:'Virgem é associado à observação minuciosa, ao discernimento, ao trabalho e ao aperfeiçoamento de métodos. Terra indica aplicação prática; a modalidade mutável sugere ajuste e refinamento.',shadow:'Perfeccionismo, autocrítica e excesso de controle.',myth:'A figura da virgem celeste recebeu diferentes identificações na Antiguidade, entre elas Astreia e outras figuras ligadas à colheita.'},
  {id:'libra',name:'Libra',symbol:'♎',dates:'23 set – 22 out',element:'Ar',modality:'Cardinal',ruler:'Vênus',keywords:'relação · proporção · justiça',description:'Libra é associado à negociação, à estética, à reciprocidade e à busca de equilíbrio nas relações. O ar representa troca e perspectiva; a modalidade cardinal inicia acordos e formas de convivência.',shadow:'Indecisão, evitação de conflito e dependência de aprovação.',myth:'A balança é um símbolo antigo de medida e justiça, associado em algumas tradições à figura de Têmis.'},
  {id:'scorpio',name:'Escorpião',symbol:'♏',dates:'23 out – 21 nov',element:'Água',modality:'Fixo',ruler:'Marte / Plutão (moderno)',keywords:'intensidade · transformação · profundidade',description:'Escorpião é associado a processos de perda, transformação, intimidade e investigação do que permanece oculto. A água enfatiza profundidade emocional; a modalidade fixa, concentração e persistência.',shadow:'Desconfiança, controle e dificuldade de soltar ressentimentos.',myth:'O escorpião aparece em narrativas gregas sobre Órion. A leitura simbólica moderna do signo se desenvolveu ao longo de muitas camadas históricas.'},
  {id:'sagittarius',name:'Sagitário',symbol:'♐',dates:'22 nov – 21 dez',element:'Fogo',modality:'Mutável',ruler:'Júpiter',keywords:'busca · horizonte · sentido',description:'Sagitário é associado à exploração, ao estudo, às viagens e à procura de sentido. O fogo representa entusiasmo e visão; a modalidade mutável amplia horizontes e conecta experiências.',shadow:'Exagero, dogmatismo e promessas maiores que a prática.',myth:'O centauro arqueiro é frequentemente associado a Quíron, embora a identificação não seja uniforme em todas as fontes.'},
  {id:'capricorn',name:'Capricórnio',symbol:'♑',dates:'22 dez – 19 jan',element:'Terra',modality:'Cardinal',ruler:'Saturno',keywords:'estrutura · responsabilidade · tempo',description:'Capricórnio é associado à construção de estruturas duradouras, à responsabilidade e à relação com limites e tempo. Terra enfatiza realidade concreta; a modalidade cardinal inicia projetos e sistemas.',shadow:'Rigidez, excesso de cobrança e identificação com produtividade.',myth:'A figura do bode-peixe tem raízes iconográficas antigas e foi associada a divindades e imagens mesopotâmicas, entre outras tradições.'},
  {id:'aquarius',name:'Aquário',symbol:'♒',dates:'20 jan – 18 fev',element:'Ar',modality:'Fixo',ruler:'Saturno / Urano (moderno)',keywords:'coletividade · invenção · ruptura',description:'Aquário é associado a redes, ideias coletivas, experimentação e reorganização social. O ar enfatiza circulação de conceitos; a modalidade fixa dá persistência a visões e projetos.',shadow:'Distanciamento, contrariedade automática e abstração excessiva.',myth:'O aguadeiro foi associado a Ganimedes em tradições greco-romanas, mas a imagem do portador de água é muito mais antiga e transcultural.'},
  {id:'pisces',name:'Peixes',symbol:'♓',dates:'19 fev – 20 mar',element:'Água',modality:'Mutável',ruler:'Júpiter / Netuno (moderno)',keywords:'imaginação · compaixão · dissolução',description:'Peixes é associado à imaginação, à permeabilidade emocional, à espiritualidade e à dissolução de fronteiras. Água representa sensibilidade; a modalidade mutável conecta e transforma experiências.',shadow:'Escapismo, idealização e dificuldade de estabelecer limites.',myth:'Peixes foi relacionado a narrativas de Afrodite e Eros transformados em peixes para escapar de uma ameaça, em uma tradição greco-romana.'}
]

const astrologyBodies = [
  {id:'sol',name:'Sol',symbol:'☉',kind:'Luminar',traditional:'Luminar diurno',meaning:'Identidade, vitalidade, consciência e princípio de centralidade.',inChart:'O signo solar é a posição aparente do Sol no zodíaco no momento do nascimento. Na linguagem astrológica moderna, costuma ser relacionado à identidade e à expressão consciente.',history:'O Sol foi central em cosmologias de muitas sociedades. Na astrologia helenística, era um dos sete astros tradicionais, ao lado da Lua e dos cinco planetas visíveis.'},
  {id:'lua',name:'Lua',symbol:'☽',kind:'Luminar',traditional:'Luminar noturno',meaning:'Ritmo, memória, necessidades, hábitos e experiência subjetiva.',inChart:'A posição da Lua é calculada pelo zodíaco e pela hora do nascimento. É interpretada como uma camada simbólica ligada às respostas emocionais e aos padrões de cuidado.',history:'Calendários lunares e observações das fases da Lua aparecem em registros antigos da Mesopotâmia, Egito, China e outras regiões.'},
  {id:'mercurio',name:'Mercúrio',symbol:'☿',kind:'Planeta pessoal',traditional:'Benéfico/maléfico conforme contexto',meaning:'Linguagem, raciocínio, aprendizagem, comércio e deslocamento.',inChart:'O signo de Mercúrio é interpretado como estilo de comunicação e processamento de informação. A casa e os aspectos modificam a leitura.',history:'Associado a Hermes na tradição greco-romana, mensageiro, viajante e mediador. A identificação entre deuses e planetas foi construída historicamente.'},
  {id:'venus',name:'Vênus',symbol:'♀',kind:'Planeta pessoal',traditional:'Benéfico',meaning:'Atração, prazer, valores, beleza, vínculo e negociação.',inChart:'Na interpretação natal, Vênus é usada para explorar preferências afetivas, estéticas e formas de troca, não para determinar relações.',history:'Vênus foi associada a Afrodite no mundo greco-romano e a divindades como Inanna/Ishtar em contextos mesopotâmicos, sem equivalência simples entre elas.'},
  {id:'marte',name:'Marte',symbol:'♂',kind:'Planeta pessoal',traditional:'Maléfico',meaning:'Ação, conflito, coragem, desejo e afirmação.',inChart:'Marte é interpretado como modo de agir, perseguir objetivos e lidar com tensão. As leituras variam conforme tradição e contexto do mapa.',history:'O planeta recebeu o nome romano do deus da guerra. Em outras culturas, o astro teve nomes e associações próprias.'},
  {id:'jupiter',name:'Júpiter',symbol:'♃',kind:'Planeta social',traditional:'Benéfico',meaning:'Expansão, estudo, lei, confiança, abundância e horizonte.',inChart:'Júpiter é interpretado como campo de crescimento, crenças e busca de significado. Não representa garantia de sorte ou sucesso.',history:'Na astrologia tradicional, Júpiter é o grande benéfico. Sua associação com Zeus/Júpiter reflete a tradição greco-romana.'},
  {id:'saturno',name:'Saturno',symbol:'♄',kind:'Planeta social',traditional:'Maléfico',meaning:'Tempo, limite, estrutura, responsabilidade, maturação e disciplina.',inChart:'Saturno é lido como área de exigência, compromisso e construção gradual. A interpretação pode enfatizar dificuldades, mas também competência e estabilidade.',history:'Na cosmologia antiga, Saturno era o planeta visível mais distante. Foi associado ao tempo e à figura romana de Saturno, em diálogo com Cronos.'},
  {id:'urano',name:'Urano',symbol:'♅',kind:'Planeta transaturnino',traditional:'Uso moderno',meaning:'Ruptura, inovação, independência e mudança súbita.',inChart:'Urano integra a astrologia moderna, mas não pertence ao sistema clássico dos sete astros visíveis. É frequentemente associado a transformações e experimentação.',history:'Descoberto telescopicamente em 1781, Urano foi incorporado posteriormente às interpretações astrológicas modernas.'},
  {id:'netuno',name:'Netuno',symbol:'♆',kind:'Planeta transaturnino',traditional:'Uso moderno',meaning:'Imaginação, ideal, dissolução, espiritualidade e ambiguidade.',inChart:'Netuno é usado em correntes modernas para pensar imaginação, idealização e fronteiras difusas. Sua interpretação não é universal entre astrólogos.',history:'Descoberto em 1846, Netuno foi nomeado em referência ao deus romano do mar e incorporado à astrologia moderna.'},
  {id:'plutao',name:'Plutão',symbol:'♇',kind:'Planeta anão',traditional:'Uso moderno',meaning:'Poder, profundidade, crise, regeneração e transformação.',inChart:'Plutão é um corpo celeste classificado astronomicamente como planeta anão. Na astrologia moderna, costuma representar processos intensos e transformações coletivas ou pessoais.',history:'Identificado em 1930 e reclassificado como planeta anão pela União Astronômica Internacional em 2006. A astrologia moderna mantém seu uso simbólico.'}
]

const astrologyHouses = [
  ['Identidade e corpo','A experiência de começar, a presença, a aparência e a maneira de ocupar o mundo.'],
  ['Recursos e valores','Dinheiro, posses, sustento, habilidades e aquilo que uma pessoa considera valioso.'],
  ['Comunicação e entorno','Aprendizagem cotidiana, linguagem, irmãos, vizinhança e deslocamentos curtos.'],
  ['Raízes e intimidade','Casa, família, ancestralidade, memória e a base emocional da vida.'],
  ['Criação e prazer','Expressão criativa, brincadeira, romances, lazer e relação com a própria autoria.'],
  ['Rotina e trabalho cotidiano','Hábitos, tarefas, serviço, saúde no sentido tradicional do tema e organização diária.'],
  ['Parcerias e acordos','Relações significativas, casamento, contratos, alianças e conflitos entre pessoas.'],
  ['Transformações e recursos compartilhados','Heranças, dívidas, intimidade, dependência, perdas e processos de mudança.'],
  ['Conhecimento e horizontes','Filosofia, religião, estudos avançados, viagens longas e visões de mundo.'],
  ['Carreira e vida pública','Vocação, reputação, autoridade, responsabilidades e participação pública.'],
  ['Amizades e projetos coletivos','Grupos, redes, causas, colaboração e expectativas para o futuro.'],
  ['Recolhimento e invisível','Retiro, instituições, bastidores, imaginação, espiritualidade e limites pessoais.']
].map(([name,meaning],i)=>({number:i+1,name,meaning}))

const astrologyAspects = [
  {name:'Conjunção',angle:'0°',symbol:'☌',meaning:'Dois pontos ocupam posições muito próximas no zodíaco. Na leitura simbólica, seus temas se combinam e ganham intensidade; o resultado depende dos astros envolvidos.'},
  {name:'Sextil',angle:'60°',symbol:'⚹',meaning:'Relação tradicionalmente associada a cooperação, oportunidade e troca. Costuma ser lida como uma possibilidade que exige participação.'},
  {name:'Quadratura',angle:'90°',symbol:'□',meaning:'Relação de tensão entre funções ou necessidades. Na interpretação, pode indicar atrito, esforço e necessidade de reorganização.'},
  {name:'Trígono',angle:'120°',symbol:'△',meaning:'Relação tradicionalmente associada a fluidez e facilidade entre pontos. Pode simbolizar recursos naturais, mas também zonas de acomodação.'},
  {name:'Oposição',angle:'180°',symbol:'☍',meaning:'Dois pontos se encontram em lados opostos do zodíaco. É interpretada como polaridade, confronto, espelhamento e busca de integração.'}
]

const astrologyTraditions = [
  {name:'Mesopotâmica',period:'II milênio a.C. em diante',description:'Observação sistemática do céu, séries de presságios e registros de fenômenos celestes. Os sinais eram interpretados sobretudo em relação ao reino, à agricultura e à ordem política; horóscopos individuais aparecem mais tarde.',note:'Não era simplesmente o horóscopo de doze signos popular hoje.'},
  {name:'Egípcia',period:'Antiguidade faraônica e greco-romana',description:'Calendários, decanos, astronomia sacerdotal e imagens celestes integravam práticas religiosas e medição do tempo. O Egito também participou do ambiente cultural em que se desenvolveu a astrologia helenística.',note:'Os decanos egípcios não são idênticos aos doze signos modernos.'},
  {name:'Helenística',period:'A partir dos últimos séculos a.C.',description:'Sistema desenvolvido no Mediterrâneo oriental, combinando elementos babilônicos, egípcios e concepções gregas. Consolidou técnicas como casas, signos, planetas, aspectos e interpretação natal.',note:'É uma das principais raízes da astrologia ocidental contemporânea.'},
  {name:'Persa e árabe',period:'Antiguidade tardia e Idade Média',description:'Estudiosos traduziram, preservaram, criticaram e desenvolveram técnicas astrológicas e astronômicas. Textos em árabe circularam por redes intelectuais que ligavam Bagdá, Pérsia, Norte da África e al-Andalus.',note:'A transmissão foi uma criação intelectual ativa, não mera cópia da Antiguidade.'},
  {name:'Indiana (Jyotisha)',period:'Tradição antiga em desenvolvimento contínuo',description:'Jyotisha reúne calendários, astronomia matemática e sistemas de interpretação. A astrologia natal indiana frequentemente utiliza zodíaco sideral, nakshatras lunares, dashas e técnicas próprias.',note:'Não deve ser tratada como uma versão equivalente da astrologia ocidental.'},
  {name:'Chinesa',period:'Longa história imperial',description:'Sistemas chineses incluem ciclos calendáricos, ramos terrestres, troncos celestes, animais do zodíaco e práticas de seleção de datas. O Zi Wei Dou Shu e o Ba Zi são tradições distintas.',note:'O zodíaco chinês é organizado por ciclos e calendários, não pelos mesmos doze setores da eclíptica ocidental.'},
  {name:'Ocidental moderna',period:'Séculos XIX–XXI',description:'Releituras psicológicas, espiritualistas e humanistas ampliaram o uso de planetas descobertos recentemente, como Urano, Netuno e Plutão. A astrologia contemporânea é plural e reúne correntes que discordam entre si.',note:'Não existe uma única escola moderna ou interpretação consensual.'}
]

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [selectedPerson, setSelectedPerson] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(0)
  const [selectedNorseEvent, setSelectedNorseEvent] = useState(0)
  const [selectedCharacter, setSelectedCharacter] = useState(null)
  const [showFamilyTree, setShowFamilyTree] = useState(false)
  const [showGreekCharacters, setShowGreekCharacters] = useState(false)
  const [readingProgress, setReadingProgress] = useState(0)
  const [activeSection, setActiveSection] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [isReadingMode, setIsReadingMode] = useState(false)
  const [astroTab, setAstroTab] = useState('visao-geral')
  const [selectedAstroSign, setSelectedAstroSign] = useState('aries')
  const [selectedAstroBody, setSelectedAstroBody] = useState('sol')
  const [selectedAstroHouse, setSelectedAstroHouse] = useState(1)
  const [savedTopics, setSavedTopics] = useState(() => {
  return JSON.parse(localStorage.getItem('arcana-favorites') || '[]')
})

const [readingHistory, setReadingHistory] = useState(() => {
  return JSON.parse(localStorage.getItem('arcana-history') || '[]')
})
  useEffect(() => {
  localStorage.setItem('arcana-favorites', JSON.stringify(savedTopics))
}, [savedTopics])

useEffect(() => {
  localStorage.setItem('arcana-history', JSON.stringify(readingHistory))
}, [readingHistory])

useEffect(() => {
  if (!selectedTopic) return

  setReadingHistory((previous) => [
    selectedTopic,
    ...previous.filter((topic) => topic !== selectedTopic)
  ].slice(0, 8))
}, [selectedTopic])

useEffect(() => {
  if (selectedTopic !== 'Mitologia nórdica') return
  const urls = [
    norseEvents[selectedNorseEvent]?.image,
    norseEvents[selectedNorseEvent + 1]?.image,
    norseEvents[Math.max(0, selectedNorseEvent - 1)]?.image,
    ...norseCharacters.slice(0, 8).map((character) => character.image)
  ].filter(Boolean)
  urls.forEach((url) => {
    if (norsePreloadCache.has(url)) return
    norsePreloadCache.add(url)
    const image = new Image()
    image.decoding = 'async'
    image.src = url
  })
}, [selectedTopic, selectedNorseEvent])

const toggleSavedTopic = (topic) => {
  setSavedTopics((previous) =>
    previous.includes(topic)
      ? previous.filter((item) => item !== topic)
      : [...previous, topic]
  )
}
  const goHome = () => {
    setIsReadingMode(false)
    setSelectedPerson(null)
    setSearchQuery('')
    setSelectedCategory(null)
    setSelectedTopic(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openCategory = (category) => {
    setIsReadingMode(false)
    setSelectedPerson(null)
    setSelectedCategory(category)
    setSelectedTopic(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openTopic = (topic) => {
    setIsReadingMode(false)
    setSelectedPerson(null)
    setSelectedTopic(topic)
    if (topic === 'Astrologia') setAstroTab('visao-geral')
    setSelectedEvent(0)
    setShowFamilyTree(false)
    setShowGreekCharacters(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  
  const currentEvent = events[selectedEvent]

  const matchedTopicContent = Object.entries(topicContents).find(
    ([title]) => title.trim().toLowerCase() === selectedTopic?.trim().toLowerCase()
  )?.[1]
  const personalityCollection = personalityCollections[selectedTopic]
  const currentTopicContent = matchedTopicContent || (personalityCollection ? {
    eyebrow: `PERSONALIDADES / ${selectedTopic.toUpperCase()}`,
    title: selectedTopic,
    period: 'Trajetórias individuais · contextos históricos diversos',
    area: 'Biografias, obras, projetos e legado',
    readingTime: 'ACERVO EM EXPANSÃO',
    subtitle: 'Pessoas, criações e acontecimentos que deixaram marcas na história.',
    image: personalityCollection.image,
    imageAlt: `Imagem de abertura da coleção ${selectedTopic}`,
    artwork: 'ARCANA · Galeria de personalidades',
    introduction: personalityCollection.intro,
    sections: [],
    references: [
      { title: 'Biografias e documentos históricos', institution: 'Fontes primárias, acervos públicos e instituições de pesquisa', url: 'https://www.britannica.com/' },
      { title: 'Acervo de imagens e documentos', institution: 'Wikimedia Commons · imagens de domínio público e licenças abertas', url: 'https://commons.wikimedia.org/' }
    ]
  } : null)

  const searchItems = [
    ...categories.map((category) => ({
      type: 'category', title: category.name, detail: 'Categoria', category
    })),
    ...categories.flatMap((category) => category.topics.map((title) => ({
      type: 'topic', title, detail: category.name, category
    }))),
    ...characters.map((character) => ({
      type: 'character', title: character.name, detail: `Personagem · ${character.type}`, character
    })),
    ...events.map((event, index) => ({
      type: 'event', title: event.title, detail: 'Acontecimento da mitologia grega', index
    }))
  ]

  const normalizedQuery = normalizeSearchText(searchQuery.trim())
  const filteredSearchResults = normalizedQuery
    ? searchItems.filter((item) =>
        normalizeSearchText(`${item.title} ${item.detail}`).includes(normalizedQuery)
      ).slice(0, 9)
    : []

  const handleSearchSelect = (item) => {
    setIsReadingMode(false)
    setSearchQuery('')
    setSelectedCharacter(null)
    setShowFamilyTree(false)
    setShowGreekCharacters(false)
    if (item.type === 'category') {
      setSelectedCategory(item.category)
      setSelectedTopic(null)
    } else if (item.type === 'topic') {
      setSelectedCategory(item.category)
      setSelectedTopic(item.title)
      setSelectedEvent(0)
    } else if (item.type === 'character') {
      setSelectedCategory(categories[0])
      setSelectedTopic('Mitologia grega')
      setSelectedCharacter(item.character)
      setSelectedEvent(0)
    } else if (item.type === 'event') {
      setSelectedCategory(categories[0])
      setSelectedTopic('Mitologia grega')
      setSelectedEvent(item.index)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentRelatedTopics = (selectedTopic === 'Filosofias pelo mundo' ? [] : (relatedTopicSuggestions[selectedTopic] || []))
    .map((item) => ({
      ...item,
      categoryData: categories.find((category) => category.name === item.category)
    }))
    .filter((item) => item.categoryData?.topics.includes(item.title))

  const openRelatedTopic = (item) => {
    const destinationCategory = item.categoryData || categories.find((category) => category.name === item.category)
    setSelectedCategory(destinationCategory || categories.find((category) => category.name === 'Filosofia'))
    setSelectedTopic(item.title)
    setSelectedCharacter(null)
    setIsReadingMode(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    if (!currentTopicContent) {
      setReadingProgress(0)
      setActiveSection(0)
      return
    }

    const updateReading = () => {
      const article = document.querySelector('.topic-article')
      const sections = document.querySelectorAll('.topic-section')

      if (!article) return

      const rect = article.getBoundingClientRect()
      const total = article.offsetHeight - window.innerHeight
      const progress = total > 0
        ? Math.min(100, Math.max(0, (-rect.top / total) * 100))
        : 0

      setReadingProgress(progress)

      sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= 180) {
          setActiveSection(index)
        }
      })
    }

    window.addEventListener('scroll', updateReading)
    updateReading()

    return () => {
      window.removeEventListener('scroll', updateReading)
    }
  }, [currentTopicContent])




  const egyptEventIndex = Math.min(selectedNorseEvent, egyptEvents.length - 1)

  return (
    <div className={`app ${isReadingMode ? 'reading-mode' : ''}`}>
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-symbol">A</span>
          <span>ARCANA</span>
        </div>
        <p className="side-label">BIBLIOTECA</p>
        <nav>
          <a className={!selectedCategory ? 'nav-link active' : 'nav-link'} href="#inicio" onClick={goHome}>⌂ <span>Início</span></a>
          <a className={selectedCategory ? 'nav-link active' : 'nav-link'} href="#categorias" onClick={goHome}>▦ <span>Explorar</span></a>
          <a className="nav-link" href="#destaque" onClick={goHome}>✧ <span>Descobertas</span></a>
        </nav>
        <div className="sidebar-bottom">
          <div className="side-line" />
          <p>O conhecimento é infinito.</p>
          <span>VERSÃO 01.0</span>
        </div>
      </aside>

      <main className="main-content" id="inicio">
        <header className="topbar">
          <span className="breadcrumb">BIBLIOTECA / {selectedTopic ? selectedTopic.toUpperCase() : selectedCategory ? selectedCategory.name.toUpperCase() : 'INÍCIO'}</span>
          <div className="global-search">
            <span className="global-search-icon" aria-hidden="true">⌕</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setSearchQuery('')
                if (event.key === 'Enter' && filteredSearchResults[0]) handleSearchSelect(filteredSearchResults[0])
              }}
              placeholder="Buscar no ARCANA..."
              aria-label="Buscar no ARCANA"
            />
            {searchQuery && (
              <button className="global-search-clear" onClick={() => setSearchQuery('')} aria-label="Limpar busca">×</button>
            )}
            {searchQuery.trim() && (
              <div className="global-search-results">
                {filteredSearchResults.length ? filteredSearchResults.map((item, index) => (
                  <button key={`${item.type}-${item.title}-${index}`} onClick={() => handleSearchSelect(item)}>
                    <span className="search-result-type">{item.type === 'category' ? 'CATEGORIA' : item.type === 'topic' ? 'TEMA' : item.type === 'character' ? 'PERSONAGEM' : 'ACONTECIMENTO'}</span>
                    <strong>{item.title}</strong>
                    <small>{item.detail}</small>
                  </button>
                )) : <p className="search-no-results">Nenhum resultado encontrado.</p>}
              </div>
            )}
          </div>
          <span className="edition">ENCICLOPÉDIA DO CONHECIMENTO</span>
        </header>

        {selectedTopic === 'Astrologia' ? (
          <section className="category-page astrology-atlas">
            <button className="back-button" onClick={() => { setSelectedTopic(null); setAstroTab('visao-geral') }}>← VOLTAR ÀS CIÊNCIAS</button>
            <header className="astro-hero">
              <div className="astro-hero-stars" aria-hidden="true">✦　·　✧　　　✦　　·　✧</div>
              <div className="astro-hero-copy">
                <span className="eyebrow">ARCANA / CIÊNCIAS / ATLAS ASTROLÓGICO</span>
                <span className="astro-kicker">CARTOGRAFIA SIMBÓLICA DO CÉU</span>
                <h1>O céu como<br/><i>linguagem.</i></h1>
                <p>Uma jornada pela história, pelos símbolos e pelos sistemas que diferentes culturas construíram para interpretar os movimentos celestes e relacioná-los à experiência humana.</p>
                <div className="astro-hero-stats"><span><b>12</b> signos</span><span><b>10</b> corpos celestes</span><span><b>12</b> casas</span><span><b>7</b> tradições</span></div>
              </div>
              <div className="astro-wheel-art" aria-label="Roda zodiacal ilustrativa">
                <div className="astro-wheel-ring astro-wheel-ring-outer"></div><div className="astro-wheel-ring astro-wheel-ring-inner"></div>
                <div className="astro-wheel-cross"></div><div className="astro-wheel-center">✧</div>
                {astrologySigns.map((sign,index)=><span key={sign.id} className="astro-wheel-glyph" style={{'--angle': `${index * 30}deg`, '--counter-angle': `${index * -30}deg`}}>{sign.symbol}</span>)}
              </div>
              <span className="astro-hero-caption">ZODÍACO TROPICAL · REPRESENTAÇÃO SIMBÓLICA</span>
            </header>
            <div className="astro-editorial-note"><b>UM ACERVO, DUAS LENTES</b><p>A astrologia é estudada aqui como tradição histórica, simbólica e cultural. Suas interpretações não são leis científicas comprovadas nem substituem a astronomia, que investiga fisicamente os corpos celestes por métodos científicos.</p></div>
            <nav className="astro-nav" aria-label="Seções do atlas astrológico">
              {[
                ['visao-geral','Visão geral'],['zodiaco','O zodíaco'],['planetas','Planetas'],['casas','Casas'],['aspectos','Aspectos'],['mapa','Mapa astral'],['tradições','Tradições'],['tecnicas','Técnicas e ciclos']
              ].map(([id,label])=><button key={id} className={astroTab===id?'active':''} onClick={()=>setAstroTab(id)}>{label}</button>)}
            </nav>

            {astroTab === 'visao-geral' && <>
              <section className="astro-section-heading"><span className="eyebrow">PORTAL DE EXPLORAÇÃO / 01</span><h2>Entre no universo astrológico</h2><p>Comece pelos elementos que formam a gramática de um mapa e avance pelas diferentes tradições que deram significado ao céu.</p></section>
              <div className="astro-entry-grid">
                {[
                  ['zodiaco','♈','O zodíaco','Doze signos, quatro elementos e três modalidades.'],
                  ['planetas','☉','Os corpos celestes','Luminares e planetas: funções simbólicas e história.'],
                  ['casas','⌂','As doze casas','Os campos da experiência representados no mapa.'],
                  ['aspectos','△','Aspectos planetários','Ângulos, relações, tensões e combinações.'],
                  ['mapa','◎','O mapa astral','Como os elementos se organizam em uma carta natal.'],
                  ['tradições','✧','Astrologias pelo mundo','Sistemas mesopotâmicos, helenísticos, indianos e chineses.'],
                  ['tecnicas','⌁','Técnicas e ciclos','Retrogradação, trânsitos, dignidades, nodos e ciclos.']
                ].map(([tab,symbol,title,description])=><button key={tab} className="astro-entry-card" onClick={()=>setAstroTab(tab)}><span>{symbol}</span><h3>{title}</h3><p>{description}</p><b>EXPLORAR ↗</b></button>)}
              </div>
              <section className="astro-history-feature">
                <div><span className="eyebrow">PONTO DE PARTIDA / HISTÓRIA</span><h2>Antes do horóscopo, havia a observação do céu.</h2><p>Na Mesopotâmia, escribas registravam fenômenos celestes e organizavam séries de presságios. Ao longo dos séculos, essas práticas se transformaram. A astrologia natal individual ganhou forma em contextos babilônicos e helenísticos, e depois circulou por redes persas, árabes, indianas e europeias.</p><button onClick={()=>setAstroTab('tradições')}>PERCORRER A HISTÓRIA ↗</button></div>
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/MulApin-BritishMuseum.jpg?width=1100" alt="Tábua cuneiforme mesopotâmica relacionada à observação astronômica" onError={e=>{e.currentTarget.style.display='none'}}/>
              </section>
              <section className="astro-section-heading"><span className="eyebrow">LEITURA DO CÉU / CONCEITOS-CHAVE</span><h2>As peças de uma carta natal</h2></section>
              <div className="astro-concept-strip"><div><b>PLANETAS</b><p>O que está em foco: funções e temas simbólicos.</p></div><div><b>SIGNOS</b><p>Como a função é expressa: qualidades e estilos.</p></div><div><b>CASAS</b><p>Onde a experiência é situada: campos da vida.</p></div><div><b>ASPECTOS</b><p>Como os pontos se relacionam: ângulos e diálogos.</p></div></div>
            </>}

            {astroTab === 'zodiaco' && <section className="astro-explorer-section">
              <div className="astro-section-heading"><span className="eyebrow">ATLAS ZODIACAL / 12 ARQUÉTIPOS</span><h2>Os doze signos</h2><p>Selecione um signo para explorar sua posição no zodíaco tropical, elemento, modalidade, regência tradicional e interpretações simbólicas. As datas são aproximadas e podem variar ligeiramente conforme o ano e o fuso.</p></div>
              <div className="astro-sign-layout"><div className="astro-sign-grid">{astrologySigns.map(sign=><button key={sign.id} onClick={()=>setSelectedAstroSign(sign.id)} className={selectedAstroSign===sign.id?'selected':''}><span>{sign.symbol}</span><b>{sign.name}</b><small>{sign.dates}</small></button>)}</div>
              {(()=>{const sign=astrologySigns.find(item=>item.id===selectedAstroSign)||astrologySigns[0];return <article className="astro-sign-detail"><span className="astro-detail-symbol">{sign.symbol}</span><span className="eyebrow">SIGNO / {sign.modality.toUpperCase()} · {sign.element.toUpperCase()}</span><h3>{sign.name}</h3><p className="astro-sign-keywords">{sign.keywords}</p><div className="astro-fact-grid"><div><small>ELEMENTO</small><b>{sign.element}</b></div><div><small>MODALIDADE</small><b>{sign.modality}</b></div><div><small>REGÊNCIA</small><b>{sign.ruler}</b></div><div><small>PERÍODO APROXIMADO</small><b>{sign.dates}</b></div></div><h4>Leitura simbólica</h4><p>{sign.description}</p><h4>Possíveis desafios na tradição</h4><p>{sign.shadow}</p><h4>Camada mitológica</h4><p>{sign.myth}</p><small className="astro-caveat">Interpretação histórica e simbólica. Não descreve personalidade de forma científica ou determinista.</small></article>})()}</div>
              <div className="astro-editorial-note"><b>SIGNOS E CONSTELAÇÕES</b><p>Os signos do zodíaco tropical são doze divisões matemáticas iguais da eclíptica. As constelações astronômicas são agrupamentos aparentes de estrelas com áreas e limites diferentes. Os signos não correspondem exatamente às constelações atuais.</p></div>
              <div className="astro-elements"><div><b>🔥 FOGO</b><span>Áries · Leão · Sagitário</span><p>Energia, iniciativa, expressão e entusiasmo.</p></div><div><b>🌱 TERRA</b><span>Touro · Virgem · Capricórnio</span><p>Materialidade, consistência, cultivo e estrutura.</p></div><div><b>🌬️ AR</b><span>Gêmeos · Libra · Aquário</span><p>Ideias, linguagem, relações e circulação.</p></div><div><b>🌊 ÁGUA</b><span>Câncer · Escorpião · Peixes</span><p>Vínculo, memória, sensibilidade e imaginação.</p></div></div>
            </section>}

            {astroTab === 'planetas' && <section className="astro-explorer-section"><div className="astro-section-heading"><span className="eyebrow">CORPOS CELESTES / 10 PERFIS</span><h2>Os planetas e seus significados</h2><p>Na astrologia, os corpos celestes são interpretados como funções simbólicas. A classificação astronômica atual e a classificação astrológica tradicional não são idênticas.</p></div><div className="astro-body-layout"><div className="astro-body-list">{astrologyBodies.map(body=><button key={body.id} className={selectedAstroBody===body.id?'selected':''} onClick={()=>setSelectedAstroBody(body.id)}><span>{body.symbol}</span><b>{body.name}</b><small>{body.kind}</small></button>)}</div>{(()=>{const body=astrologyBodies.find(item=>item.id===selectedAstroBody)||astrologyBodies[0];return <article className="astro-body-detail"><span className="astro-detail-symbol">{body.symbol}</span><span className="eyebrow">{body.kind.toUpperCase()} / PERFIL CELESTE</span><h3>{body.name}</h3><p className="astro-sign-keywords">{body.meaning}</p><div className="astro-body-meta"><span>STATUS NA TRADIÇÃO</span><b>{body.traditional}</b></div><h4>Interpretação no mapa</h4><p>{body.inChart}</p><h4>História e contexto</h4><p>{body.history}</p></article>})()}</div></section>}

            {astroTab === 'casas' && <section className="astro-explorer-section"><div className="astro-section-heading"><span className="eyebrow">TOPOGRAFIA DA CARTA / 12 CASAS</span><h2>As doze casas astrológicas</h2><p>As casas dividem o mapa em doze setores relacionados a diferentes áreas da experiência. Seu cálculo depende do horário e local de nascimento e do sistema de casas utilizado.</p></div><div className="astro-house-layout"><div className="astro-house-wheel">{astrologyHouses.map(house=><button key={house.number} className={selectedAstroHouse===house.number?'selected':''} style={{'--angle': `${(house.number-1) * 30}deg`, '--counter-angle': `${(house.number-1) * -30}deg`}} onClick={()=>setSelectedAstroHouse(house.number)}><b>{String(house.number).padStart(2,'0')}</b><span>{house.name.split(' ')[0]}</span></button>)}<div className="astro-house-center">AS<br/>12<br/>CASAS</div></div><article className="astro-house-detail"><span className="eyebrow">CASA {String(selectedAstroHouse).padStart(2,'0')} / CAMPO DE EXPERIÊNCIA</span><h3>{astrologyHouses[selectedAstroHouse-1].name}</h3><p>{astrologyHouses[selectedAstroHouse-1].meaning}</p><small>Na leitura de um mapa, a casa é interpretada em conjunto com o signo que a inicia, eventuais planetas nela posicionados e os aspectos relevantes. Não deve ser lida isoladamente.</small></article></div></section>}

            {astroTab === 'aspectos' && <section className="astro-explorer-section"><div className="astro-section-heading"><span className="eyebrow">GEOMETRIA SIMBÓLICA / ASPECTOS</span><h2>Os ângulos entre os astros</h2><p>Aspectos são relações angulares entre pontos do mapa. Os cinco abaixo são chamados aspectos maiores na tradição ocidental, embora escolas variem em orbes e critérios.</p></div><div className="astro-aspect-grid">{astrologyAspects.map(aspect=><article key={aspect.name}><span>{aspect.symbol}</span><small>{aspect.angle}</small><h3>{aspect.name}</h3><p>{aspect.meaning}</p></article>)}</div></section>}

            {astroTab === 'mapa' && <section className="astro-explorer-section"><div className="astro-section-heading"><span className="eyebrow">MÉTODO DE LEITURA / CARTA NATAL</span><h2>Como interpretar um mapa astral</h2><p>Uma carta natal é um diagrama calculado para um momento e lugar específicos. Não é uma previsão automática nem se resume ao signo solar.</p></div><div className="astro-map-steps">{[['01','Registrar os dados','Data, horário e local de nascimento são usados para calcular posições celestes e o horizonte local. Horários imprecisos podem alterar especialmente o Ascendente e as casas.'],['02','Localizar os luminares','Sol e Lua são lidos em conjunto, considerando signo, casa e relações com outros pontos.'],['03','Examinar o Ascendente','O Ascendente é o signo que se elevava no horizonte leste no instante e local do nascimento, dentro do sistema de cálculo adotado.'],['04','Ler planetas e casas','Observe quais planetas ocupam cada casa e quais signos iniciam os setores. Nenhum fator deve ser interpretado sozinho.'],['05','Observar os aspectos','Ângulos entre planetas são usados para construir relações simbólicas de cooperação, tensão ou combinação.'],['06','Contextualizar a tradição','Zodíaco tropical ou sideral, sistema de casas e escola interpretativa mudam a leitura. Sempre identifique qual método está sendo usado.']].map(([n,title,text])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="astro-editorial-note"><b>UM LIMITE IMPORTANTE</b><p>Este atlas é educativo e não calcula posições planetárias em tempo real nem gera uma carta natal personalizada. Para isso, seriam necessários dados astronômicos precisos, fuso histórico, coordenadas e um método de cálculo claramente identificado.</p></div></section>}

            {astroTab === 'tecnicas' && <section className="astro-explorer-section"><div className="astro-section-heading"><span className="eyebrow">FERRAMENTAS DE INTERPRETAÇÃO / MÉTODOS</span><h2>Técnicas, ciclos e vocabulário</h2><p>Além dos signos, planetas e casas, diferentes escolas usam técnicas para descrever ciclos, condições planetárias e relações com o tempo. Os conceitos abaixo não são universais: sua aplicação depende da tradição adotada.</p></div><div className="astro-technique-grid">{[
              ['Movimento retrógrado','Quando observado da Terra, um planeta parece inverter temporariamente sua direção em relação ao fundo de estrelas. É um efeito aparente produzido pelas posições e velocidades orbitais relativas, não uma inversão física da órbita. Na astrologia, costuma receber leituras de revisão, retorno ou interiorização.'],
              ['Trânsitos','Comparação entre as posições celestes de um período e os pontos de uma carta natal. Na astrologia, são usados para construir narrativas sobre ciclos e momentos; não constituem previsões científicas de acontecimentos.'],
              ['Domicílio e regência','Na astrologia tradicional, cada planeta rege determinados signos. O conceito descreve uma relação simbólica de afinidade dentro do sistema, não uma influência física demonstrada.'],
              ['Exaltação e queda','Alguns signos são considerados posições de exaltação ou queda para certos planetas. Essas dignidades formam uma hierarquia técnica usada por escolas tradicionais para avaliar condição e expressão planetária.'],
              ['Nodos lunares','Os nodos são os pontos em que a órbita aparente da Lua cruza a eclíptica. São importantes para eclipses; algumas tradições astrológicas atribuem a eles significados simbólicos próprios.'],
              ['Decanos','Cada signo pode ser subdividido em três partes de dez graus. Decanos têm histórias diferentes em tradições egípcias, helenísticas e medievais, com sistemas de regência que nem sempre coincidem.'],
              ['Retorno solar','Carta calculada para o momento em que o Sol retorna à mesma longitude zodiacal que ocupava no nascimento. Algumas correntes interpretam o mapa como tema simbólico do ciclo anual seguinte.'],
              ['Zodíaco tropical e sideral','O tropical toma como referência o equinócio e os pontos sazonais; o sideral utiliza uma referência ligada às estrelas. A precessão dos equinócios faz com que os dois sistemas se afastem gradualmente.']
            ].map(([title,text],index)=><article key={title}><span>{String(index+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="astro-editorial-note"><b>CONSTELAÇÕES NÃO SÃO SIGNOS</b><p>Na astrologia tropical ocidental, os doze signos são setores iguais de 30 graus contados a partir do equinócio de março. As constelações astronômicas têm tamanhos desiguais e limites oficiais próprios. A coincidência histórica dos nomes não torna os dois sistemas equivalentes.</p></div></section>}

            {astroTab === 'tradições' && <section className="astro-explorer-section"><div className="astro-section-heading"><span className="eyebrow">HISTÓRIA COMPARADA / CULTURAS DO CÉU</span><h2>Astrologias pelo mundo</h2><p>Não existiu uma astrologia única. Diferentes sociedades observaram o céu e criaram sistemas próprios, com funções, calendários, técnicas e cosmologias distintas.</p></div><div className="astro-tradition-list">{astrologyTraditions.map((tradition,index)=><article key={tradition.name}><span>{String(index+1).padStart(2,'0')}</span><div><small>{tradition.period}</small><h3>{tradition.name}</h3><p>{tradition.description}</p><b>{tradition.note}</b></div></article>)}</div></section>}

            <footer className="astro-sources"><span className="eyebrow">FONTES E LEITURAS / PESQUISA HISTÓRICA</span><h2>Continue investigando</h2><div><a href="https://academic.oup.com/edited-volume/62111/chapter/549096059" target="_blank" rel="noreferrer">Astrology in Ancient Greek and Roman Culture <small>Oxford Research Encyclopedia</small> ↗</a><a href="https://www.cambridge.org/core/books/heavenly-writing/481E4E18C78D40097BC8368BC2C859AD" target="_blank" rel="noreferrer">The Heavenly Writing <small>Cambridge University Press · Francesca Rochberg</small> ↗</a><a href="https://www.iranicaonline.org/articles/zodiac/" target="_blank" rel="noreferrer">Zodiac <small>Encyclopaedia Iranica · Antonio Panaino</small> ↗</a><a href="https://blogs.fu-berlin.de/knowtheancients/" target="_blank" rel="noreferrer">Know the Ancients <small>Freie Universität Berlin</small> ↗</a><a href="https://www.britishmuseum.org/collection" target="_blank" rel="noreferrer">Coleções e objetos históricos <small>The British Museum</small> ↗</a></div><p>O ARCANA distingue documentação histórica, reconstruções acadêmicas e interpretações próprias de cada tradição. A astrologia é apresentada como objeto de estudo cultural, não como ciência empírica validada.</p></footer>
          </section>
        ) : selectedTopic === 'Mitologia nórdica' ? (
          <section className={`category-page norse-atlas ${showFamilyTree ? 'norse-genealogy-mode' : ''}`} style={{'--norse-backdrop': `url("${norseEvents[selectedNorseEvent]?.image || topicVisuals['Mitologia nórdica']}")`}}>
            <button className="back-button" onClick={() => setSelectedTopic(null)}>← VOLTAR A MITOLOGIAS</button>
            <header className="greek-page-hero norse-page-hero">
              <div className="greek-page-hero-copy">
                <span className="eyebrow">ENCICLOPÉDIA / MITOLOGIA / ESCANDINÁVIA</span>
                <span className="greek-hero-kicker">COSMOGONIA · ÆSIR · VANIR · JÖTNAR</span>
                <h1 className="category-page-title">Os mundos da mitologia nórdica</h1>
                <p className="category-intro">Do vazio de Ginnungagap ao Ragnarök, das linhagens de deuses e gigantes às jornadas entre os nove mundos. Uma narrativa sobre destino, sabedoria, conflito e renovação.</p>
                <div className="greek-hero-stats">
                  <span><strong>{norseEvents.length}</strong> episódios</span>
                  <span><strong>{norseCharacters.length}</strong> personagens</span>
                  <span><strong>6</strong> ciclos narrativos</span>
                </div>
              </div>
              <figure className="greek-hero-art norse-hero-art">
                <img src={norseCommonsImage('Johannes gehrts ragnarok mindre.JPG',1100)} alt="Representação artística do Ragnarök na tradição nórdica" fetchPriority="high" decoding="async" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} />
                <figcaption>IMAGINÁRIO NÓRDICO · DESTINO E RENOVAÇÃO</figcaption>
              </figure>
            </header>
            <div className="family-tree-tabs norse-tabs">
              <button className={!showFamilyTree && !showGreekCharacters ? 'view-tab active' : 'view-tab'} onClick={() => {setShowFamilyTree(false);setShowGreekCharacters(false)}}>LINHA DO TEMPO</button>
              <button className={showFamilyTree ? 'view-tab active' : 'view-tab'} onClick={() => {setShowFamilyTree(true);setShowGreekCharacters(false)}}>ÁRVORE GENEALÓGICA</button>
              <button className={showGreekCharacters ? 'view-tab active' : 'view-tab'} onClick={() => {setShowFamilyTree(false);setShowGreekCharacters(true)}}>PERSONAGENS</button>
            </div>
            {!showFamilyTree && !showGreekCharacters && (<>
              <div className="timeline-intro"><span className="eyebrow">CRONOLOGIA MITOLÓGICA · {norseEvents.length} MARCOS</span><h2>Do vazio primordial ao mundo renovado</h2><p>Selecione um acontecimento. A sequência organiza os ciclos narrativos para facilitar a exploração.</p></div>
              <div className="horizontal-timeline norse-timeline"><div className="horizontal-timeline-track">{norseEvents.map((event,index)=><button key={event.id} className={`timeline-point ${selectedNorseEvent===index?'selected':''}`} onClick={()=>setSelectedNorseEvent(index)} aria-pressed={selectedNorseEvent===index}><span className="timeline-point-number">{String(index+1).padStart(2,'0')}</span><span className="timeline-point-dot"/><span className="timeline-point-label">{event.title}</span></button>)}</div></div>
              <article className="event-panel norse-event-panel"><div className="event-art"><img key={norseEvents[selectedNorseEvent].id} className="event-art-image" src={norseEvents[selectedNorseEvent].image} alt={norseEvents[selectedNorseEvent].imageAlt} loading="eager" fetchPriority="high" decoding="async" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement.classList.add('image-unavailable')}}/><div className="event-art-shade"/><span className="event-art-number">{String(selectedNorseEvent+1).padStart(2,'0')}</span><span className="event-art-caption">ARCANA · MITOLOGIA NÓRDICA</span></div><div className="event-content"><span className="eyebrow">{norseEvents[selectedNorseEvent].period}</span><h2>{norseEvents[selectedNorseEvent].title}</h2><h3>{norseEvents[selectedNorseEvent].subtitle}</h3><p className="event-description">{norseEvents[selectedNorseEvent].description}</p><div className="event-characters"><span>PERSONAGENS ENVOLVIDOS</span><div className="event-character-list">{norseEvents[selectedNorseEvent].characters.map(id=>{const c=norseCharacters.find(x=>x.id===id);return c?<button className="event-character-link" key={id} onClick={()=>setSelectedCharacter(c)}>{c.name}</button>:null})}</div></div><div className="event-location"><span>LOCAL / CENÁRIO</span><strong>{norseEvents[selectedNorseEvent].location}</strong></div><div className="event-sections">{norseEvents[selectedNorseEvent].sections.map((section,i)=><section className="event-section" key={section.title}><span className="event-section-number">0{i+1}</span><div className="event-section-content"><h4>{section.title}</h4><p>{section.content}</p></div></section>)}</div><div className="event-note">{norseEvents[selectedNorseEvent].detail}</div><a className="event-source" href={norseEvents[selectedNorseEvent].source} target="_blank" rel="noreferrer">CONSULTAR EDDAS E FONTES ↗</a></div><div className="event-navigation"><button onClick={()=>setSelectedNorseEvent(Math.max(0,selectedNorseEvent-1))} disabled={selectedNorseEvent===0}>← ANTERIOR</button><span>{String(selectedNorseEvent+1).padStart(2,'0')} / {String(norseEvents.length).padStart(2,'0')}</span><button onClick={()=>setSelectedNorseEvent(Math.min(norseEvents.length-1,selectedNorseEvent+1))} disabled={selectedNorseEvent===norseEvents.length-1}>PRÓXIMO →</button></div></article>
            </>)}
            {showFamilyTree && <section className="family-tree-section norse-family-tree"><div className="timeline-intro"><span className="eyebrow">GENEALOGIA DIVINA / TRADIÇÕES NÓRDICAS</span><h2>As linhagens dos nove mundos</h2><p>Explore as gerações e os ramos familiares. Cada cartão abre a ficha do personagem; a filiação é indicada conforme as fontes éddicas, sem forçar uma única árvore onde os relatos são incompletos.</p></div><div className="family-tree norse-family-tree-layout">{norseGenerations.map((generation,i)=><div className="family-generation" key={generation.title}><span className="family-generation-number">GERAÇÃO 0{i+1}</span><h3>{generation.title}</h3><div className="family-generation-characters">{generation.ids.map(id=>{const c=norseCharacters.find(x=>x.id===id);if(!c)return null;const parentNames=(c.parents||[]).map(pid=>norseCharacters.find(x=>x.id===pid)?.name || ({bolthorn:'Bölthorn'}[pid] || pid)).filter(Boolean);return <button className="family-character" key={id} data-character-id={id} onClick={()=>setSelectedCharacter(c)}>{c.image?<img src={c.image} alt={c.imageAlt || c.name} loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement.classList.add('image-unavailable')}}/>:<span className="family-character-placeholder">ᚱ</span>}<strong>{c.name}</strong><span>{c.type}</span><small>{c.epithet}</small>{parentNames.length>0&&<span className="family-character-parents">Filiação: {parentNames.join(' + ')}</span>}</button>})}</div></div>)}</div><div className="norse-lineage-notes"><h3>Ramos familiares e variantes das fontes</h3><p><strong>Æsir:</strong> Búri é pai de Borr; Bölthorn é indicado como pai de Bestla. Borr e Bestla são pais de Odin, Vili e Vé. Odin é pai de Thor, Baldr, Höðr, Víðarr e Váli em diferentes uniões.</p><p><strong>Descendência de Loki:</strong> Fárbauti e Laufey são indicados como pais de Loki. Loki e Angrboða são pais de Fenrir, Jörmungandr e Hel.</p><p><strong>Vanir:</strong> Njörðr é pai de Freyr e Freyja. A mãe dos dois não é nomeada com segurança nas fontes preservadas. Seu casamento com Skaði é um ramo separado.</p><p><strong>Família de Thor:</strong> Magni, Móði e Þrúðr são associados a Thor. A maternidade de cada um não é uniformemente detalhada.</p></div></section>}
            {showGreekCharacters && <section className="greek-character-explorer norse-character-explorer"><div className="timeline-intro"><span className="eyebrow">ATLAS DE PERSONAGENS / NÓRDICO</span><h2>Deuses, gigantes e criaturas</h2><p>{norseCharacters.length} figuras para explorar. Cada ficha reúne origem, atributos, relações e papel nas narrativas.</p></div><div className="greek-character-grid">{norseCharacters.map(c=><button className="greek-character-card" key={c.id} onClick={()=>setSelectedCharacter(c)}><div className="greek-character-art norse-character-art">{c.image ? <img key={c.id} src={c.image} alt={c.imageAlt || c.name} loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement.classList.add('image-unavailable')}}/> : <span>{c.name.slice(0,1)}</span>}</div><span className="greek-character-type">{c.type}</span><strong>{c.name}</strong><small>{c.epithet}</small><i>EXPLORAR PERSONAGEM ↗</i></button>)}</div></section>}
            <p className="timeline-disclaimer">As Eddas preservam tradições de épocas e contextos distintos. A cronologia e os núcleos genealógicos são recursos didáticos; não representam uma sequência histórica única nem eliminam as variantes das fontes.</p>
          </section>
        ) : selectedTopic === 'Mitologia egípcia' ? (
          <section className="category-page egypt-atlas" style={{'--egypt-backdrop': `url("${egyptEvents[egyptEventIndex]?.image || egyptEvents[0].image}")`}}>
            <button className="back-button" onClick={() => setSelectedTopic(null)}>← VOLTAR A MITOLOGIAS</button>
            <header className="greek-page-hero egypt-page-hero">
              <div className="greek-page-hero-copy">
                <span className="eyebrow">ENCICLOPÉDIA / MITOLOGIA / EGITO ANTIGO</span>
                <span className="greek-hero-kicker">COSMOGONIA · DIVINDADES · ETERNIDADE</span>
                <h1 className="category-page-title">O mundo dos deuses do Nilo</h1>
                <p className="category-intro">Das águas primordiais às jornadas solares, das linhagens divinas ao destino dos mortos. Uma tradição de muitos centros sagrados, imagens e narrativas sobre criação, poder e renovação.</p>
                <div className="greek-hero-stats">
                  <span><strong>{egyptEvents.length}</strong> episódios</span>
                  <span><strong>{egyptCharacters.length}</strong> personagens</span>
                  <span><strong>3</strong> tradições cosmogônicas</span>
                </div>
              </div>
              <figure className="greek-hero-art egypt-hero-art">
                <img src={egyptImage('Book_of_the_Dead_of_Ani.jpg',1400)} alt="Vinheta do Papiro de Ani, com figuras e registros funerários egípcios" loading="eager" fetchPriority="high" decoding="async" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement.classList.add('image-unavailable')}}/>
                <figcaption>IMAGINÁRIO EGÍPCIO · PAPIROS, TEMPLOS E RITOS</figcaption>
              </figure>
            </header>
            <div className="family-tree-tabs egypt-tabs">
              <button className={!showFamilyTree && !showGreekCharacters ? 'view-tab active' : 'view-tab'} onClick={()=>{setShowFamilyTree(false);setShowGreekCharacters(false);setSelectedNorseEvent(0)}}>LINHA DO TEMPO</button>
              <button className={showFamilyTree ? 'view-tab active' : 'view-tab'} onClick={()=>{setShowFamilyTree(true);setShowGreekCharacters(false)}}>ÁRVORE GENEALÓGICA</button>
              <button className={showGreekCharacters ? 'view-tab active' : 'view-tab'} onClick={()=>{setShowFamilyTree(false);setShowGreekCharacters(true)}}>PERSONAGENS</button>
            </div>
            {!showFamilyTree && !showGreekCharacters && <>
              <div className="timeline-intro egypt-intro"><span className="eyebrow">CRONOLOGIA MITOLÓGICA</span><h2>Da criação à renovação</h2><p>Explore os ciclos cosmogônicos, os conflitos divinos e as jornadas do além. Cada episódio possui uma obra visual própria.</p></div>
              <div className="horizontal-timeline egypt-timeline"><div className="horizontal-timeline-track">{egyptEvents.map((event,index)=><button key={event.id} className={`timeline-point ${egyptEventIndex===index?'selected':''}`} onClick={()=>setSelectedNorseEvent(index)} aria-pressed={egyptEventIndex===index}><span className="timeline-point-number">{String(index+1).padStart(2,'0')}</span><span className="timeline-point-dot"/><span className="timeline-point-label">{event.title}</span></button>)}</div></div>
              <article className="event-panel egypt-event-panel">
                <div className="event-art"><img key={egyptEvents[egyptEventIndex].id} className="event-art-image" src={egyptEvents[egyptEventIndex].image} alt={egyptEvents[egyptEventIndex].imageAlt} loading="eager" fetchPriority="high" decoding="async" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement.classList.add('image-unavailable')}}/><div className="event-art-shade"/><span className="event-art-number">{String(egyptEventIndex+1).padStart(2,'0')}</span><span className="event-art-caption">ARCANA · MITOLOGIA EGÍPCIA</span></div>
                <div className="event-content"><span className="eyebrow">{egyptEvents[egyptEventIndex].period}</span><h2>{egyptEvents[egyptEventIndex].title}</h2><h3>{egyptEvents[egyptEventIndex].subtitle}</h3><p className="event-description">{egyptEvents[egyptEventIndex].description}</p>
                  <div className="event-characters"><span>PERSONAGENS ENVOLVIDOS</span><div className="event-character-list">{egyptEvents[egyptEventIndex].characters.map(id=>{const c=egyptCharacters.find(x=>x.id===id);return c?<button className="event-character-link" key={id} onClick={()=>setSelectedCharacter(c)}>{c.name}</button>:null})}</div></div>
                  <div className="event-location"><span>LOCAL / CENÁRIO</span><strong>{egyptEvents[egyptEventIndex].location}</strong></div>
                  <div className="event-sections">{egyptEvents[egyptEventIndex].sections.map((section,i)=><section className="event-section" key={section.title}><span className="event-section-number">0{i+1}</span><div className="event-section-content"><h4>{section.title}</h4><p>{section.content}</p></div></section>)}</div>
                  <div className="event-note">{egyptEvents[egyptEventIndex].detail}</div><a className="event-source" href={egyptEvents[egyptEventIndex].source} target="_blank" rel="noreferrer">CONSULTAR FONTES E TRADIÇÕES ↗</a>
                </div>
                <div className="event-navigation"><button onClick={()=>setSelectedNorseEvent(Math.max(0,egyptEventIndex-1))} disabled={egyptEventIndex===0}>← ANTERIOR</button><span>{String(egyptEventIndex+1).padStart(2,'0')} / {String(egyptEvents.length).padStart(2,'0')}</span><button onClick={()=>setSelectedNorseEvent(Math.min(egyptEvents.length-1,egyptEventIndex+1))} disabled={egyptEventIndex===egyptEvents.length-1}>PRÓXIMO →</button></div>
              </article>
            </>}
            {showFamilyTree && <section className="family-tree-section egypt-family-tree"><div className="timeline-intro"><span className="eyebrow">PARENTESCO E TEOLOGIAS REGIONAIS</span><h2>As linhagens do divino</h2><p>A Enéada de Heliópolis é apresentada como genealogia principal. Hermópolis e Mênfis aparecem em núcleos próprios, pois suas cosmogonias não são ramos da mesma família.</p></div>
              <div className="egypt-genealogy-note"><strong>HELióPOLIS · A ENÉADA</strong><span>Atum → Shu e Tefnut → Geb e Nut → Osíris, Ísis, Seth e Néftis → Hórus.</span></div>
              {egyptGenerations.map((generation,i)=><div className="family-generation egypt-generation" key={generation.title}><span className="family-generation-number">GERAÇÃO 0{i+1}</span><h3>{generation.title}</h3><div className="family-generation-characters">{generation.ids.map(id=>{const c=egyptCharacters.find(x=>x.id===id);if(!c)return null;return <button className="family-character" key={id} onClick={()=>setSelectedCharacter(c)}><img src={c.image} alt={c.imageAlt || c.name} loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement.classList.add('image-unavailable')}}/><strong>{c.name}</strong><span>{c.type}</span><small>{c.epithet}</small>{c.parents?.length>0&&<small className="egypt-parentage">Filiação: {c.parents.map(pid=>egyptCharacters.find(x=>x.id===pid)?.name).filter(Boolean).join(' · ')}</small>}</button>})}</div></div>)}
              <div className="egypt-secondary-genealogy"><span className="family-generation-number">OUTRAS TRADIÇÕES E CULTOS REGIONAIS</span><h3>Divindades de diferentes centros sagrados</h3><p>Estas figuras pertencem a sistemas teológicos, cidades e ciclos distintos. São reunidas aqui como núcleos relacionados à criação, ao julgamento, à proteção e à vida cotidiana, não como uma única geração familiar.</p><div className="family-generation-characters">{['anubis','thoth','maat','ptah','ra','hathor','sobek','khnum','amon','apophis'].map(id=>{const c=egyptCharacters.find(x=>x.id===id);return <button className="family-character" key={id} onClick={()=>setSelectedCharacter(c)}><img src={c.image} alt={c.imageAlt || c.name} loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement.classList.add('image-unavailable')}}/><strong>{c.name}</strong><span>{c.type}</span><small>{c.epithet}</small></button>})}</div></div>
              <div className="egypt-secondary-genealogy egypt-ogdoad"><span className="family-generation-number">HERMÓPOLIS · A OGDÓADE</span><h3>Quatro pares primordiais</h3><p>As oito forças representam condições anteriores à criação organizada. São pares complementares, não pais e filhos entre si.</p><div className="egypt-lineage-pairs egypt-ogdoad-pairs">{[['nun','naunet'],['heh','hauhet'],['kek','kauket'],['amon','amunet']].map(pair=><div className="egypt-ogdoad-pair" key={pair[0]}>{pair.map(id=>{const c=egyptCharacters.find(x=>x.id===id);return <button key={id} onClick={()=>setSelectedCharacter(c)}><img src={c.image} alt={c.imageAlt} loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.display='none'}}/><b>{c.name}</b></button>})}</div>)}</div></div>
              <div className="egypt-parallel-lineages"><article><span>TRADIÇÃO DE HERMÓPOLIS</span><h3>A Ogdóade</h3><p>Oito forças primordiais em quatro pares: Nun e Naunet, Heh e Hauhet, Kek e Kauket, Amun e Amaunet. Suas relações e funções variam entre fontes e períodos.</p><div className="egypt-lineage-pairs"><b>Nun · Naunet</b><b>Heh · Hauhet</b><b>Kek · Kauket</b><b>Amun · Amaunet</b></div></article><article><span>TRADIÇÃO DE MÊNFIS</span><h3>Ptah e a criação pela palavra</h3><p>Ptah concebe o mundo no coração e o realiza pela língua. É uma teologia própria, não uma continuação genealógica da Enéada heliopolitana.</p><button className="event-character-link" onClick={()=>setSelectedCharacter(egyptCharacters.find(c=>c.id==='ptah'))}>Explorar Ptah ↗</button></article></div>
              <p className="timeline-disclaimer">As genealogias egípcias variam conforme o centro de culto, a época e o texto. A árvore destaca a tradição heliopolitana e mantém as cosmogonias de Hermópolis e Mênfis separadas para evitar uma família divina artificial.</p>
            </section>}
            {showGreekCharacters && <section className="greek-character-explorer egypt-character-explorer"><div className="timeline-intro"><span className="eyebrow">ATLAS DE PERSONAGENS / EGITO ANTIGO</span><h2>Deuses, princípios e forças sagradas</h2><p>{egyptCharacters.length} figuras com origem, atributos, relações e papel nas narrativas.</p></div><div className="greek-character-grid">{egyptCharacters.map(c=><button className="greek-character-card" key={c.id} onClick={()=>setSelectedCharacter(c)}><div className="greek-character-art egypt-character-art"><img src={c.image} alt={c.imageAlt || c.name} loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement.classList.add('image-unavailable')}}/></div><span className="greek-character-type">{c.type}</span><strong>{c.name}</strong><small>{c.epithet}</small><i>EXPLORAR PERSONAGEM ↗</i></button>)}</div></section>}
            <p className="timeline-disclaimer">A cronologia é uma organização didática de tradições que coexistiram e mudaram ao longo de milênios. Não representa uma única sequência histórica ou religiosa.</p>
          </section>
        ) : selectedTopic === 'Mitologia grega' ? (

          <section
  className="category-page timeline-page"
  style={{ '--greek-current-art': 'url("https://commons.wikimedia.org/wiki/Special:FilePath/Parthenon_from_west.jpg?width=1800")' }}
>
            <button className="back-button" onClick={() => setSelectedTopic(null)}>← VOLTAR A MITOLOGIAS</button>
            <header className="greek-page-hero">
              <div className="greek-page-hero-copy">
                <span className="eyebrow">ENCICLOPÉDIA / MITOLOGIA / GRÉCIA ANTIGA</span>
                <span className="greek-hero-kicker">COSMOGONIA · DIVINDADES · HERÓIS</span>
                <h1 className="category-page-title">O mundo dos deuses e dos heróis</h1>
                <p className="category-intro">Da primeira abertura do cosmos à formação do Olimpo, das linhagens divinas às jornadas que atravessaram o imaginário grego. Uma narrativa sobre poder, destino, desejo, conflito e memória.</p>
                <div className="greek-hero-stats">
                  <span><strong>{events.length}</strong> episódios</span>
                  <span><strong>{characters.length}</strong> personagens</span>
                  <span><strong>5</strong> ciclos narrativos</span>
                </div>
              </div>
              <figure className="greek-hero-art">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/BLW_Theseus_and_the_Minotaur.jpg" alt="Cerâmica grega de figuras vermelhas com personagens mitológicos" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} />
                <figcaption>IMAGINÁRIO GREGO · CERÂMICA E NARRATIVA</figcaption>
              </figure>
            </header>
<div className="family-tree-tabs">
  <button
    className={!showFamilyTree && !showGreekCharacters ? 'view-tab active' : 'view-tab'}
    onClick={() => setShowFamilyTree(false)}
  >
    LINHA DO TEMPO
  </button>

  <button
    className={showFamilyTree ? 'view-tab active' : 'view-tab'}
    onClick={() => { setShowFamilyTree(true); setShowGreekCharacters(false) }}
  >
    ÁRVORE GENEALÓGICA
  </button>
  <button
    className={showGreekCharacters ? 'view-tab active' : 'view-tab'}
    onClick={() => { setShowFamilyTree(false); setShowGreekCharacters(true) }}
  >
    PERSONAGENS
  </button>
</div>
{!showFamilyTree && !showGreekCharacters && (
  <>
            <div className="timeline-intro">
              <span className="eyebrow">CRONOLOGIA MITOLÓGICA</span>
              <h2>Do Caos ao Olimpo</h2>
              <p>Selecione um acontecimento para explorar sua história.</p>
            </div>

            <div className="horizontal-timeline">
              <div className="horizontal-timeline-track">
                {events.map((event, index) => (
                  <button
                    className={`timeline-point ${selectedEvent === index ? 'selected' : ''}`}
                    key={event.title}
                    onClick={() => setSelectedEvent(index)}
                    aria-pressed={selectedEvent === index}
                  >
                    <span className="timeline-point-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="timeline-point-dot" />
                    <span className="timeline-point-label">{event.short}</span>
                  </button>
                ))}
              </div>
            </div>


<article className="event-panel">
  <div className="event-art">
    <img
      className="event-art-image"
      src={currentEvent.image}
      key={currentEvent.id}
      alt={currentEvent.imageAlt}
      onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }}
    />
    <div className="event-art-shade" />
    <span className="event-art-number">
      {String(selectedEvent + 1).padStart(2, '0')}
    </span>
    <span className="event-art-caption">
      ARCANA · MITOLOGIA GREGA
    </span>
  </div>

  <div className="event-content">
    <span className="eyebrow">{currentEvent.period}</span>
    <h2>{currentEvent.title}</h2>
    <h3>{currentEvent.subtitle}</h3>

    <p className="event-description">
      {currentEvent.description}
    </p>

<div className="event-characters">
  <span>PERSONAGENS ENVOLVIDOS</span>

  {Array.isArray(currentEvent.characters) ? (
    <div className="event-character-list">
      {currentEvent.characters.map((characterId) => {
        const character = characters.find(
          (item) => item.id === characterId
        )

        return character ? (
          <button
            className="event-character-link"
            key={character.id}
            onClick={() => setSelectedCharacter(character)}
          >
            {character.name}
          </button>
        ) : null
      })}
    </div>
  ) : (
    <strong>{currentEvent.characters}</strong>
  )}
</div>

    <div className="event-location">
      <span>LOCAL / CENÁRIO</span>
      <strong>{currentEvent.location}</strong>
    </div>

    <div className="event-sections">
      {currentEvent.sections?.map((section, index) => (
        <section className="event-section" key={section.title}>
          <span className="event-section-number">
            0{index + 1}
          </span>

          <div className="event-section-content">
            <h4>{section.title}</h4>
            <p>{section.content}</p>
          </div>
        </section>
      ))}
    </div>

    <div className="event-note">
      {currentEvent.detail}
    </div>

    <a
      className="event-source"
      href={currentEvent.source}
      target="_blank"
      rel="noreferrer"
    >
      Consultar origem da imagem ↗
    </a>
  </div>

  <div className="event-navigation">
    <button
      onClick={() => setSelectedEvent(Math.max(0, selectedEvent - 1))}
      disabled={selectedEvent === 0}
    >
      ← ANTERIOR
    </button>

    <span>
      {String(selectedEvent + 1).padStart(2, '0')} / {String(events.length).padStart(2, '0')}
    </span>

    <button
      onClick={() => setSelectedEvent(Math.min(events.length - 1, selectedEvent + 1))}
      disabled={selectedEvent === events.length - 1}
    >
      PRÓXIMO →
    </button>
</div>
</article>
  </>
)}
{showGreekCharacters && (
  <section className="greek-character-explorer">
    <div className="timeline-intro">
      <span className="eyebrow">ATLAS DE PERSONAGENS / GRÉCIA ANTIGA</span>
      <h2>Deuses, titãs e heróis</h2>
      <p>Explore as figuras que dão forma às narrativas, suas origens, relações e papéis nos mitos.</p>
    </div>
    <div className="greek-character-grid">
      {characters.map((character) => (
        <button className="greek-character-card" key={character.id} onClick={() => setSelectedCharacter(character)}>
          <div className="greek-character-art">
            {character.image && <img src={character.image} alt={character.imageAlt || character.name} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} />}
            <span>{character.name.slice(0, 1)}</span>
          </div>
          <span className="greek-character-type">{character.type}</span>
          <strong>{character.name}</strong>
          <small>{character.epithet}</small>
          <i>EXPLORAR PERSONAGEM ↗</i>
        </button>
      ))}
    </div>
  </section>
)}
{showFamilyTree && (
  <section className="family-tree-section">
    <div className="timeline-intro">
      <span className="eyebrow">GENEALOGIA DIVINA</span>
      <h2>As gerações dos deuses</h2>
      <p>Explore as origens e os descendentes das entidades da mitologia grega.</p>
    </div>

    <div className="family-tree">


      {familyGenerations.map((generation, index) => (
        <div className="family-generation" key={generation.title}>
          <span className="family-generation-number">
            GERAÇÃO 0{index + 1}
          </span>

          <h3>{generation.title}</h3>

          <div className="family-generation-characters">
            {generation.characters.map((characterId) => {
              const character = characters.find(
                (item) => item.id === characterId
              )
              const parents = getCharacterParents(characterId)
              if (!character) return null

              return (
                <button
  className="family-character"
  key={character.id}
  data-character-id={character.id}
  onClick={() => setSelectedCharacter(character)}
>
                  {character.image ? (
                    <img
                      src={character.image}
                      alt={character.imageAlt || character.name}
                      loading="lazy"
                      onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }}
                    />
                  ) : (
                    <span className="family-character-placeholder">
                      ✧
                    </span>
                  )}

                  
<strong>{character.name}</strong>
<span>{character.type}</span>

{parents.length > 0 && (
  <span className="family-character-parents">
    Descende de: {parents
      .map((parentId) => {
        const parent = characters.find(
          (item) => item.id === parentId
        )
        return parent ? parent.name : null
      })
      .filter(Boolean)
      .join(' e ')}
  </span>
)}

                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  </section>
)}
<p className="timeline-disclaimer">Esta é uma organização didática de narrativas mitológicas. As tradições antigas apresentam variações e não estabelecem uma cronologia histórica única.</p>
          </section>
        
) : selectedTopic ? (
  currentTopicContent ? (
    <article
      className={`topic-article topic-theme-${({ 'A origem da Filosofia': 'greek', 'Pensadores': 'thinkers', 'Filósofos': 'philosophers-gallery', 'Filosofias pelo mundo': 'world', 'Filosofia africana': 'africa', 'Filosofias da Ásia': 'asia', 'Filosofias das Américas': 'americas', 'Filosofias da Europa': 'europe', 'Filosofias do Oriente Médio': 'middle-east', 'Mitologia nórdica': 'norse', 'Mitologia egípcia': 'egyptian', 'Mitologia romana': 'roman', 'Mitologia japonesa': 'japanese', 'Filosofia antiga': 'ancient', 'Filosofia medieval': 'medieval', 'Filosofia moderna': 'modern', 'Filosofia contemporânea': 'contemporary', 'Grandes questões humanas': 'questions', 'Correntes filosóficas': 'currents' })[selectedTopic] || 'general'}`}
      style={{
        '--topic-backdrop': `url("${currentTopicContent.backgroundImage || topicAtmospheres[selectedTopic] || topicVisuals[selectedTopic] || currentTopicContent.image || selectedCategory?.image || ''}")`,
        '--topic-atmosphere': `url("${topicAtmospheres[selectedTopic] || topicVisuals[selectedTopic] || currentTopicContent.image || selectedCategory?.image || ''}")`
      }}
    >
      <button
        className="back-button"
        onClick={() => { setIsReadingMode(false); setSelectedTopic(null) }}
      >
        ← VOLTAR
      </button>

      <header className="topic-hero">
        <span className="eyebrow">
          ACERVO / {currentTopicContent.eyebrow}
        </span>
{currentTopicContent.image && (
  <figure className="topic-cover">
    <img
      src={currentTopicContent.image}
      alt={currentTopicContent.imageAlt}
      onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }}
    />
    <figcaption>{currentTopicContent.artwork}</figcaption>
  </figure>
)}
        <h1 className="topic-title">
          {currentTopicContent.title}
        </h1>

        <p className="topic-subtitle">
          {currentTopicContent.subtitle}
        </p>
        <div className="topic-meta">
  <div>
    <span>PERÍODO</span>
    <strong>{currentTopicContent.period}</strong>
  </div>
  <div>
    <span>ÁREA</span>
    <strong>{currentTopicContent.area}</strong>
  </div>
  <div>
    <span>LEITURA</span>
    <strong>{currentTopicContent.readingTime}</strong>
  </div>
</div>

        <div className="topic-introduction">
          {currentTopicContent.introduction}
        </div>
        {personalityCollection?.profiles?.length > 0 && (
          <section className="personality-gallery" aria-label={`Perfis de ${selectedTopic}`}>
            {selectedPerson ? (
              <div className="personality-dossier">
                <button className="personality-dossier-back" onClick={() => { setSelectedPerson(null); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>← VOLTAR A {selectedTopic.toUpperCase()}</button>
                <header className="personality-dossier-hero">
                  <div className="personality-dossier-portrait">
                    {selectedPerson.image && <img src={selectedPerson.image} alt={`Retrato de ${selectedPerson.name}`} onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} />}
                  </div>
                  <div className="personality-dossier-heading">
                    <span className="eyebrow">ARCANA / DOSSIÊ BIOGRÁFICO</span>
                    <span className="personality-profile-years">{selectedPerson.years}</span>
                    <h2>{selectedPerson.name}</h2>
                    <p>{selectedPerson.role}</p>
                    <span className="personality-dossier-rule">TRAJETÓRIA · CRIAÇÃO · INFLUÊNCIA</span>
                  </div>
                </header>
                <div className="personality-dossier-content">
                  <section className="personality-dossier-section"><span>01 / CONTEXTO E ORIGEM</span><h3>O mundo em que viveu</h3><p>{selectedPerson.context}</p></section>
                  <section className="personality-dossier-section"><span>02 / OBRAS E CRIAÇÕES</span><h3>O que deixou ao mundo</h3><p>{selectedPerson.works}</p></section>
                  <section className="personality-dossier-section"><span>03 / PROJETOS E CONTRIBUIÇÕES</span><h3>Ideias em movimento</h3><p>{selectedPerson.projects}</p></section>
                  <section className="personality-dossier-section"><span>04 / MARCAS DA HISTÓRIA</span><h3>Momentos decisivos</h3><p>{selectedPerson.marks}</p></section>
                  <section className="personality-dossier-section"><span>05 / LEGADO E INFLUÊNCIA</span><h3>O que permaneceu</h3><p>{selectedPerson.legacy}</p></section>
                </div>
                {selectedTopic === 'Artistas' && (
                  <section className="personality-art-gallery">
                    <div className="personality-gallery-heading"><span className="eyebrow">ACERVO VISUAL / OBRAS</span><h3>Galeria de criações</h3><p>Explore algumas obras associadas à trajetória artística. Selecione uma imagem para abrir a obra em tamanho maior.</p></div>
                    <div className="personality-art-grid">
                      {(artistArtworkGallery[selectedPerson.name] || []).map((artwork) => (
                        <a className="personality-artwork" href={artwork.image} target="_blank" rel="noreferrer" key={artwork.title}>
                          <img src={artwork.image} alt={artwork.title} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} />
                          <span>{artwork.year}</span><strong>{artwork.title}</strong><small>ABRIR OBRA ↗</small>
                        </a>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            ) : (
              <>
                <div className="personality-gallery-heading">
                  <span className="eyebrow">DOSSIÊS / TRAJETÓRIAS INDIVIDUAIS</span>
                  <h2>Conheça cada personalidade</h2>
                  <p>Entre em cada perfil para explorar uma página completa sobre sua vida, suas criações, projetos e legado.</p>
                </div>
                <div className="personality-profile-grid">
                  {personalityCollection.profiles.map((person, index) => (
                    <button className="personality-profile-card personality-profile-button" key={`${selectedTopic}-${person.name}`} onClick={() => { setSelectedPerson(person); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                      <div className="personality-profile-visual">
                        {person.image && <img src={person.image} alt={`Retrato ou representação de ${person.name}`} loading={index < 2 ? 'eager' : 'lazy'} onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} />}
                        <span className="personality-profile-index">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                      <div className="personality-profile-copy">
                        <span className="personality-profile-years">{person.years}</span>
                        <h3>{person.name}</h3>
                        <p className="personality-profile-role">{person.role}</p>
                        <span className="personality-profile-open">ABRIR DOSSIÊ COMPLETO <b>↗</b></span>
                      </div>
                    </button>
                  ))}
                </div>
                <p className="personality-gallery-note">Os perfis distinguem fatos documentados, obras preservadas e interpretações posteriores. Datas aproximadas e lacunas documentais são indicadas quando relevantes.</p>
              </>
            )}
          </section>
        )}
        {!personalityCollection && philosophyFigures[selectedTopic]?.length > 0 && (
          <section className="philosophy-figures" aria-label="Pensadores em destaque">
            <div className="philosophy-figures-heading">
              <span className="eyebrow">ROSTOS E IDEIAS</span>
              <h2>Quem deu forma a essas perguntas</h2>
              <p>Conheça algumas das pessoas, tradições e debates que atravessam este percurso.</p>
            </div>
            <div className="philosophy-figures-grid">
              {philosophyFigures[selectedTopic].map((figure) => (
                <article className="philosophy-figure-card" key={`${selectedTopic}-${figure.name}`}>
                  <div className="philosophy-figure-image">
                    {figure.image ? <img src={figure.image} alt={`Representação de ${figure.name}`} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} /> : <span className="philosopher-initials">{figure.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span>}
                  </div>
                  <strong>{figure.name}</strong>
                  <small>{figure.role}</small>
                  {philosopherProfiles[figure.name] && (
                    <details className="philosopher-profile-details">
                      <summary>CONHECER PENSADOR <span>＋</span></summary>
                      <div className="philosopher-profile-body">
                        <p><b>CONTEXTO</b>{philosopherProfiles[figure.name].context}</p>
                        <p><b>IDEIAS CENTRAIS</b>{philosopherProfiles[figure.name].ideas}</p>
                        <p><b>OBRAS E TEXTOS</b>{philosopherProfiles[figure.name].works}</p>
                        <p><b>LEGADO</b>{philosopherProfiles[figure.name].legacy}</p>
                        {philosopherProfiles[figure.name].source && <a href={philosopherProfiles[figure.name].source} target="_blank" rel="noreferrer">CONSULTAR ENCICLOPÉDIA FILOSÓFICA ↗</a>}
                      </div>
                    </details>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
        {currentTopicContent.regions?.length > 0 && (
          <section className="world-region-explorer" aria-label="Explore filosofias por região">
            <div className="world-region-heading">
              <span className="eyebrow">ATLAS FILOSÓFICO / 05 REGIÕES</span>
              <h2>Escolha por onde começar</h2>
              <p>Cada região abre um percurso próprio. As fronteiras são apenas uma orientação: ideias, pessoas e textos atravessaram territórios durante séculos.</p>
            </div>
            <div className="world-region-grid">
              {currentTopicContent.regions.map((region, index) => (
                <button className="world-region-card" key={region.title} onClick={() => openRelatedTopic({ title: region.title, category: 'Filosofia' })}>
                  <img src={region.image} alt={region.title} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} />
                  <span className="world-region-number">{String(index + 1).padStart(2, '0')} / {region.period}</span>
                  <span className="world-region-place">{region.place}</span>
                  <strong>{region.title}</strong>
                  <small>{region.description}</small>
                  <b>ENTRAR NO PERCURSO ↗</b>
                </button>
              ))}
            </div>
          </section>
        )}
        <button
  className="save-topic-button"
  onClick={() => toggleSavedTopic(selectedTopic)}
>
  {savedTopics.includes(selectedTopic) ? '★ REMOVER DOS FAVORITOS' : '☆ SALVAR NOS FAVORITOS'}
</button>
        <button
          className="reading-mode-button"
          onClick={() => setIsReadingMode((current) => !current)}
        >
          {isReadingMode ? '↙ SAIR DO MODO DE LEITURA' : '◉ ATIVAR MODO DE LEITURA'}
        </button>
      </header>
{selectedTopic !== 'Filosofias pelo mundo' && <div className="topic-reading-tools">

  <div className="reading-progress-info">
    <span>PROGRESSO DA LEITURA</span>
    <strong>{Math.round(readingProgress)}%</strong>
  </div>

  <div className="reading-progress-track">
    <div
      className="reading-progress-fill"
      style={{ width: `${readingProgress}%` }}
    />
  </div>

  <div className="topic-index">
    <span className="eyebrow">NESTE CAPÍTULO</span>

    <div className="topic-index-list">
      {currentTopicContent.sections.map((section, index) => (
        <a
          key={index}
          href={`#topic-section-${index}`}
          className={activeSection === index ? 'active' : ''}
          onClick={() => setActiveSection(index)}
        >
          <span>{String(index + 1).padStart(2, '0')}</span>
          {section.title}
        </a>
      ))}
      {currentTopicContent.philosophers?.length > 0 && (
        <a href="#philosopher-chronology">
          <span>{String(currentTopicContent.sections.length + 1).padStart(2, '0')}</span>
          Linha do tempo dos pensadores
        </a>
      )}
    </div>
  </div>

</div>}
      {selectedTopic !== 'Filosofias pelo mundo' && <div className="topic-content">
        {currentTopicContent.sections.map((section, index) => (
          <section
  className="topic-section"
  id={`topic-section-${index}`}
  key={index}
>
            <span className="topic-section-number">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
              
              {section.image && (
  <figure className="topic-section-art">
    <img src={section.image} alt={section.imageCaption} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} />
    <figcaption>{section.imageCaption}</figcaption>
  </figure>
)}
            </div>
          </section>
        ))}
      </div>}

      {currentTopicContent.philosophers?.length > 0 && (
        <section className="philosopher-chronology" id="philosopher-chronology">
          <div className="philosopher-chronology-heading">
            <span className="eyebrow">LINHA DO TEMPO / PENSADORES</span>
            <h2>As pessoas por trás das ideias</h2>
            <p>Uma sequência aproximada dos pensadores que ajudaram a formar a tradição filosófica grega. Abra cada nome para conhecer sua época, seu lugar e o problema que procurava compreender.</p>
          </div>
          <div className="philosopher-timeline">
            {currentTopicContent.philosophers.map((philosopher, index) => (
              <details className="philosopher-entry" key={philosopher.name}>
                <summary>
                  <span className="philosopher-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="philosopher-summary-main">
                    <strong>{philosopher.name}</strong>
                    <small>{philosopher.place}</small>
                  </span>
                  <span className="philosopher-date">{philosopher.date}</span>
                  <span className="philosopher-toggle">+</span>
                </summary>
                <div className="philosopher-detail">
                  {philosopher.image && (
                    <figure className="philosopher-portrait">
                      <img src={philosopher.image} alt={philosopher.imageAlt || `Retrato histórico de ${philosopher.name}`} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} />
                      <figcaption>ICONOGRAFIA POSTERIOR · NÃO É UM RETRATO CONTEMPORÂNEO</figcaption>
                    </figure>
                  )}
                  <div className="philosopher-detail-context">
                    <span>ÉPOCA E CONTEXTO</span>
                    <p>{philosopher.context}</p>
                  </div>
                  <div>
                    <span>O QUE INVESTIGAVA</span>
                    <p>{philosopher.thought}</p>
                  </div>
                  <div>
                    <span>IMPORTÂNCIA E HERANÇA</span>
                    <p>{philosopher.legacy}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
          <p className="philosopher-chronology-note">As datas de muitos pensadores antigos são aproximadas. A ordem é didática e combina anos estimados de nascimento com períodos de atividade quando a biografia é incerta; em alguns casos, a documentação não permite estabelecer uma cronologia exata. “Pré-socrático” também é uma classificação posterior, não uma escola organizada pelos próprios autores.</p>
        </section>
      )}

      <footer className="topic-references">
        <span className="eyebrow">BIBLIOGRAFIA / FONTES</span>

        <h2>Para aprofundar</h2>

        <ul>
          {currentTopicContent.references.map((reference, index) => (
  <li key={index}>
    <a href={reference.url} target="_blank" rel="noreferrer">
      <span className="reference-number">
        {String(index + 1).padStart(2, '0')}
      </span>

      <span className="reference-info">
        <strong>{reference.title}</strong>
        <small>{reference.institution}</small>
      </span>

      <span className="reference-arrow">↗</span>
    </a>
  </li>
))}
        </ul>
      </footer>

      {currentRelatedTopics.length > 0 && (
        <section className="related-content">
          <span className="eyebrow">AMPLIE SUA EXPLORAÇÃO</span>
          <h2>Continue descobrindo</h2>
          <p>Temas relacionados para seguir sua jornada pelo conhecimento.</p>
          <div className="related-content-grid">
            {currentRelatedTopics.map((item) => (
              <button key={`${item.category}-${item.title}`} onClick={() => openRelatedTopic(item)}>
                <span>{item.category.toUpperCase()}</span>
                <strong>{item.title}</strong>
                <small>{item.description}</small>
                <b>EXPLORAR ↗</b>
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  ) : (
    <section className="category-page topic-placeholder-page" style={{ '--collection-image': `url("${topicVisuals[selectedTopic] || topicAtmospheres[selectedTopic] || selectedCategory?.image || ''}")` }}>
      <button
        className="back-button"
        onClick={() => setSelectedTopic(null)}
      >
        ← VOLTAR
      </button>

      <span className="eyebrow">
        ACERVO / {selectedCategory?.name.toUpperCase()}
      </span>

      <h1 className="category-page-title">{selectedTopic}</h1>

      <p className="category-intro">
        Este tema fará parte do acervo de conhecimento do ARCANA.
        Em breve, você poderá explorar sua história, personagens e acontecimentos.
      </p>
    </section>
  )
) : selectedCategory ? (

          <section className={`category-page collection-${selectedCategory.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} style={{ '--collection-image': `url("${selectedCategory.image}")` }}>
            <button className="back-button" onClick={goHome}>← VOLTAR AO INÍCIO</button>
            <span className="eyebrow">EXPLORANDO O ACERVO / {selectedCategory.number}</span>
            <h1 className="category-page-title">{selectedCategory.name}</h1>
            <p className="category-intro">{selectedCategory.intro}</p>
            <div className="section-heading">
              <div><span className="eyebrow">ÍNDICE DE CONTEÚDOS</span><h2>Explore os assuntos</h2></div>
              <span className="collection-count">{selectedCategory.topics.length} TEMAS</span>
            </div>
            <div className="topic-grid">
              {selectedCategory.topics.map((topic, index) => (
                <article
                  className={`topic-card topic-card-atmospheric ${selectedCategory.name === 'Filosofia' ? 'topic-card-philosophy' : ''}`}
                  key={topic}
                  style={{ '--card-art': `url("${philosophyCardArt[topic] || topicVisuals[topic] || topicAtmospheres[topic] || selectedCategory.image}")`, '--card-index': index }}
                  onClick={() => openTopic(topic)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openTopic(topic) } }}
                >
                  {(philosophyCardArt[topic] || topicVisuals[topic] || topicAtmospheres[topic] || selectedCategory.image) && (
                    <img className="topic-card-art" src={philosophyCardArt[topic] || topicVisuals[topic] || topicAtmospheres[topic] || selectedCategory.image} alt="" aria-hidden="true" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }} />
                  )}
                  <span className="topic-number">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{topic}</h3>
                  <p>{topicDescriptions[topic] || 'Conheça os principais conceitos, personagens e acontecimentos deste universo.'}</p>
                  <span className="topic-arrow">↗</span>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <>
            <section className="hero">
              <div className="hero-overlay" />
              <div className="hero-content">
                <span className="eyebrow">ARCANA · ENCICLOPÉDIA DO CONHECIMENTO</span>
                <h1>O conhecimento<br />não termina no <i>óbvio.</i></h1>
                <p>Histórias, mitologias, ideias e descobertas para atravessar épocas, culturas e diferentes formas de compreender o mundo.</p>
                <div className="hero-index"><span>06 COLEÇÕES</span><span>UM ACERVO EM EXPANSÃO</span><span>HISTÓRIA · IDEIAS · EXISTÊNCIA</span></div>
                <a className="hero-button" href="#categorias">EXPLORAR ACERVO <span>↗</span></a>
              </div>
              <span className="hero-caption">CONHECIMENTO • HISTÓRIA • EXISTÊNCIA</span>
            </section>
            <section className="featured" id="destaque">
            {(savedTopics.length > 0 || readingHistory.length > 0) && (
  <section className="personal-library">

    <span className="eyebrow">SEU ACERVO PESSOAL</span>
    <h2>Sua jornada pelo conhecimento</h2>

    {readingHistory.length > 0 && (
      <div className="personal-library-group">
        <h3>CONTINUAR LENDO</h3>

        <button
          className="personal-topic-card"
          onClick={() => openTopic(readingHistory[0])}
        >
          <span>ÚLTIMA LEITURA</span>
          <strong>{readingHistory[0]}</strong>
          <span>RETOMAR LEITURA ↗</span>
        </button>
      </div>
    )}

    {savedTopics.length > 0 && (
      <div className="personal-library-group">
        <h3>SEUS FAVORITOS</h3>

        <div className="personal-topic-list">
          {savedTopics.map((topic) => (
            <div className="personal-topic-item" key={topic}>
              <button onClick={() => openTopic(topic)}>
                ★ {topic}
              </button>

              <button
                onClick={() => toggleSavedTopic(topic)}
                aria-label={`Remover ${topic} dos favoritos`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    )}

  </section>
)}
              <div>
                <span className="eyebrow">PRIMEIRA DESCOBERTA</span>
                <h2>O mundo é maior do que aquilo que conhecemos.</h2>
                <p>Da origem das civilizações aos questionamentos filosóficos, cada conhecimento abre uma nova perspectiva.</p>
              </div>
              <div className="featured-symbol">✧</div>
            </section>
            <section className="categories-section" id="categorias">
              <div className="section-heading">
                <div><span className="eyebrow">NAVEGUE PELO CONHECIMENTO</span><h2>Explore o acervo</h2></div>
                <span className="collection-count">06 COLEÇÕES</span>
              </div>
              <div className="category-grid">
                {categories.map((category, index) => (
                  
<article
  className={`category-card ${index === 0 ? 'category-card-featured' : ''}`}
  key={category.number}
  onClick={() => openCategory(category)}
  role="button"
  tabIndex={0}
  onKeyDown={(event) => {
    if (event.key === 'Enter') openCategory(category)
  }}
>
  <div
    className="category-card-image"
    style={{ backgroundImage: `url("${category.image}")` }}
    aria-hidden="true"
  />

  <div className="card-top">
    <span>{category.number}</span>
    <span className="card-icon">{category.icon}</span>
  </div>

  <span className="card-artwork">{category.artwork}</span>

  <h3>{category.name}</h3>
  <p>{category.description}</p>
  <span className="card-arrow">↗</span>
</article>

                ))}
              </div>
            </section>
            <footer><span>ARCANA © 2026</span><span>FEITO PARA OS CURIOSOS.</span></footer>
          </>
        )}
      </main>

      {selectedCharacter && (
        <div
          className="character-overlay"
          onClick={() => setSelectedCharacter(null)}
        >
          <section
            className="character-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
  className="character-close"
  onClick={() => setSelectedCharacter(null)}
>
  ×
</button>

{selectedCharacter.image && (
  <img
    className="character-profile-image"
    src={selectedCharacter.image}
    alt={selectedCharacter.imageAlt || selectedCharacter.name}
    loading="lazy"
    onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-unavailable') }}
  />
)}

<span className="eyebrow">
  {selectedCharacter.type}
</span>

            <h2>{selectedCharacter.name}</h2>
            <h3>{selectedCharacter.epithet}</h3>

            <p className="character-description">
              {selectedCharacter.description}
            </p>

            <div className="character-detail">
              <span>ORIGEM</span>
              <p>{selectedCharacter.origin}</p>
            </div>

            <div className="character-detail">
              <span>ATRIBUTOS</span>
              <p>{selectedCharacter.attributes}</p>
            </div>

<div className="character-detail">
  <span>ORIGEM GENEALÓGICA</span>

  <div className="character-relations">
    {(selectedCharacter.parents || []).map((parentId) => {
      const parent = characters.find((character) => character.id === parentId) || norseCharacters.find((character) => character.id === parentId)

      return parent ? (
        <button
          className="character-relation character-relation-link"
          key={parent.id}
          onClick={() => setSelectedCharacter(parent)}
        >
          {parent.name} ↗
        </button>
      ) : null
    })}
  </div>
</div>

            <div className="character-detail">
  <span>DESCENDÊNCIA</span>

  <div className="character-relations">

{(selectedCharacter.descendants || []).map((descendantId) => {
  const relatedCharacter = characters.find((character) => character.id === descendantId) || norseCharacters.find((character) => character.id === descendantId)

  return relatedCharacter ? (
    <button
      className="character-relation character-relation-link"
      key={descendantId}
      onClick={() => setSelectedCharacter(relatedCharacter)}
    >
      {relatedCharacter.name} ↗
    </button>
  ) : (
    <span className="character-relation" key={descendantId}>
      {descendantId}
    </span>
  )
})}

  </div>
</div>
<div className="character-detail">
  <span>IRMÃOS E IRMÃS</span>

  <div className="character-relations">
    {(selectedCharacter.siblings || []).map((siblingId) => {
      const relatedCharacter = characters.find((character) => character.id === siblingId) || norseCharacters.find((character) => character.id === siblingId)

      return relatedCharacter ? (
        <button
          className="character-relation character-relation-link"
          key={siblingId}
          onClick={() => setSelectedCharacter(relatedCharacter)}
        >
          {relatedCharacter.name} ↗
        </button>
      ) : (
        <span className="character-relation" key={siblingId}>
          {siblingId}
        </span>
      )
    })}
  </div>
</div>
            <div className="character-detail">
  <span>ACONTECIMENTOS RELACIONADOS</span>


<div className="character-relations">
  {(selectedCharacter.relatedEvents || []).map((eventTitle) => {
    const relatedEvent = events.find((item) => item.title === eventTitle) || norseEvents.find((item) => item.title === eventTitle)

    return relatedEvent ? (
      <button
        className="character-relation character-relation-link"
        key={relatedEvent.id}
        onClick={() => {
          const norseIndex = norseEvents.findIndex((item) => item.id === relatedEvent.id)
          if (norseIndex >= 0) {
            setSelectedTopic('Mitologia nórdica')
            setSelectedNorseEvent(norseIndex)
            setShowFamilyTree(false)
            setShowGreekCharacters(false)
          } else {
            const eventIndex = events.findIndex((item) => item.id === relatedEvent.id)
            if (eventIndex >= 0) setSelectedEvent(eventIndex)
          }
          setSelectedCharacter(null)
        }}
      >
        {relatedEvent.title} ↗
      </button>
    ) : (
      <span className="character-relation" key={eventTitle}>
        {eventTitle}
      </span>
    )
  })}
</div>

</div>

            <span className="character-signature">
              ARCANA · ARQUIVO MITOLÓGICO
            </span>
          </section>
        </div>
      )}
    </div>
    )
}

export default App
