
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
    epithet: 'A origem primordial',
    type: 'ENTIDADE PRIMORDIAL',
    description: 'Na Teogonia de Hesíodo, Caos é a primeira realidade a surgir. Representa uma condição primordial anterior à organização do cosmos.',
    origin: 'O princípio da cosmogonia grega.',
    attributes: 'Origem, vazio primordial e separação.',
    descendants: ['Érebo', 'Nix'],
    relatedEvents: ['O Caos primordial']
  },
  {
    id: 'gaia',
    name: 'Gaia',
    epithet: 'A personificação da Terra',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Gaia representa a própria Terra. Uma das primeiras entidades a surgir, torna-se origem de importantes gerações de divindades e criaturas.',
    origin: 'Surge após Caos na Teogonia de Hesíodo.',
    attributes: 'Terra, fertilidade, criação e maternidade.',
    descendants: ['Urano', 'Montanhas', 'Ponto', 'Titãs'],
    relatedEvents: ['O Caos primordial', 'O nascimento dos Titãs']
  },
  {
    id: 'tartaro',
    name: 'Tártaro',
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
    epithet: 'A personificação da Noite',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Nix é a personificação da Noite. Uma entidade poderosa e misteriosa, associada a diversas forças e aspectos da existência.',
    origin: 'Nasce de Caos, segundo Hesíodo.',
    attributes: 'Noite, escuridão e mistério.',
    descendants: ['Éter', 'Hemera', 'Hipnos', 'Tânatos'],
    relatedEvents: ['O Caos primordial']
  },
  {
    id: 'erebo',
    name: 'Érebo',
    epithet: 'A personificação da Escuridão',
    type: 'DIVINDADE PRIMORDIAL',
    description: 'Érebo representa a escuridão profunda. É uma das entidades que surgem de Caos na narrativa de Hesíodo.',
    origin: 'Nasce de Caos.',
    attributes: 'Escuridão e trevas primordiais.',
    descendants: ['Éter', 'Hemera'],
    relatedEvents: ['O Caos primordial']
  }
]


const events = [
  
{
  period: 'ORIGENS DO COSMO',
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
    title: 'O surgimento de Gaia',
    short: 'Gaia',
    subtitle: 'A personificação da Terra',
    symbol: '♧',
    location: 'A Terra primordial',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gaia_entrusts_Erichthonios_to_Athena_(Louvre,_Ma_579)_(28195849402).jpg',
    imageAlt: 'Representação clássica de Gaia em relevo de mármore',
    source: 'https://commons.wikimedia.org/wiki/File:Gaia_entrusts_Erichthonios_to_Athena_(Louvre,_Ma_579)_(28195849402).jpg',
    description: 'Gaia surge como a própria Terra. Ela dá origem a Urano, às montanhas e ao mar, tornando-se uma figura fundamental nas genealogias divinas.',
    characters: 'Gaia, Urano e Ponto',
    detail: 'Gaia ocupa um papel central na origem de várias gerações de deuses e criaturas da mitologia grega.'
  },
  {
    period: 'ERA DOS TITÃS',
    title: 'O reinado de Cronos',
    short: 'Cronos',
    subtitle: 'A geração dos Titãs',
    symbol: '⌛',
    location: 'O domínio dos Titãs',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rhea%20handing%20a%20swaddled%20stone%20to%20Cronus%2C%20Attic%20terracotta%20pelike%2C%20c.%20460%E2%80%93450%20BC%2C%20Met%2006.1021.144.jpg%20%28cropped%29.jpg',
    imageAlt: 'Antiga representação de Cronos e Reia',
    source: 'https://commons.wikimedia.org/wiki/File:Rhea_handing_a_swaddled_stone_to_Cronus,_Attic_terracotta_pelike,_c._460%E2%80%93450_BC,_Met_06.1021.144.jpg_(cropped).jpg',
    description: 'Cronos, filho de Urano e Gaia, toma o poder. Temendo uma profecia, passa a devorar os próprios filhos para impedir que um deles o destrone.',
    characters: 'Cronos, Reia, Zeus, Héstia, Deméter, Hera, Hades e Poseidon',
    detail: 'Reia consegue salvar Zeus, escondendo-o de Cronos. Essa decisão prepara o caminho para uma mudança de poder.'
  },
  {
    period: 'GUERRA DIVINA',
    title: 'A Titanomaquia',
    short: 'Titanomaquia',
    subtitle: 'Deuses contra Titãs',
    symbol: '⚔',
    location: 'O confronto entre Olimpo e Titãs',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Titanernes%20fald.jpg',
    imageAlt: 'Pintura histórica da queda dos Titãs',
    source: 'https://commons.wikimedia.org/wiki/File:Titanernes_fald.jpg',
    description: 'Zeus cresce e desafia Cronos. Começa uma grande guerra entre os deuses olímpicos e os Titãs pelo domínio do cosmos.',
    characters: 'Zeus, Cronos, aliados olímpicos e Titãs',
    detail: 'Com a vitória de Zeus e seus aliados, uma nova ordem divina se estabelece. Algumas tradições também destacam a participação dos Ciclopes e dos Hecatônquiros.'
  },
  {
    period: 'NOVA ORDEM DIVINA',
    title: 'A ascensão dos olímpicos',
    short: 'Olímpicos',
    subtitle: 'A divisão dos domínios',
    symbol: '♛',
    location: 'Monte Olimpo',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/James%20Thornhill%20%281675-1676-1734%29%20%28circle%20of%29%20-%20The%20Gods%20on%20Mount%20Olympus%20-%201975-211%20-%20Portsmouth%20Museums%20and%20Visitor%20Services.jpg',
    imageAlt: 'Pintura clássica dos deuses no Monte Olimpo',
    source: 'https://commons.wikimedia.org/wiki/File:James_Thornhill_(1675-1676-1734)_(circle_of)_-_The_Gods_on_Mount_Olympus_-_1975-211_-_Portsmouth_Museums_and_Visitor_Services.jpg',
    description: 'Após a vitória, Zeus, Poseidon e Hades dividem entre si os grandes domínios do universo: céu, mares e mundo dos mortos.',
    characters: 'Zeus, Poseidon e Hades',
    detail: 'O Olimpo torna-se o centro simbólico do poder dos deuses olímpicos, embora Hades governe o mundo dos mortos.'
  },
  {
    period: 'ERA DOS HERÓIS',
    title: 'O nascimento dos grandes heróis',
    short: 'Heróis',
    subtitle: 'Mortais e imortais',
    symbol: '⚜',
    location: 'Reinos e terras da Grécia mítica',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ubaldo_Gandolfi_-_Hercules_and_the_Lernean_Hydra.jpg',
    imageAlt: 'Hércules enfrentando a Hidra de Lerna em pintura de Ubaldo Gandolfi',
    source: 'https://commons.wikimedia.org/wiki/File:Ubaldo_Gandolfi_-_Hercules_and_the_Lernean_Hydra.jpg',
    description: 'As narrativas passam a destacar heróis como Perseu, Hércules e Teseu, figuras que enfrentam monstros, desafios e destinos extraordinários.',
    characters: 'Perseu, Hércules, Teseu e outros heróis',
    detail: 'Os ciclos heroicos possuem histórias próprias e nem sempre acontecem em uma sequência cronológica comum a todas as tradições.'
  },
  {
    period: 'CICLO TROIANO',
    title: 'A Guerra de Troia',
    short: 'Troia',
    subtitle: 'Uma das narrativas mais famosas',
    symbol: '🏛',
    location: 'Cidade de Troia, na Anatólia',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/The%20burning%20of%20Troy%2C%20Gillis%20Mostaert.jpeg',
    imageAlt: 'Pintura histórica da destruição de Troia',
    source: 'https://commons.wikimedia.org/wiki/File:Gillis_Mostaert_(I)_-_The_burning_of_Troy.jpg',
    description: 'A Guerra de Troia reúne heróis, reis e deuses em uma narrativa sobre honra, orgulho, destino e conflito. A Ilíada de Homero narra parte desse ciclo.',
    characters: 'Aquiles, Heitor, Helena, Agamêmnon e Odisseu',
    detail: 'A Ilíada não conta toda a guerra: começa quando o conflito já está em andamento e concentra-se em um período específico.'
  },
]


function App() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(0)
  const [selectedCharacter, setSelectedCharacter] = useState(null)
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
  <span>DESCENDÊNCIA</span>

  <div className="character-relations">
{selectedCharacter.descendants.map((name) => {
  const relatedCharacter = characters.find(
    (character) => character.name === name
  )

  return relatedCharacter ? (
    <button
      className="character-relation character-relation-link"
      key={name}
      onClick={() => setSelectedCharacter(relatedCharacter)}
    >
      {name} ↗
    </button>
  ) : (
    <span className="character-relation" key={name}>
      {name}
    </span>
  )
})}
  </div>
</div>

            <div className="character-detail">
  <span>ACONTECIMENTOS RELACIONADOS</span>

  <div className="character-relations">
    {selectedCharacter.relatedEvents.map((event) => (
      <span className="character-relation" key={event}>
        {event}
      </span>
    ))}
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