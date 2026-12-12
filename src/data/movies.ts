import type { ArchiveEntry } from './types';

export const MCU_MOVIES: ArchiveEntry[] = [
  {
    id: 'iron-man',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/iron-man.jpg',
    title: 'Iron Man',
    releaseDate: '2008-05-02',
    releaseYear: 2008,
    releaseOrder: 1,
    chronologicalPosition: 3,
    inUniverseYear: '2008',
    chronologyStatus: 'confirmed',
    phase: 1,
    saga: 'Infinity Saga',
    runtimeMinutes: 126,
    director: 'Jon Favreau',
    synopsis:
      'Industrialist genius Tony Stark is captured by the Ten Rings in Afghanistan, builds a powered armor suit to escape, and publicly declares himself Iron Man, igniting the modern superhero age and drawing S.H.I.E.L.D. Director Nick Fury to his door.',
    characters: ['tony-stark', 'james-rhodes', 'pepper-potts', 'nick-fury'],
    keyArtifactOrEvent: 'Mark I–III Arc Reactor Armor & S.H.I.E.L.D. Avengers Initiative',
    importantConnections: [
      {
        targetMovieId: 'iron-man-2',
        label: 'Direct Sequel',
        description: 'Continues Tony Stark’s public life as Iron Man and his palladium poisoning crisis.'
      },
      {
        targetMovieId: 'the-avengers',
        label: 'Avengers Initiative',
        description: 'Nick Fury’s post-credits pitch sets the Avengers recruitment arc in motion.'
      },
      {
        targetMovieId: 'shang-chi',
        label: 'Ten Rings Legacy',
        description: 'Introduces the Ten Rings organization, later revealed as a front linked to Wenwu.'
      }
    ],
    artwork: {
      primaryColor: '#7F1D1D',
      secondaryColor: '#1E1B18',
      accentColor: '#38BDF8',
      motif: 'arc-reactor',
      catalogCode: 'ARC-001',
      tagline: 'PROOF THAT TONY STARK HAS A HEART'
    },
    platform: 'Theatrical'
  },
  {
    id: 'the-incredible-hulk',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/the-incredible-hulk.jpg',
    title: 'The Incredible Hulk',
    releaseDate: '2008-06-13',
    releaseYear: 2008,
    releaseOrder: 2,
    chronologicalPosition: 5,
    inUniverseYear: '2010',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Events overlap with Iron Man 2 and Thor during "Fury’s Big Week" in 2010.',
    phase: 1,
    saga: 'Infinity Saga',
    runtimeMinutes: 112,
    director: 'Louis Leterrier',
    synopsis:
      'On the run from General Thaddeus Ross after a gamma radiation accident transforms him into the Hulk, scientist Bruce Banner searches for a cure while Emil Blonsky undergoes an unstable transformation into the Abomination.',
    characters: ['bruce-banner', 'tony-stark', 'thaddeus-ross'],
    keyArtifactOrEvent: 'Harlem Duel & Gamma Super-Soldier Program',
    importantConnections: [
      {
        targetMovieId: 'the-avengers',
        label: 'Banner Joins Team',
        description: 'Establishes Bruce Banner’s fugitive status before Natasha Romanoff recruits him in Kolkata.'
      },
      {
        targetMovieId: 'captain-america-brave-new-world',
        label: 'Ross & Sterns Payoff',
        description: 'Thaddeus Ross, Samuel Sterns, and Betty Ross return decades later in a global conspiracy.'
      }
    ],
    artwork: {
      primaryColor: '#14532D',
      secondaryColor: '#090D0B',
      accentColor: '#4ADE80',
      motif: 'gamma-core',
      catalogCode: 'ARC-002',
      tagline: 'GAMMA RADIATION INCIDENT · CULVER UNIVERSITY'
    },
    platform: 'Theatrical'
  },
  {
    id: 'iron-man-2',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/iron-man-2.jpg',
    title: 'Iron Man 2',
    releaseDate: '2010-05-07',
    releaseYear: 2010,
    releaseOrder: 3,
    chronologicalPosition: 4,
    inUniverseYear: '2010',
    chronologyStatus: 'confirmed',
    phase: 1,
    saga: 'Infinity Saga',
    runtimeMinutes: 124,
    director: 'Jon Favreau',
    synopsis:
      'Pressured by the U.S. government to surrender the Iron Man tech and slowly dying from his arc reactor’s palladium core, Tony Stark confronts Ivan Vanko while Natasha Romanoff infiltrates Stark Industries for S.H.I.E.L.D.',
    characters: ['tony-stark', 'natasha-romanoff', 'james-rhodes', 'nick-fury', 'pepper-potts'],
    keyArtifactOrEvent: 'New Element Synthesis & War Machine Activation',
    importantConnections: [
      {
        targetMovieId: 'thor',
        label: 'Phil Coulson Departs',
        description: 'Agent Coulson leaves Stark’s perimeter to investigate a mysterious crater in New Mexico.'
      },
      {
        targetMovieId: 'captain-america-the-first-avenger',
        label: 'Howard Stark Research',
        description: 'Howard Stark’s legacy research points directly to the Tesseract and Super-Soldier era.'
      }
    ],
    artwork: {
      primaryColor: '#991B1B',
      secondaryColor: '#0F172A',
      accentColor: '#FBBF24',
      motif: 'dual-armor',
      catalogCode: 'ARC-003',
      tagline: 'STARK EXPO · NEW ELEMENT SYNTHESIS'
    },
    platform: 'Theatrical'
  },
  {
    id: 'thor',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/thor.jpg',
    title: 'Thor',
    releaseDate: '2011-05-06',
    releaseYear: 2011,
    releaseOrder: 4,
    chronologicalPosition: 6,
    inUniverseYear: '2010',
    chronologyStatus: 'confirmed',
    phase: 1,
    saga: 'Infinity Saga',
    runtimeMinutes: 115,
    director: 'Kenneth Branagh',
    synopsis:
      'Banished from Asgard to Earth without his powers by Odin, the arrogant warrior Thor learns humility among human scientists in New Mexico while his adoptive brother Loki seizes the Asgardian throne.',
    characters: ['thor', 'loki', 'clint-barton', 'nick-fury'],
    keyArtifactOrEvent: 'The Bifrost Bridge & Mjolnir Worthiness Enchantment',
    importantConnections: [
      {
        targetMovieId: 'the-avengers',
        label: 'Loki & The Tesseract',
        description: 'Post-credits reveals Loki observing Erik Selvig and the Tesseract inside S.H.I.E.L.D.'
      },
      {
        targetMovieId: 'thor-the-dark-world',
        label: 'Broken Bifrost',
        description: 'Destruction of the Bifrost shapes Asgard’s Nine Realms crisis in the sequel.'
      }
    ],
    artwork: {
      primaryColor: '#1E3A8A',
      secondaryColor: '#090D16',
      accentColor: '#60A5FA',
      motif: 'bifrost',
      catalogCode: 'ARC-004',
      tagline: 'WHOSOEVER HOLDS THIS HAMMER · NINE REALMS'
    },
    platform: 'Theatrical'
  },
  {
    id: 'captain-america-the-first-avenger',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/captain-america-the-first-avenger.jpg',
    title: 'Captain America: The First Avenger',
    releaseDate: '2011-07-22',
    releaseYear: 2011,
    releaseOrder: 5,
    chronologicalPosition: 1,
    inUniverseYear: '1942–1945',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Primary events unfold during World War II (1942–1945), framed by modern-day recovery in 2011.',
    phase: 1,
    saga: 'Infinity Saga',
    runtimeMinutes: 124,
    director: 'Joe Johnston',
    synopsis:
      'Rejected from military service due to frail health, Steve Rogers volunteers for Project Rebirth, becoming the super-soldier Captain America to stop Johann Schmidt’s HYDRA division from weaponizing the Tesseract.',
    characters: ['steve-rogers', 'bucky-barnes', 'peggy-carter', 'nick-fury'],
    keyArtifactOrEvent: 'Super-Soldier Serum & The Tesseract (Space Stone)',
    importantConnections: [
      {
        targetMovieId: 'captain-america-the-winter-soldier',
        label: 'Bucky & HYDRA',
        description: 'Bucky Barnes’ apparent fall and HYDRA’s survival return to haunt Steve in 2014.'
      },
      {
        targetMovieId: 'the-avengers',
        label: 'Tesseract Recovery',
        description: 'Howard Stark recovers the Tesseract from the Arctic, leading to Project P.E.G.A.S.U.S.'
      },
      {
        targetMovieId: 'avengers-endgame',
        label: 'The Dance Fulfilled',
        description: 'Steve Rogers’ promised dance with Peggy Carter becomes Endgame’s emotional closing note.'
      }
    ],
    artwork: {
      primaryColor: '#1D4ED8',
      secondaryColor: '#111827',
      accentColor: '#EF4444',
      motif: 'vibranium-shield',
      catalogCode: 'ARC-005',
      tagline: 'PROJECT REBIRTH · SSR ARCHIVE 1943'
    },
    platform: 'Theatrical'
  },
  {
    id: 'the-avengers',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/the-avengers.jpg',
    title: 'The Avengers',
    releaseDate: '2012-05-04',
    releaseYear: 2012,
    releaseOrder: 6,
    chronologicalPosition: 7,
    inUniverseYear: '2012',
    chronologyStatus: 'confirmed',
    phase: 1,
    saga: 'Infinity Saga',
    runtimeMinutes: 143,
    director: 'Joss Whedon',
    synopsis:
      'When Loki steals the Tesseract and opens a portal above Manhattan for the Chitauri armada, Nick Fury unites Iron Man, Captain America, Thor, Hulk, Black Widow, and Hawkeye for the first time to defend Earth.',
    characters: [
      'tony-stark',
      'steve-rogers',
      'thor',
      'bruce-banner',
      'natasha-romanoff',
      'clint-barton',
      'loki',
      'nick-fury'
    ],
    keyArtifactOrEvent: 'The Battle of New York & Mind Stone Scepter',
    importantConnections: [
      {
        targetMovieId: 'avengers-age-of-ultron',
        label: 'Chitauri Trauma & Scepter',
        description: 'Tony’s fear of cosmic invasion and Loki’s Scepter directly birth Ultron.'
      },
      {
        targetMovieId: 'avengers-endgame',
        label: '2012 Time Heist',
        description: 'The Avengers revisit the Battle of New York to retrieve three Infinity Stones.'
      },
      {
        targetMovieId: 'spider-man-homecoming',
        label: 'Chitauri Salvage',
        description: 'Damage Control shuts down Adrian Toomes’ salvage operation after the Manhattan battle.'
      }
    ],
    artwork: {
      primaryColor: '#B91C1C',
      secondaryColor: '#0B1120',
      accentColor: '#38BDF8',
      motif: 'stark-tower',
      catalogCode: 'ARC-006',
      tagline: 'EARTH’S MIGHTIEST HEROES · BATTLE OF NEW YORK'
    },
    platform: 'Theatrical'
  },
  {
    id: 'iron-man-3',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/iron-man-3.jpg',
    title: 'Iron Man 3',
    releaseDate: '2013-05-03',
    releaseYear: 2013,
    releaseOrder: 7,
    chronologicalPosition: 8,
    inUniverseYear: '2012–2013',
    chronologyStatus: 'confirmed',
    phase: 2,
    saga: 'Infinity Saga',
    runtimeMinutes: 130,
    director: 'Shane Black',
    synopsis:
      'Haunted by insomnia and PTSD after the Battle of New York, Tony Stark investigates Aldrich Killian’s Extremis conspiracy and a theatrical "Mandarin" broadcast that targets his Malibu home and Pepper Potts.',
    characters: ['tony-stark', 'james-rhodes', 'pepper-potts', 'bruce-banner'],
    keyArtifactOrEvent: 'Clean Slate Protocol & Extremis Virus',
    importantConnections: [
      {
        targetMovieId: 'avengers-age-of-ultron',
        label: 'Iron Legion Evolution',
        description: 'Tony transitions from piloted suits to autonomous drones to protect Earth.'
      },
      {
        targetMovieId: 'shang-chi',
        label: 'Trevor Slattery Returns',
        description: 'Fake Mandarin Trevor Slattery resurfaces as a prisoner of the real Wenwu.'
      }
    ],
    artwork: {
      primaryColor: '#C2410C',
      secondaryColor: '#140C08',
      accentColor: '#FDBA74',
      motif: 'extremis',
      catalogCode: 'ARC-007',
      tagline: 'HOUSE PARTY PROTOCOL · MARK XLII'
    },
    platform: 'Theatrical'
  },
  {
    id: 'thor-the-dark-world',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/thor-the-dark-world.jpg',
    title: 'Thor: The Dark World',
    releaseDate: '2013-11-08',
    releaseYear: 2013,
    releaseOrder: 8,
    chronologicalPosition: 9,
    inUniverseYear: '2013',
    chronologyStatus: 'confirmed',
    phase: 2,
    saga: 'Infinity Saga',
    runtimeMinutes: 112,
    director: 'Alan Taylor',
    synopsis:
      'As the Nine Realms align in the Convergence, Jane Foster absorbs the Aether (an ancient weapon sought by Malekith and the Dark Elves), forcing Thor into an uneasy alliance with an imprisoned Loki.',
    characters: ['thor', 'loki'],
    keyArtifactOrEvent: 'The Aether (Reality Stone) & Convergence',
    importantConnections: [
      {
        targetMovieId: 'guardians-of-the-galaxy',
        label: 'Aether to The Collector',
        description: 'Volstagg and Sif entrust the Reality Stone to Taneleer Tivan on Knowhere.'
      },
      {
        targetMovieId: 'avengers-endgame',
        label: 'Asgard 2013 Extraction',
        description: 'Thor and Rocket travel back to this day to recover the Reality Stone and Mjolnir.'
      }
    ],
    artwork: {
      primaryColor: '#9F1239',
      secondaryColor: '#0F0A14',
      accentColor: '#FB7185',
      motif: 'aether',
      catalogCode: 'ARC-008',
      tagline: 'THE CONVERGENCE · REALITY STONE'
    },
    platform: 'Theatrical'
  },
  {
    id: 'captain-america-the-winter-soldier',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/captain-america-the-winter-soldier.jpg',
    title: 'Captain America: The Winter Soldier',
    releaseDate: '2014-04-04',
    releaseYear: 2014,
    releaseOrder: 9,
    chronologicalPosition: 10,
    inUniverseYear: '2014',
    chronologyStatus: 'confirmed',
    phase: 2,
    saga: 'Infinity Saga',
    runtimeMinutes: 136,
    director: 'Anthony & Joe Russo',
    synopsis:
      'Working alongside Natasha Romanoff and new ally Sam Wilson, Steve Rogers uncovers Project Insight (a covert HYDRA takeover nested inside S.H.I.E.L.D.) and clashes with a brainwashed assassin from his past: the Winter Soldier.',
    characters: ['steve-rogers', 'natasha-romanoff', 'sam-wilson', 'bucky-barnes', 'nick-fury', 'wanda-maximoff'],
    keyArtifactOrEvent: 'Collapse of S.H.I.E.L.D. & Project Insight',
    importantConnections: [
      {
        targetMovieId: 'avengers-age-of-ultron',
        label: 'Avengers Operate Independently',
        description: 'With S.H.I.E.L.D. dissolved, the Avengers hunt remaining HYDRA cells and Loki’s Scepter.'
      },
      {
        targetMovieId: 'captain-america-civil-war',
        label: 'Hunt for Bucky Barnes',
        description: 'Steve’s search for Bucky and Sokovia Accords friction fracture the Avengers.'
      }
    ],
    artwork: {
      primaryColor: '#334155',
      secondaryColor: '#090D14',
      accentColor: '#DC2626',
      motif: 'helicarrier',
      catalogCode: 'ARC-009',
      tagline: 'PROJECT INSIGHT · TRISKELION COMPROMISED'
    },
    platform: 'Theatrical'
  },
  {
    id: 'guardians-of-the-galaxy',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/guardians-of-the-galaxy.jpg',
    title: 'Guardians of the Galaxy',
    releaseDate: '2014-08-01',
    releaseYear: 2014,
    releaseOrder: 10,
    chronologicalPosition: 11,
    inUniverseYear: '2014',
    chronologyStatus: 'confirmed',
    phase: 2,
    saga: 'Infinity Saga',
    runtimeMinutes: 121,
    director: 'James Gunn',
    synopsis:
      'Outlaw scavenger Peter Quill steals a mysterious orb on Morag and forms a reluctant pact with Gamora, Rocket, Groot, and Drax to keep the Power Stone out of Ronan the Accuser’s hands above Xandar.',
    characters: ['peter-quill', 'gamora', 'rocket-raccoon', 'groot', 'drax', 'nebula', 'thanos'],
    keyArtifactOrEvent: 'The Orb (Power Stone) & Nova Corps Vault',
    importantConnections: [
      {
        targetMovieId: 'guardians-of-the-galaxy-vol-2',
        label: 'Team Formation',
        description: 'Continues shortly after Xandar with the newly formed Guardians taking mercenary contracts.'
      },
      {
        targetMovieId: 'avengers-infinity-war',
        label: 'Thanos Enters Directly',
        description: 'Introduces Thanos’ warpath for the Power Stone and Gamora’s knowledge of Soul Stone.'
      }
    ],
    artwork: {
      primaryColor: '#7E22CE',
      secondaryColor: '#0D071A',
      accentColor: '#E879F9',
      motif: 'orb-galaxy',
      catalogCode: 'ARC-010',
      tagline: 'MORAG ORB · BATTLE OF XANDAR'
    },
    platform: 'Theatrical'
  },
  {
    id: 'avengers-age-of-ultron',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/avengers-age-of-ultron.jpg',
    title: 'Avengers: Age of Ultron',
    releaseDate: '2015-05-01',
    releaseYear: 2015,
    releaseOrder: 11,
    chronologicalPosition: 13,
    inUniverseYear: '2015',
    chronologyStatus: 'confirmed',
    phase: 2,
    saga: 'Infinity Saga',
    runtimeMinutes: 141,
    director: 'Joss Whedon',
    synopsis:
      'Attempting to build a global defense AI using Loki’s Scepter, Tony Stark and Bruce Banner inadvertently unleash Ultron. As Sokovia rises into the sky, the Avengers ally with Wanda Maximoff and Vision to avert extinction.',
    characters: [
      'tony-stark',
      'steve-rogers',
      'thor',
      'bruce-banner',
      'natasha-romanoff',
      'clint-barton',
      'wanda-maximoff',
      'vision',
      'sam-wilson',
      'james-rhodes'
    ],
    keyArtifactOrEvent: 'Creation of Ultron, Vision & Destruction of Sokovia',
    importantConnections: [
      {
        targetMovieId: 'captain-america-civil-war',
        label: 'Sokovia Accords Catalyst',
        description: 'Civilian devastation in Sokovia prompts the UN to regulate the Avengers.'
      },
      {
        targetMovieId: 'thor-ragnarok',
        label: 'Hulk Leaves Earth',
        description: 'Hulk pilots a Quinjet into space, eventually crashing on Sakaar.'
      }
    ],
    artwork: {
      primaryColor: '#DC2626',
      secondaryColor: '#0B0F17',
      accentColor: '#F59E0B',
      motif: 'ultron-nexus',
      catalogCode: 'ARC-011',
      tagline: 'SOKOVIA PROTOCOL · MIND STONE AWAKENING'
    },
    platform: 'Theatrical'
  },
  {
    id: 'ant-man',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/ant-man.jpg',
    title: 'Ant-Man',
    releaseDate: '2015-07-17',
    releaseYear: 2015,
    releaseOrder: 12,
    chronologicalPosition: 14,
    inUniverseYear: '2015',
    chronologyStatus: 'confirmed',
    phase: 2,
    saga: 'Infinity Saga',
    runtimeMinutes: 117,
    director: 'Peyton Reed',
    synopsis:
      'Newly released ex-convict Scott Lang is recruited by physicist Hank Pym and Hope van Dyne to don the size-shifting Ant-Man suit and stop Darren Cross from weaponizing Pym Particles as the Yellowjacket.',
    characters: ['scott-lang', 'hope-van-dyne', 'sam-wilson'],
    keyArtifactOrEvent: 'Pym Particles & First Quantum Realm Return',
    importantConnections: [
      {
        targetMovieId: 'captain-america-civil-war',
        label: 'Falcon Recruits Scott',
        description: 'Scott’s skirmish with Sam Wilson at the Avengers Compound leads to his Berlin recruitment.'
      },
      {
        targetMovieId: 'avengers-endgame',
        label: 'Quantum Realm Discovery',
        description: 'Scott’s survival in the subatomic Quantum Realm unlocks time-travel physics later.'
      }
    ],
    artwork: {
      primaryColor: '#B91C1C',
      secondaryColor: '#111318',
      accentColor: '#94A3B8',
      motif: 'pym-particles',
      catalogCode: 'ARC-012',
      tagline: 'PYM TECHNOLOGIES · QUANTUM ENTRY'
    },
    platform: 'Theatrical'
  },
  {
    id: 'captain-america-civil-war',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/captain-america-civil-war.jpg',
    title: 'Captain America: Civil War',
    releaseDate: '2016-05-06',
    releaseYear: 2016,
    releaseOrder: 13,
    chronologicalPosition: 15,
    inUniverseYear: '2016',
    chronologyStatus: 'confirmed',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 147,
    director: 'Anthony & Joe Russo',
    synopsis:
      'UN oversight via the Sokovia Accords and Helmut Zemo’s manipulation over the Winter Soldier’s past split the Avengers into rival factions led by Tony Stark and Steve Rogers, introducing T’Challa and Peter Parker.',
    characters: [
      'steve-rogers',
      'tony-stark',
      'bucky-barnes',
      'natasha-romanoff',
      'sam-wilson',
      'james-rhodes',
      'clint-barton',
      'wanda-maximoff',
      'vision',
      'scott-lang',
      'tchalla',
      'peter-parker'
    ],
    keyArtifactOrEvent: 'Sokovia Accords & Schism of the Avengers',
    importantConnections: [
      {
        targetMovieId: 'black-widow',
        label: 'Natasha on the Run',
        description: 'Directly follows Natasha’s betrayal of Tony’s faction at Leipzig Airport.'
      },
      {
        targetMovieId: 'black-panther',
        label: 'T’Challa’s Coronation',
        description: 'King T’Chaka’s assassination in Vienna compels T’Challa to return to Wakanda.'
      },
      {
        targetMovieId: 'spider-man-homecoming',
        label: 'Stark Mentorship',
        description: 'Peter Parker returns to Queens after fighting alongside Team Iron Man.'
      }
    ],
    artwork: {
      primaryColor: '#991B1B',
      secondaryColor: '#1E293B',
      accentColor: '#60A5FA',
      motif: 'fractured-shield',
      catalogCode: 'ARC-013',
      tagline: 'DIVIDED WE FALL · SOKOVIA ACCORDS'
    },
    platform: 'Theatrical'
  },
  {
    id: 'doctor-strange',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/doctor-strange.jpg',
    title: 'Doctor Strange',
    releaseDate: '2016-11-04',
    releaseYear: 2016,
    releaseOrder: 14,
    chronologicalPosition: 19,
    inUniverseYear: '2016–2017',
    chronologyStatus: 'confirmed',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 115,
    director: 'Scott Derrickson',
    synopsis:
      'After a car crash destroys his surgical career, brilliant neurosurgeon Stephen Strange travels to Kamar-Taj, mastering the mystic arts and wielding the Eye of Agamotto against Kaecilius and Dormammu.',
    characters: ['stephen-strange', 'wong', 'thor'],
    keyArtifactOrEvent: 'Eye of Agamotto (Time Stone) & Dark Dimension Bargain',
    importantConnections: [
      {
        targetMovieId: 'thor-ragnarok',
        label: 'Sanctum Consultation',
        description: 'Post-credits depicts Strange helping Thor locate Odin in Norway.'
      },
      {
        targetMovieId: 'avengers-infinity-war',
        label: 'Guardian of the Time Stone',
        description: 'Strange defends the Time Stone in New York and on Titan.'
      }
    ],
    artwork: {
      primaryColor: '#065F46',
      secondaryColor: '#0B0F14',
      accentColor: '#34D399',
      motif: 'sanctum-mandala',
      catalogCode: 'ARC-014',
      tagline: 'KAMAR-TAJ · EYE OF AGAMOTTO'
    },
    platform: 'Theatrical'
  },
  {
    id: 'guardians-of-the-galaxy-vol-2',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/guardians-of-the-galaxy-vol-2.jpg',
    title: 'Guardians of the Galaxy Vol. 2',
    releaseDate: '2017-05-05',
    releaseYear: 2017,
    releaseOrder: 15,
    chronologicalPosition: 12,
    inUniverseYear: '2014',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Takes place only a few months after the first Guardians film in late 2014.',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 136,
    director: 'James Gunn',
    synopsis:
      'Months after saving Xandar, the Guardians meet Peter Quill’s Celestial father Ego, uncover the dark truth behind his "Expansion" plan, and welcome Mantis while Nebula reconciles with Gamora.',
    characters: ['peter-quill', 'gamora', 'rocket-raccoon', 'groot', 'drax', 'nebula', 'mantis'],
    keyArtifactOrEvent: 'Celestial Heritage & Yondu’s Sacrifice',
    importantConnections: [
      {
        targetMovieId: 'avengers-infinity-war',
        label: 'Nebula Hunts Thanos',
        description: 'Nebula departs to assassinate Thanos, leading to her capture before Infinity War.'
      }
    ],
    artwork: {
      primaryColor: '#9D174D',
      secondaryColor: '#120A1E',
      accentColor: '#FBBF24',
      motif: 'cassette-star',
      catalogCode: 'ARC-015',
      tagline: 'AWESOME MIX VOL. 2 · EGO’S PLANET'
    },
    platform: 'Theatrical'
  },
  {
    id: 'spider-man-homecoming',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/spider-man-homecoming.jpg',
    title: 'Spider-Man: Homecoming',
    releaseDate: '2017-07-07',
    releaseYear: 2017,
    releaseOrder: 16,
    chronologicalPosition: 18,
    inUniverseYear: '2016',
    chronologyStatus: 'confirmed',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 133,
    director: 'Jon Watts',
    synopsis:
      'Eager to prove himself beyond friendly neighborhood patrols after the Berlin airport clash, teenager Peter Parker investigates Adrian Toomes’ Chitauri-tech arms ring while Tony Stark tests his readiness.',
    characters: ['peter-parker', 'tony-stark', 'pepper-potts'],
    keyArtifactOrEvent: 'Vulture Salvage Heist & Stark Suit Trial',
    importantConnections: [
      {
        targetMovieId: 'avengers-infinity-war',
        label: 'Iron Spider Suit',
        description: 'Tony Stark offers Peter an Avengers spot and unveils the Iron Spider armor later worn in space.'
      },
      {
        targetMovieId: 'spider-man-far-from-home',
        label: 'High School Arc',
        description: 'Continues Peter’s life with MJ and Ned before the post-Blip European trip.'
      }
    ],
    artwork: {
      primaryColor: '#DC2626',
      secondaryColor: '#0F172A',
      accentColor: '#38BDF8',
      motif: 'web-crest',
      catalogCode: 'ARC-016',
      tagline: 'QUEENS, NEW YORK · TRAINING WHEELS PROTOCOL'
    },
    platform: 'Theatrical'
  },
  {
    id: 'thor-ragnarok',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/thor-ragnarok.jpg',
    title: 'Thor: Ragnarok',
    releaseDate: '2017-11-03',
    releaseYear: 2017,
    releaseOrder: 17,
    chronologicalPosition: 20,
    inUniverseYear: '2017',
    chronologyStatus: 'confirmed',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 130,
    director: 'Taika Waititi',
    synopsis:
      'Stranded on the gladiator world Sakaar without Mjolnir, Thor teams up with Hulk, Valkyrie, and Loki to escape the Grandmaster and confront Hela, realizing Asgard is a people rather than a place.',
    characters: ['thor', 'loki', 'bruce-banner', 'valkyrie', 'stephen-strange'],
    keyArtifactOrEvent: 'Destruction of Asgard & Statesman Exodus',
    importantConnections: [
      {
        targetMovieId: 'avengers-infinity-war',
        label: 'Sanctuary II Ambush',
        description: 'End credits show Thanos’ warship intercepting the Asgardian refugee vessel.'
      }
    ],
    artwork: {
      primaryColor: '#B45309',
      secondaryColor: '#120D1D',
      accentColor: '#22D3EE',
      motif: 'thunder-crown',
      catalogCode: 'ARC-017',
      tagline: 'SAKAAR ARENA · PROPHECY OF RAGNAROK'
    },
    platform: 'Theatrical'
  },
  {
    id: 'black-panther',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/black-panther.jpg',
    title: 'Black Panther',
    releaseDate: '2018-02-16',
    releaseYear: 2018,
    releaseOrder: 18,
    chronologicalPosition: 17,
    inUniverseYear: '2016',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Set days after Captain America: Civil War as T’Challa ascends the Wakandan throne.',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 134,
    director: 'Ryan Coogler',
    synopsis:
      'Returning home to the technologically advanced, hidden nation of Wakanda as king, T’Challa faces a profound ideological and physical challenge from Erik Killmonger, forcing Wakanda to open itself to the world.',
    characters: ['tchalla', 'shuri', 'okoye', 'bucky-barnes'],
    keyArtifactOrEvent: 'Vibranium Outreach & Wakanda Revealed',
    importantConnections: [
      {
        targetMovieId: 'avengers-infinity-war',
        label: 'Wakanda Sanctuary',
        description: 'Wakanda serves as the Avengers’ final defensive stand and Bucky’s recovery site.'
      },
      {
        targetMovieId: 'black-panther-wakanda-forever',
        label: 'Shuri & Wakanda Future',
        description: 'Establishes Wakanda’s global Vibranium footprint that triggers conflict with Talokan.'
      }
    ],
    artwork: {
      primaryColor: '#581C87',
      secondaryColor: '#07070C',
      accentColor: '#C084FC',
      motif: 'panther-claw',
      catalogCode: 'ARC-018',
      tagline: 'GOLDEN CITY · VIBRANIUM MOUND'
    },
    platform: 'Theatrical'
  },
  {
    id: 'avengers-infinity-war',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/avengers-infinity-war.jpg',
    title: 'Avengers: Infinity War',
    releaseDate: '2018-04-27',
    releaseYear: 2018,
    releaseOrder: 19,
    chronologicalPosition: 22,
    inUniverseYear: '2018',
    chronologyStatus: 'confirmed',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 149,
    director: 'Anthony & Joe Russo',
    synopsis:
      'With Thanos and the Black Order sweeping across the cosmos to assemble all six Infinity Stones, the fractured Avengers, Guardians, Wakandans, and Sorcerers unite across Titan and Wakanda, yet fail to stop the Snap.',
    characters: [
      'tony-stark',
      'steve-rogers',
      'thor',
      'bruce-banner',
      'natasha-romanoff',
      'stephen-strange',
      'peter-parker',
      'wanda-maximoff',
      'vision',
      'tchalla',
      'shuri',
      'okoye',
      'sam-wilson',
      'bucky-barnes',
      'james-rhodes',
      'peter-quill',
      'gamora',
      'rocket-raccoon',
      'groot',
      'drax',
      'nebula',
      'mantis',
      'loki',
      'wong',
      'thanos',
      'nick-fury'
    ],
    keyArtifactOrEvent: 'The Decimation (The Blip) & Stormbreaker',
    importantConnections: [
      {
        targetMovieId: 'avengers-endgame',
        label: 'Direct Two-Part Finale',
        description: 'Picks up weeks after Thanos erases half of all life in the universe.'
      },
      {
        targetMovieId: 'captain-marvel',
        label: 'Fury’s Pager Signal',
        description: 'Nick Fury pages Carol Danvers moments before turning to dust.'
      }
    ],
    artwork: {
      primaryColor: '#7C2D12',
      secondaryColor: '#0A070F',
      accentColor: '#F59E0B',
      motif: 'infinity-gauntlet',
      catalogCode: 'ARC-019',
      tagline: 'SIX STONES · THE DECIMATION'
    },
    platform: 'Theatrical'
  },
  {
    id: 'ant-man-and-the-wasp',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/ant-man-and-the-wasp.jpg',
    title: 'Ant-Man and the Wasp',
    releaseDate: '2018-07-06',
    releaseYear: 2018,
    releaseOrder: 20,
    chronologicalPosition: 21,
    inUniverseYear: '2018',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Main mission happens just prior to Infinity War; mid-credits scene occurs simultaneously with the Snap.',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 118,
    director: 'Peyton Reed',
    synopsis:
      'Under house arrest after Civil War, Scott Lang partners with Hope van Dyne and Hank Pym to rescue Janet van Dyne from the Quantum Realm while clashing with the quantum-phasing Ghost, until the Blip strands Scott subatomically.',
    characters: ['scott-lang', 'hope-van-dyne', 'ava-starr'],
    keyArtifactOrEvent: 'Quantum Tunnel & Scott Trapped in Quantum Realm',
    importantConnections: [
      {
        targetMovieId: 'avengers-endgame',
        label: 'Time Heist Catalyst',
        description: 'Scott’s 5-hour / 5-year Quantum exit provides the Avengers’ breakthrough for time travel.'
      },
      {
        targetMovieId: 'thunderbolts',
        label: 'Ava Starr / Ghost',
        description: 'Introduces Ghost, who later joins the Thunderbolts* roster.'
      }
    ],
    artwork: {
      primaryColor: '#0F766E',
      secondaryColor: '#0B0F17',
      accentColor: '#F43F5E',
      motif: 'quantum-tunnel',
      catalogCode: 'ARC-020',
      tagline: 'QUANTUM ENTANGLEMENT · SAN FRANCISCO'
    },
    platform: 'Theatrical'
  },
  {
    id: 'captain-marvel',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/captain-marvel.jpg',
    title: 'Captain Marvel',
    releaseDate: '2019-03-08',
    releaseYear: 2019,
    releaseOrder: 21,
    chronologicalPosition: 2,
    inUniverseYear: '1995',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Main story is set in 1995; mid-credits scene jumps to 2018 post-Snap.',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 123,
    director: 'Anna Boden & Ryan Fleck',
    synopsis:
      'Crash-landing on 1995 Earth amid a Kree-Skrull conflict, former USAF pilot Carol Danvers recovers her memories alongside a young Nick Fury, unleashes her Tesseract-charged cosmic powers, and inspires the Avengers name.',
    characters: ['carol-danvers', 'nick-fury', 'monica-rambeau'],
    keyArtifactOrEvent: 'Project P.E.G.A.S.U.S. & Inspiration for Avengers Name',
    importantConnections: [
      {
        targetMovieId: 'avengers-endgame',
        label: 'Cosmic Reinforcement',
        description: 'Carol answers Fury’s pager, rescues Tony and Nebula, and battles Thanos.'
      },
      {
        targetMovieId: 'the-marvels',
        label: 'Kree War Consequences',
        description: 'Carol’s destruction of the Supreme Intelligence triggers the Hala crisis years later.'
      }
    ],
    artwork: {
      primaryColor: '#1E40AF',
      secondaryColor: '#0C0A18',
      accentColor: '#FACC15',
      motif: 'star-emblem',
      catalogCode: 'ARC-021',
      tagline: 'PROJECT P.E.G.A.S.U.S. · 1995'
    },
    platform: 'Theatrical'
  },
  {
    id: 'avengers-endgame',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/avengers-endgame.jpg',
    title: 'Avengers: Endgame',
    releaseDate: '2019-04-26',
    releaseYear: 2019,
    releaseOrder: 22,
    chronologicalPosition: 23,
    inUniverseYear: '2018–2023',
    chronologyStatus: 'confirmed',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 181,
    director: 'Anthony & Joe Russo',
    synopsis:
      'Five years after the Snap, the surviving Avengers execute a quantum Time Heist to gather the Infinity Stones from the past, restore trillions of lives, and defeat 2014 Thanos in an all-out battle that claims Tony Stark and Natasha Romanoff.',
    characters: [
      'tony-stark',
      'steve-rogers',
      'thor',
      'bruce-banner',
      'natasha-romanoff',
      'clint-barton',
      'scott-lang',
      'carol-danvers',
      'james-rhodes',
      'nebula',
      'rocket-raccoon',
      'sam-wilson',
      'bucky-barnes',
      'wanda-maximoff',
      'stephen-strange',
      'peter-parker',
      'tchalla',
      'shuri',
      'okoye',
      'valkyrie',
      'hope-van-dyne',
      'pepper-potts',
      'wong',
      'peter-quill',
      'gamora',
      'groot',
      'drax',
      'mantis',
      'loki',
      'thanos',
      'peggy-carter',
      'nick-fury'
    ],
    keyArtifactOrEvent: 'The Time Heist, The Blip Reversed & Iron Man’s Sacrifice',
    importantConnections: [
      {
        targetMovieId: 'spider-man-far-from-home',
        label: 'Post-Blip World',
        description: 'Explores the immediate grief and geopolitical fallout of Tony Stark’s sacrifice.'
      },
      {
        targetMovieId: 'captain-america-brave-new-world',
        label: 'Mantle Passed to Sam',
        description: 'Elderly Steve Rogers passes the vibranium shield to Sam Wilson.'
      },
      {
        targetMovieId: 'deadpool-and-wolverine',
        label: 'Branching Timelines / TVA',
        description: '2012 Loki’s escape during the Time Heist directly seeded the TVA multiverse arc.'
      }
    ],
    artwork: {
      primaryColor: '#4C1D95',
      secondaryColor: '#07080F',
      accentColor: '#F59E0B',
      motif: 'temporal-mobius',
      catalogCode: 'ARC-022',
      tagline: 'TIME HEIST · END OF THE INFINITY SAGA'
    },
    platform: 'Theatrical'
  },
  {
    id: 'spider-man-far-from-home',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/spider-man-far-from-home.jpg',
    title: 'Spider-Man: Far From Home',
    releaseDate: '2019-07-02',
    releaseYear: 2019,
    releaseOrder: 23,
    chronologicalPosition: 26,
    inUniverseYear: '2024',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Closes the Infinity Saga in release order, occurring eight months after Endgame in Summer 2024.',
    phase: 3,
    saga: 'Infinity Saga',
    runtimeMinutes: 129,
    director: 'Jon Watts',
    synopsis:
      'Struggling with grief over Tony Stark during a European school trip, Peter Parker entrusts Stark’s E.D.I.T.H. glasses to illusionist Quentin Beck (Mysterio), who exposes Spider-Man’s secret identity to the world.',
    characters: ['peter-parker', 'nick-fury'],
    keyArtifactOrEvent: 'E.D.I.T.H. Network & Peter Parker Identity Reveal',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Immediate Continuation',
        description: 'Begins seconds after Mysterio’s broadcast outs Peter Parker in Midtown Manhattan.'
      }
    ],
    artwork: {
      primaryColor: '#991B1B',
      secondaryColor: '#0B1120',
      accentColor: '#10B981',
      motif: 'glass-mask',
      catalogCode: 'ARC-023',
      tagline: 'E.D.I.T.H. PROTOCOL · LONDON BRIDGE'
    },
    platform: 'Theatrical'
  },
  {
    id: 'black-widow',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/black-widow.jpg',
    title: 'Black Widow',
    releaseDate: '2021-07-09',
    releaseYear: 2021,
    releaseOrder: 24,
    chronologicalPosition: 16,
    inUniverseYear: '2016',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Main story occurs between Captain America: Civil War and Avengers: Infinity War; post-credits is set post-Endgame.',
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMinutes: 134,
    director: 'Cate Shortland',
    synopsis:
      'Fleeing the Sokovia Accords, Natasha Romanoff reunites with her surrogate Red Room family (Yelena Belova, Alexei Shostakov, and Melina Vostokoff) to dismantle General Dreykov’s flying fortress and free mind-controlled Widows.',
    characters: ['natasha-romanoff', 'yelena-belova', 'alexei-shostakov', 'thaddeus-ross'],
    keyArtifactOrEvent: 'Red Room Liberation & Yelena Belova Debut',
    importantConnections: [
      {
        targetMovieId: 'avengers-infinity-war',
        label: 'Joining Secret Avengers',
        description: 'Natasha acquires the quinjet and changes her appearance before reuniting with Steve.'
      },
      {
        targetMovieId: 'thunderbolts',
        label: 'Yelena & Red Guardian',
        description: 'Establishes Yelena, Alexei, and Valentina’s recruitment thread leading to Thunderbolts*.'
      }
    ],
    artwork: {
      primaryColor: '#7F1D1D',
      secondaryColor: '#0A0A0E',
      accentColor: '#F87171',
      motif: 'hourglass',
      catalogCode: 'ARC-024',
      tagline: 'RED ROOM ARCHIVE · BUDAPEST'
    },
    platform: 'Theatrical'
  },
  {
    id: 'shang-chi',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/shang-chi.jpg',
    title: 'Shang-Chi and the Legend of the Ten Rings',
    releaseDate: '2021-09-03',
    releaseYear: 2021,
    releaseOrder: 25,
    chronologicalPosition: 24,
    inUniverseYear: '2024',
    chronologyStatus: 'confirmed',
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMinutes: 132,
    director: 'Destin Daniel Cretton',
    synopsis:
      'Martial artist Shaun is forced to confront his past as Shang-Chi when his immortal father Wenwu seeks the mythical village of Ta Lo, awakening the Dweller-in-Darkness and transferring the cosmic Ten Rings to his son.',
    characters: ['shang-chi', 'wong', 'bruce-banner', 'carol-danvers'],
    keyArtifactOrEvent: 'The Ten Rings Beacon & Ta Lo Nexus',
    importantConnections: [
      {
        targetMovieId: 'avengers-endgame',
        label: 'Post-Blip Avengers Network',
        description: 'Wong, Bruce Banner, and Carol Danvers analyze the Ten Rings’ mysterious beacon.'
      }
    ],
    artwork: {
      primaryColor: '#B91C1C',
      secondaryColor: '#0F0D09',
      accentColor: '#FBBF24',
      motif: 'ten-rings',
      catalogCode: 'ARC-025',
      tagline: 'TA LO GATE · ANCIENT RINGS BEACON'
    },
    platform: 'Theatrical'
  },
  {
    id: 'eternals',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/eternals.jpg',
    title: 'Eternals',
    releaseDate: '2021-11-05',
    releaseYear: 2021,
    releaseOrder: 26,
    chronologicalPosition: 25,
    inUniverseYear: '2024',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Spanning millennia of human history, its present-day Awakening unfolds in 2024 after Endgame.',
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMinutes: 156,
    director: 'Chloé Zhao',
    synopsis:
      'Sent to Earth millennia ago by Celestial Arishem to protect humanity from Deviants, the immortal Eternals reunite after the Blip reverses, torn between obeying their cosmic creator or halting the Emergence of Tiamut.',
    characters: ['sersi', 'ikaris'],
    keyArtifactOrEvent: 'Tiamut Petrified in the Indian Ocean & Arishem’s Judgment',
    importantConnections: [
      {
        targetMovieId: 'captain-america-brave-new-world',
        label: 'Tiamut Adamantium Rush',
        description: 'The petrified Celestial Island becomes the world’s source of Adamantium and geopolitical conflict.'
      }
    ],
    artwork: {
      primaryColor: '#1E3A8A',
      secondaryColor: '#080B12',
      accentColor: '#FDE047',
      motif: 'celestial-glyph',
      catalogCode: 'ARC-026',
      tagline: 'CELESTIAL EMERGENCE · UNI-MIND'
    },
    platform: 'Theatrical'
  },
  {
    id: 'spider-man-no-way-home',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/spider-man-no-way-home.jpg',
    title: 'Spider-Man: No Way Home',
    releaseDate: '2021-12-17',
    releaseYear: 2021,
    releaseOrder: 27,
    chronologicalPosition: 27,
    inUniverseYear: '2024',
    chronologyStatus: 'confirmed',
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMinutes: 148,
    director: 'Jon Watts',
    synopsis:
      'When Doctor Strange’s memory-wiping spell goes awry, villains and alternate Spider-Men pour in from across the Multiverse. To seal the fracturing sky, Peter Parker chooses to erase himself from everyone’s memory.',
    characters: ['peter-parker', 'stephen-strange', 'wong'],
    keyArtifactOrEvent: 'Runes of Kof-Kol Spell & Multiversal Breach',
    importantConnections: [
      {
        targetMovieId: 'doctor-strange-multiverse-of-madness',
        label: 'Multiverse Fractures',
        description: 'Demonstrates the fragile barriers between universes ahead of America Chavez’s arrival.'
      },
      {
        targetMovieId: 'spider-man-brand-new-day',
        label: 'The Forgotten Years',
        description: 'Sets up Peter Parker’s isolated vigilante life four years after the memory wipe.'
      }
    ],
    artwork: {
      primaryColor: '#B91C1C',
      secondaryColor: '#0A0D18',
      accentColor: '#38BDF8',
      motif: 'multiverse-web',
      catalogCode: 'ARC-027',
      tagline: 'STATUE OF LIBERTY · MEMORY SPELL'
    },
    platform: 'Theatrical'
  },
  {
    id: 'doctor-strange-multiverse-of-madness',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/doctor-strange-multiverse-of-madness.jpg',
    title: 'Doctor Strange in the Multiverse of Madness',
    releaseDate: '2022-05-06',
    releaseYear: 2022,
    releaseOrder: 28,
    chronologicalPosition: 28,
    inUniverseYear: '2024',
    chronologyStatus: 'confirmed',
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMinutes: 126,
    director: 'Sam Raimi',
    synopsis:
      'Protecting universe-hopping teenager America Chavez, Stephen Strange journeys across Earth-838 and a dying reality as a Darkhold-corrupted Wanda Maximoff unleashes the Scarlet Witch, leaving Strange warned of an Incursion.',
    characters: ['stephen-strange', 'wanda-maximoff', 'wong', 'america-chavez', 'reed-richards'],
    keyArtifactOrEvent: 'The Darkhold, Earth-838 Illuminati & Incursions',
    importantConnections: [
      {
        targetMovieId: 'avengers-endgame',
        label: 'Wanda’s Grief Arc',
        description: 'Follows Wanda’s trauma after Vision’s death and the Westview anomaly.'
      },
      {
        targetMovieId: 'deadpool-and-wolverine',
        label: 'Incursions & Variants',
        description: 'Introduces Incursion lore that frames the wider Multiverse Saga.'
      }
    ],
    artwork: {
      primaryColor: '#881337',
      secondaryColor: '#09060E',
      accentColor: '#F43F5E',
      motif: 'scarlet-prism',
      catalogCode: 'ARC-028',
      tagline: 'EARTH-838 · INCURSION WARNING'
    },
    platform: 'Theatrical'
  },
  {
    id: 'thor-love-and-thunder',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/thor-love-and-thunder.jpg',
    title: 'Thor: Love and Thunder',
    releaseDate: '2022-07-08',
    releaseYear: 2022,
    releaseOrder: 29,
    chronologicalPosition: 30,
    inUniverseYear: '2024–2025',
    chronologyStatus: 'approximate',
    chronologyNote: 'Placed between Black Panther: Wakanda Forever and Quantumania on Disney+ timeline (~2025).',
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMinutes: 119,
    director: 'Taika Waititi',
    synopsis:
      'Seeking inner peace alongside the Guardians before parting ways, Thor crosses paths with Gorr the God Butcher, and discovers Jane Foster wielding a reforged Mjolnir as the Mighty Thor.',
    characters: ['thor', 'valkyrie', 'peter-quill', 'rocket-raccoon', 'groot', 'drax', 'nebula', 'mantis'],
    keyArtifactOrEvent: 'Eternity’s Altar & Omnipotence City',
    importantConnections: [
      {
        targetMovieId: 'guardians-of-the-galaxy-vol-3',
        label: 'Guardians Depart',
        description: 'Thor separates from the Guardians on Indigarr before their Knowhere crisis.'
      }
    ],
    artwork: {
      primaryColor: '#4338CA',
      secondaryColor: '#0D0A1A',
      accentColor: '#38BDF8',
      motif: 'stormbreaker',
      catalogCode: 'ARC-029',
      tagline: 'NEW ASGARD · GATES OF ETERNITY'
    },
    platform: 'Theatrical'
  },
  {
    id: 'black-panther-wakanda-forever',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/black-panther-wakanda-forever.jpg',
    title: 'Black Panther: Wakanda Forever',
    releaseDate: '2022-11-11',
    releaseYear: 2022,
    releaseOrder: 30,
    chronologicalPosition: 29,
    inUniverseYear: '2025',
    chronologyStatus: 'confirmed',
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMinutes: 161,
    director: 'Ryan Coogler',
    synopsis:
      'Mourning the passing of King T’Challa, Shuri, Queen Ramonda, and Okoye defend Wakanda against global Vibranium hunters and Namor, ruler of the hidden underwater kingdom of Talokan.',
    characters: ['shuri', 'okoye'],
    keyArtifactOrEvent: 'Shuri Becomes Black Panther & Talokan Alliance',
    importantConnections: [
      {
        targetMovieId: 'black-panther',
        label: 'Next Generation Mantle',
        description: 'Transitions the Black Panther protector role from T’Challa to Shuri.'
      }
    ],
    artwork: {
      primaryColor: '#0E7490',
      secondaryColor: '#070A10',
      accentColor: '#A855F7',
      motif: 'wakanda-sun',
      catalogCode: 'ARC-030',
      tagline: 'WAKANDA & TALOKAN · HEART-SHAPED HERB'
    },
    platform: 'Theatrical'
  },
  {
    id: 'ant-man-and-the-wasp-quantumania',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/ant-man-and-the-wasp-quantumania.jpg',
    title: 'Ant-Man and the Wasp: Quantumania',
    releaseDate: '2023-02-17',
    releaseYear: 2023,
    releaseOrder: 31,
    chronologicalPosition: 31,
    inUniverseYear: '2026',
    chronologyStatus: 'confirmed',
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMinutes: 124,
    director: 'Peyton Reed',
    synopsis:
      'Pulled deep into the Quantum Realm alongside Cassie Lang, Hope, Hank, and Janet, Scott Lang clashes with exiled warlord Kang the Conqueror over a multiversal power core, leaving Scott uneasy about what looms.',
    characters: ['scott-lang', 'hope-van-dyne'],
    keyArtifactOrEvent: 'Quantum Multiversal Engine & Council of Kangs',
    importantConnections: [
      {
        targetMovieId: 'ant-man-and-the-wasp',
        label: 'Janet’s Hidden Past',
        description: 'Reveals Janet van Dyne’s thirty-year survival history inside the Quantum Realm.'
      }
    ],
    artwork: {
      primaryColor: '#6D28D9',
      secondaryColor: '#0C0714',
      accentColor: '#22D3EE',
      motif: 'quantum-citadel',
      catalogCode: 'ARC-031',
      tagline: 'AXIA · SUBATOMIC CITADEL'
    },
    platform: 'Theatrical'
  },
  {
    id: 'guardians-of-the-galaxy-vol-3',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/guardians-of-the-galaxy-vol-3.jpg',
    title: 'Guardians of the Galaxy Vol. 3',
    releaseDate: '2023-05-05',
    releaseYear: 2023,
    releaseOrder: 32,
    chronologicalPosition: 32,
    inUniverseYear: '2026',
    chronologyStatus: 'confirmed',
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMinutes: 150,
    director: 'James Gunn',
    synopsis:
      'When Adam Warlock critically wounds Rocket on Knowhere, the Guardians raid the High Evolutionary’s Counter-Earth and organic fortress to save their friend’s life, culminating in a heartfelt farewell for the original squad.',
    characters: ['peter-quill', 'rocket-raccoon', 'groot', 'drax', 'nebula', 'mantis', 'gamora'],
    keyArtifactOrEvent: 'Rocket’s Origin & New Guardians Lineup',
    importantConnections: [
      {
        targetMovieId: 'guardians-of-the-galaxy',
        label: 'Trilogy Closure',
        description: 'Completes the found-family arc started on Xandar, passing leadership to Rocket.'
      }
    ],
    artwork: {
      primaryColor: '#1D4ED8',
      secondaryColor: '#0B0B14',
      accentColor: '#FB923C',
      motif: 'rocket-crest',
      catalogCode: 'ARC-032',
      tagline: 'KNOWHERE · SUBJECT 89P13'
    },
    platform: 'Theatrical'
  },
  {
    id: 'the-marvels',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/the-marvels.jpg',
    title: 'The Marvels',
    releaseDate: '2023-11-10',
    releaseYear: 2023,
    releaseOrder: 33,
    chronologicalPosition: 33,
    inUniverseYear: '2026',
    chronologyStatus: 'confirmed',
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMinutes: 105,
    director: 'Nia DaCosta',
    synopsis:
      'Anomalous jump-point rifts entangle the light-based powers of Carol Danvers, Monica Rambeau, and Kamala Khan, forcing them to unite against Dar-Benn, whose tear in space-time strands Monica in an alternate X-Men reality.',
    characters: ['carol-danvers', 'monica-rambeau', 'kamala-khan', 'nick-fury'],
    keyArtifactOrEvent: 'Quantum Bands & Alternate Reality Rift (Beast)',
    importantConnections: [
      {
        targetMovieId: 'captain-marvel',
        label: 'Maria’s Daughter Returns',
        description: 'Resolves the decades-long estrangement between Carol Danvers and Monica Rambeau.'
      },
      {
        targetMovieId: 'deadpool-and-wolverine',
        label: 'X-Men Universe Breach',
        description: 'Monica awakens in a universe featuring Hank McCoy / Beast, bridging toward Doomsday.'
      }
    ],
    artwork: {
      primaryColor: '#7E22CE',
      secondaryColor: '#090A14',
      accentColor: '#38BDF8',
      motif: 'bangle-light',
      catalogCode: 'ARC-033',
      tagline: 'S.A.B.E.R. STATION · QUANTUM ENTANGLEMENT'
    },
    platform: 'Theatrical'
  },
  {
    id: 'deadpool-and-wolverine',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-10005 / Void · MCU Multiverse',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/deadpool-and-wolverine.jpg',
    title: 'Deadpool & Wolverine',
    releaseDate: '2024-07-26',
    releaseYear: 2024,
    releaseOrder: 34,
    chronologicalPosition: 34,
    inUniverseYear: '2024 / Multiversal',
    chronologyStatus: 'multiversal',
    chronologyNote: 'Spans Earth-10005, brief Earth-616 visit (2018), and the timeless Void managed by the TVA.',
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMinutes: 128,
    director: 'Shawn Levy',
    synopsis:
      'When rogue TVA agent Paradox threatens to erase Earth-10005 after its Anchor Being’s death, Wade Wilson recruits a reluctant Wolverine variant from across the Multiverse and battles Cassandra Nova in the Void.',
    characters: ['wade-wilson', 'logan'],
    keyArtifactOrEvent: 'Anchor Beings, The Void & TVA Timeline Preservation',
    importantConnections: [
      {
        targetMovieId: 'avengers-endgame',
        label: 'Sacred Timeline & TVA',
        description: 'Builds on the multiverse branching rules triggered by Endgame’s Time Heist.'
      },
      {
        targetMovieId: 'the-marvels',
        label: 'Mutant Multiverse Bridge',
        description: 'Brings legacy mutant characters directly into MCU Multiverse Saga canon.'
      }
    ],
    artwork: {
      primaryColor: '#B91C1C',
      secondaryColor: '#12100A',
      accentColor: '#FACC15',
      motif: 'void-blades',
      catalogCode: 'ARC-034',
      tagline: 'EARTH-10005 · THE VOID'
    },
    platform: 'Theatrical'
  },
  {
    id: 'captain-america-brave-new-world',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/captain-america-brave-new-world.jpg',
    title: 'Captain America: Brave New World',
    releaseDate: '2025-02-14',
    releaseYear: 2025,
    releaseOrder: 35,
    chronologicalPosition: 35,
    inUniverseYear: '2026–2027',
    chronologyStatus: 'confirmed',
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMinutes: 118,
    director: 'Julius Onah',
    synopsis:
      'Newly minted Captain America Sam Wilson navigates an international crisis over Adamantium harvested from Tiamut’s corpse, uncovering Samuel Sterns’ revenge plot that pushes President Thaddeus Ross into becoming the Red Hulk.',
    characters: ['sam-wilson', 'thaddeus-ross', 'bucky-barnes'],
    keyArtifactOrEvent: 'Adamantium Treaty, Red Hulk & Call to Rebuild Avengers',
    importantConnections: [
      {
        targetMovieId: 'the-incredible-hulk',
        label: 'Sterns & Ross Return',
        description: 'Pays off Samuel Sterns’ gamma exposure and Ross’s long obsession with Hulk.'
      },
      {
        targetMovieId: 'eternals',
        label: 'Celestial Island Resource',
        description: 'Tiamut’s petrified body becomes the flashpoint for global Adamantium rivalry.'
      },
      {
        targetMovieId: 'thunderbolts',
        label: 'Post-Ross Fallout',
        description: 'Bucky Barnes and U.S. leadership deal directly with the aftermath of Ross’s presidency.'
      }
    ],
    artwork: {
      primaryColor: '#1E3A8A',
      secondaryColor: '#0F090A',
      accentColor: '#EF4444',
      motif: 'adamantium-wing',
      catalogCode: 'ARC-035',
      tagline: 'TIAMUT ISLAND · REBUILD THE AVENGERS'
    },
    platform: 'Theatrical'
  },
  {
    id: 'thunderbolts',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/thunderbolts.jpg',
    title: 'Thunderbolts*',
    releaseDate: '2025-05-02',
    releaseYear: 2025,
    releaseOrder: 36,
    chronologicalPosition: 36,
    inUniverseYear: '2027',
    chronologyStatus: 'confirmed',
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMinutes: 127,
    director: 'Jake Schreier',
    synopsis:
      'Trapped in a lethal black-ops vault by CIA Director Valentina Allegra de Fontaine, Yelena Belova, Bucky Barnes, Red Guardian, Ghost, and John Walker forge an unlikely bond to reach Bob Reynolds, unleashing and confronting the Sentry / Void.',
    characters: ['yelena-belova', 'bucky-barnes', 'alexei-shostakov', 'john-walker', 'ava-starr', 'bob-reynolds'],
    keyArtifactOrEvent: 'Sentry Project & Emergence of the New Avengers',
    importantConnections: [
      {
        targetMovieId: 'black-widow',
        label: 'Yelena & Alexei Bond',
        description: 'Carries forward Yelena’s grief for Natasha and reunion with Red Guardian.'
      },
      {
        targetMovieId: 'the-fantastic-four-first-steps',
        label: 'Interdimensional Vessel',
        description: 'Post-credits depicts an extra-dimensional Fantastic Four spacecraft entering Earth-616 space.'
      }
    ],
    artwork: {
      primaryColor: '#1F2937',
      secondaryColor: '#06070A',
      accentColor: '#F59E0B',
      motif: 'asterisk-squad',
      catalogCode: 'ARC-036',
      tagline: 'PROJECT SENTRY · NEW AVENGERS PROTOCOL'
    },
    platform: 'Theatrical'
  },
  {
    id: 'the-fantastic-four-first-steps',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-828 · MCU Multiverse Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/the-fantastic-four-first-steps.jpg',
    title: 'The Fantastic Four: First Steps',
    releaseDate: '2025-07-25',
    releaseYear: 2025,
    releaseOrder: 37,
    chronologicalPosition: 37,
    inUniverseYear: 'Earth-828 · ~1965',
    chronologyStatus: 'multiversal',
    chronologyNote: 'Set in a retro-futuristic 1960s alternate universe (Earth-828); positioned at Phase 6 convergence ahead of Doomsday.',
    phase: 6,
    saga: 'Multiverse Saga',
    runtimeMinutes: 115,
    director: 'Matt Shakman',
    synopsis:
      'In a vibrant, retro-futuristic 1960s alternate Earth where they are beloved explorers, Reed Richards, Sue Storm, Johnny Storm, and Ben Grimm face their ultimate cosmic test when the Silver Surfer heralds the planet-devouring Galactus.',
    characters: ['reed-richards', 'sue-storm', 'johnny-storm', 'ben-grimm'],
    keyArtifactOrEvent: 'Earth-828 Bridge Technology & Galactus Threat',
    importantConnections: [
      {
        targetMovieId: 'thunderbolts',
        label: 'Earth-616 Arrival',
        description: 'Connects the Fantastic Four’s alternate-universe ship to Earth-616.'
      },
      {
        targetMovieId: 'doctor-strange-multiverse-of-madness',
        label: 'Multiverse Reed Variants',
        description: 'Contrasts Earth-828’s First Family with the Earth-838 Reed Richards variant.'
      }
    ],
    artwork: {
      primaryColor: '#0284C7',
      secondaryColor: '#09111E',
      accentColor: '#E2E8F0',
      motif: 'retro-orbit',
      catalogCode: 'ARC-037',
      tagline: 'EARTH-828 · BAXTER BUILDING'
    },
    platform: 'Theatrical'
  },
  {
    id: 'spider-man-brand-new-day',
    mediaType: 'movie',
    continuity: 'mcu-film',
    universeLabel: 'Earth-616 · MCU Film',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/spider-man-brand-new-day.jpg',
    title: 'Spider-Man: Brand New Day',
    releaseDate: '2026-07-31',
    releaseYear: 2026,
    releaseOrder: 38,
    chronologicalPosition: 38,
    inUniverseYear: '2028',
    chronologyStatus: 'confirmed',
    phase: 6,
    saga: 'Multiverse Saga',
    director: 'Destin Daniel Cretton',
    synopsis:
      'Four years after erasing himself from the world’s memory, an isolated adult Peter Parker protects New York entirely on his own, until an escalating street-level conspiracy pulls him alongside Bruce Banner, Yelena Belova, and Frank Castle.',
    characters: ['peter-parker', 'bruce-banner', 'yelena-belova'],
    keyArtifactOrEvent: 'Street-Level Isolation & Telepathic Conspiracy',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Four Years Later',
        description: 'Explores the long-term personal cost of Doctor Strange’s memory-wiping spell.'
      },
      {
        targetMovieId: 'thunderbolts',
        label: 'New Avengers Overlap',
        description: 'Yelena Belova’s post-Thunderbolts* presence links street-level New York to wider Earth-616 heroes.'
      }
    ],
    artwork: {
      primaryColor: '#DC2626',
      secondaryColor: '#0A0D14',
      accentColor: '#F8FAFC',
      motif: 'spider-dawn',
      catalogCode: 'ARC-038',
      tagline: 'EARTH-616 · YEAR 2028'
    },
    platform: 'Theatrical'
  }
];
