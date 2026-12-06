
import { useState } from 'react'
import './App.css'

const categories = [
  { number: '01', name: 'Mitologias', description: 'Deuses, criaturas, lendas e cosmogonias de diferentes povos.', icon: '☼', intro: 'Conheça os mitos, divindades e narrativas que explicavam o mundo para antigas civilizações.', topics: ['Mitologia grega', 'Mitologia nórdica', 'Mitologia egípcia', 'Mitologia romana', 'Mitologia japonesa', 'Mitologias indígenas'] },
  { number: '02', name: 'História', description: 'Civilizações, impérios, revoluções e acontecimentos.', icon: '⌛', intro: 'Viaje por acontecimentos, sociedades e transformações que construíram o mundo.', topics: ['Antiguidade', 'Idade Média', 'Idade Moderna', 'Idade Contemporânea', 'Civilizações antigas', 'Revoluções'] },
  { number: '03', name: 'Religiões', description: 'Crenças, divindades, símbolos e tradições espirituais.', icon: '✧', intro: 'Explore diferentes formas pelas quais a humanidade buscou compreender a existência e o sagrado.', topics: ['Cristianismo', 'Islamismo', 'Hinduísmo', 'Budismo', 'Judaísmo', 'Religiões africanas'] },
  { number: '04', name: 'Filosofia', description: 'Ideias, pensamentos e perguntas que atravessam o tempo.', icon: '◈', intro: 'Entre em contato com ideias que questionam a realidade, a moral, a política e a existência.', topics: ['Filosofia antiga', 'Filosofia medieval', 'Filosofia moderna', 'Existencialismo', 'Ética', 'Filosofia política'] },
  { number: '05', name: 'Personalidades', description: 'A vida e o legado de figuras que marcaram o mundo.', icon: '♙', intro: 'Conheça pessoas que transformaram a história, a cultura, a ciência e o pensamento.', topics: ['Filósofos', 'Cientistas', 'Artistas', 'Líderes históricos', 'Escritores', 'Revolucionários'] },
  { number: '06', name: 'Ciências', description: 'Descobertas, teorias e os mistérios do universo.', icon: '⚗', intro: 'Descubra como a investigação científica ajuda a compreender o universo e a vida.', topics: ['Astronomia', 'Biologia', 'Física', 'Química', 'Psicologia', 'Evolução'] },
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
  






  
  

]

const familyGenerations = [
  {
    title: 'ORIGENS PRIMORDIAIS',
    characters: ['caos', 'gaia', 'tartaro', 'eros']
  },
  {
    title: 'PRIMEIRAS GERAÇÕES',
    characters: ['nyx', 'erebo', 'urano', 'ponto']
  },
  {
    title: 'GERAÇÕES DIVINAS',
    characters: ['eter', 'hemera', 'hipnos', 'tanatos', 'cronos', 'reia']
  },
  {
    title: 'DEUSES OLÍMPICOS',
    characters: ['zeus', 'poseidon', 'hades', 'hera', 'demeter', 'hestia']
  }
]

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
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gaia_entrusts_Erichthonios_to_Athena_(Louvre,_Ma_579)_(28195849402).jpg',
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
  id: 'reinado-cronos',
  title: 'O reinado de Cronos',
  short: 'Cronos',
  subtitle: 'A geração dos Titãs',
  symbol: '⌛',
  location: 'O domínio dos Titãs',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rhea%20handing%20a%20swaddled%20stone%20to%20Cronus%2C%20Attic%20terracotta%20pelike%2C%20c.%20460%E2%80%93450%20BC%2C%20Met%2006.1021.144.jpg%20%28cropped%29.jpg',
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
  period: 'GUERRA DIVINA',
  id: 'titanomaquia',
  title: 'A Titanomaquia',
  short: 'Titanomaquia',
  subtitle: 'Deuses contra Titãs',
  symbol: '⚔',
  location: 'O confronto entre os deuses olímpicos e os Titãs',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Titanernes%20fald.jpg',
  imageAlt: 'Pintura histórica representando a queda dos Titãs',
  source: 'https://commons.wikimedia.org/wiki/File:Titanernes_fald.jpg',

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
  period: 'NOVA ORDEM DIVINA',
  id: 'ascensao-olimpicos',
  title: 'A ascensão dos olímpicos',
  short: 'Olímpicos',
  subtitle: 'A divisão dos domínios',
  symbol: '♛',
  location: 'Monte Olimpo e os domínios do cosmos',
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/James%20Thornhill%20%281675-1676-1734%29%20%28circle%20of%29%20-%20The%20Gods%20on%20Mount%20Olympus%20-%201975-211%20-%20Portsmouth%20Museums%20and%20Visitor%20Services.jpg',
  imageAlt: 'Pintura clássica dos deuses reunidos no Monte Olimpo',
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
  image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ubaldo_Gandolfi_-_Hercules_and_the_Lernean_Hydra.jpg',
  imageAlt: 'Hércules enfrentando a Hidra de Lerna em pintura de Ubaldo Gandolfi',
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

]


function App() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(0)
  const [selectedCharacter, setSelectedCharacter] = useState(null)
  const [showFamilyTree, setShowFamilyTree] = useState(false)
  const goHome = () => {
    setSelectedCategory(null)
    setSelectedTopic(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openCategory = (category) => {
    setSelectedCategory(category)
    setSelectedTopic(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openTopic = (topic) => {
    setSelectedTopic(topic)
    setSelectedEvent(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentEvent = events[selectedEvent]

  return (
    <div className="app">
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
          <span className="edition">ENCICLOPÉDIA DO CONHECIMENTO</span>
        </header>

        {selectedTopic === 'Mitologia grega' ? (
          <section
  className="category-page timeline-page"
  style={{
    backgroundImage: `linear-gradient(rgba(15, 13, 11, 0.82), rgba(15, 13, 11, 0.92)), url("${currentEvent.image}")`
  }}
>
            <button className="back-button" onClick={() => setSelectedTopic(null)}>← VOLTAR A MITOLOGIAS</button>
            <span className="eyebrow">MITOLOGIA / GRÉCIA ANTIGA</span>
            <h1 className="category-page-title">A origem dos deuses</h1>
            <p className="category-intro">Uma jornada pelas narrativas de criação, pelas gerações divinas e pelos grandes ciclos heroicos da mitologia grega.</p>
<div className="family-tree-tabs">
  <button
    className={!showFamilyTree ? 'view-tab active' : 'view-tab'}
    onClick={() => setShowFamilyTree(false)}
  >
    LINHA DO TEMPO
  </button>

  <button
    className={showFamilyTree ? 'view-tab active' : 'view-tab'}
    onClick={() => setShowFamilyTree(true)}
  >
    ÁRVORE GENEALÓGICA
  </button>
</div>
{!showFamilyTree && (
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

              if (!character) return null

              return (
                <button
                  className="family-character"
                  key={character.id}
                  onClick={() => setSelectedCharacter(character)}
                >
                  {character.image ? (
                    <img
                      src={character.image}
                      alt={character.imageAlt || character.name}
                    />
                  ) : (
                    <span className="family-character-placeholder">
                      ✧
                    </span>
                  )}

                  <strong>{character.name}</strong>
                  <span>{character.type}</span>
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
          <section className="category-page">
            <button className="back-button" onClick={() => setSelectedTopic(null)}>← VOLTAR</button>
            <span className="eyebrow">ACERVO / {selectedCategory?.name.toUpperCase()}</span>
            <h1 className="category-page-title">{selectedTopic}</h1>
            <p className="category-intro">Este tema fará parte do acervo de conhecimento do ARCANA. Em breve, você poderá explorar sua história, personagens e acontecimentos.</p>
          </section>
        ) : selectedCategory ? (
          <section className="category-page">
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
                <article className="topic-card" key={topic} onClick={() => openTopic(topic)} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === 'Enter') openTopic(topic) }}>
                  <span className="topic-number">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{topic}</h3>
                  <p>Conheça os principais conceitos, personagens e acontecimentos deste universo.</p>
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
                <span className="eyebrow">UM UNIVERSO A DESCOBRIR</span>
                <h1>Explore o que<br />está além do <i>óbvio.</i></h1>
                <p>Uma biblioteca dedicada às ideias, histórias e mistérios que moldaram a humanidade.</p>
                <a className="hero-button" href="#categorias">EXPLORAR ACERVO <span>↗</span></a>
              </div>
              <span className="hero-caption">CONHECIMENTO • HISTÓRIA • EXISTÊNCIA</span>
            </section>
            <section className="featured" id="destaque">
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
                {categories.map((category) => (
                  <article className="category-card" key={category.number} onClick={() => openCategory(category)} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === 'Enter') openCategory(category) }}>
                    <div className="card-top"><span>{category.number}</span><span className="card-icon">{category.icon}</span></div>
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
      const parent = characters.find(
        (character) => character.id === parentId
      )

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
  const relatedCharacter = characters.find(
    (character) => character.id === descendantId
  )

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
      const relatedCharacter = characters.find(
        (character) => character.id === siblingId
      )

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
    const relatedEvent = events.find(
      (item) => item.title === eventTitle
    )

    return relatedEvent ? (
      <button
        className="character-relation character-relation-link"
        key={relatedEvent.id}
        onClick={() => {
          const eventIndex = events.findIndex(
            (item) => item.id === relatedEvent.id
          )
          setSelectedEvent(eventIndex)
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
