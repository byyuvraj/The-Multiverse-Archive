import type { InfinityStoneInfo, SagaDetail } from './types';

export const INFINITY_STONES: InfinityStoneInfo[] = [
  {
    id: 'space',
    name: 'Space Stone',
    color: '#38BDF8',
    aspect: 'Spatial Manipulation & Portals',
    firstVessel: 'The Tesseract',
    summary:
      'Protected in Odin’s vault before falling to Earth, the Tesseract powered HYDRA weapons, Project P.E.G.A.S.U.S., Carol Danvers’ energy, and Loki’s Chitauri invasion before Thanos crushed it aboard the Statesman.',
    keyMovies: ['captain-america-the-first-avenger', 'the-avengers', 'captain-marvel', 'avengers-infinity-war']
  },
  {
    id: 'mind',
    name: 'Mind Stone',
    color: '#FACC15',
    aspect: 'Consciousness & Psionic Control',
    firstVessel: 'Chitauri Scepter / Vision',
    summary:
      'Gifted to Loki in a Scepter, later used by Baron Strucker to awaken Wanda Maximoff’s Chaos Magic and by Tony Stark & Bruce Banner to birth Ultron and Vision.',
    keyMovies: ['the-avengers', 'avengers-age-of-ultron', 'captain-america-civil-war', 'avengers-infinity-war']
  },
  {
    id: 'reality',
    name: 'Reality Stone',
    color: '#EF4444',
    aspect: 'Matter & Reality Alteration',
    firstVessel: 'The Aether',
    summary:
      'Fluid dark-matter weapon unleashed by Malekith during the 2013 Convergence, entrusted to the Collector on Knowhere, and claimed by Thanos.',
    keyMovies: ['thor-the-dark-world', 'guardians-of-the-galaxy', 'avengers-infinity-war']
  },
  {
    id: 'power',
    name: 'Power Stone',
    color: '#A855F7',
    aspect: 'Cosmic Destructive Energy',
    firstVessel: 'The Orb of Morag',
    summary:
      'Recovered by Peter Quill on Morag and used by the Guardians to destroy Ronan on Xandar, where the Nova Corps guarded it until Thanos razed Xandar.',
    keyMovies: ['guardians-of-the-galaxy', 'avengers-infinity-war', 'avengers-endgame']
  },
  {
    id: 'time',
    name: 'Time Stone',
    color: '#10B981',
    aspect: 'Temporal Loops & Foresight',
    firstVessel: 'Eye of Agamotto',
    summary:
      'Guarded by the Sorcerer Supreme at Kamar-Taj. Stephen Strange used it to trap Dormammu in a time loop and view 14,000,605 outcomes on Titan.',
    keyMovies: ['doctor-strange', 'avengers-infinity-war', 'avengers-endgame']
  },
  {
    id: 'soul',
    name: 'Soul Stone',
    color: '#FB923C',
    aspect: 'Essence & Soul Exchange',
    firstVessel: 'Vormir Altar',
    summary:
      'Hidden on desolate Vormir behind a permanent price: a soul for a soul. Both Gamora (2018) and Natasha Romanoff (2023) perished on its cliffs.',
    keyMovies: ['avengers-infinity-war', 'avengers-endgame']
  }
];

export const SAGA_DETAILS: SagaDetail[] = [
  {
    id: 'infinity',
    name: 'Infinity Saga',
    years: '2008 – 2019',
    phases: [1, 2, 3],
    filmCount: 23,
    subtitle: 'Six Stones. One Endgame.',
    overview:
      'Spanning Phases 1 through 3 across 23 theatrical films, the Infinity Saga charts the rise of Earth’s Mightiest Heroes from solitary figures into a cosmic coalition capable of undoing Thanos’ Decimation via the Quantum Time Heist.',
    keyTurningPoints: [
      {
        title: 'The Avengers Assemble',
        movieId: 'the-avengers',
        detail: 'Loki’s Chitauri invasion in 2012 unites the Original Six in Manhattan.'
      },
      {
        title: 'Sokovia Accords & Schism',
        movieId: 'captain-america-civil-war',
        detail: 'Political oversight and Bucky’s past fracture the Avengers into rival camps.'
      },
      {
        title: 'The Decimation (The Blip)',
        movieId: 'avengers-infinity-war',
        detail: 'Thanos collects all six Infinity Stones and erases half of all living beings.'
      },
      {
        title: 'The Time Heist & Iron Man’s Sacrifice',
        movieId: 'avengers-endgame',
        detail: 'Five years later, the Avengers borrow Stones from the past to restore the universe.'
      }
    ],
    featuredMovieIds: [
      'iron-man',
      'captain-america-the-first-avenger',
      'the-avengers',
      'captain-america-the-winter-soldier',
      'guardians-of-the-galaxy',
      'captain-america-civil-war',
      'avengers-infinity-war',
      'avengers-endgame'
    ],
    keyCharacterIds: [
      'tony-stark',
      'steve-rogers',
      'thor',
      'natasha-romanoff',
      'bruce-banner',
      'clint-barton',
      'thanos',
      'peter-quill'
    ]
  },
  {
    id: 'multiverse',
    name: 'Multiverse Saga',
    years: '2021 – Present',
    phases: [4, 5, 6],
    filmCount: 15,
    subtitle: 'Fractured Realities. Converging Worlds.',
    overview:
      'Beginning in the wake of Endgame’s Time Heist and expanding across Phases 4, 5, and 6, the Multiverse Saga explores grief, legacy mantles, competing teams, reality-warping Incursions, and alternate Earths converging toward Avengers: Doomsday.',
    keyTurningPoints: [
      {
        title: 'The Runes of Kof-Kol Breach',
        movieId: 'spider-man-no-way-home',
        detail: 'Doctor Strange’s botched spell tears open the barrier between Spider-Man universes.'
      },
      {
        title: 'Earth-838 & Incursion Lore',
        movieId: 'doctor-strange-multiverse-of-madness',
        detail: 'Strange witnesses the Illuminati and learns how universe collisions trigger Incursions.'
      },
      {
        title: 'Anchor Beings & Mutant Canon',
        movieId: 'deadpool-and-wolverine',
        detail: 'The TVA and Void bind Earth-10005 and legacy mutant heroes directly into MCU continuity.'
      },
      {
        title: 'New Avengers & Earth-828 Arrival',
        movieId: 'thunderbolts',
        detail: 'The Thunderbolts* emerge as New Avengers as a Fantastic Four ship enters Earth-616.'
      }
    ],
    featuredMovieIds: [
      'shang-chi',
      'spider-man-no-way-home',
      'doctor-strange-multiverse-of-madness',
      'guardians-of-the-galaxy-vol-3',
      'the-marvels',
      'deadpool-and-wolverine',
      'captain-america-brave-new-world',
      'thunderbolts',
      'the-fantastic-four-first-steps',
      'spider-man-brand-new-day'
    ],
    keyCharacterIds: [
      'sam-wilson',
      'stephen-strange',
      'wanda-maximoff',
      'peter-parker',
      'yelena-belova',
      'reed-richards',
      'loki',
      'wade-wilson'
    ]
  }
];

export const SAGA_COMPARISON = [
  {
    dimension: 'Core Threat',
    infinity: 'Thanos & the quest for the six Infinity Stones within one primary universe.',
    multiverse: 'Timeline instability, Incursions between realities, and Doctor Doom’s convergence.'
  },
  {
    dimension: 'Team Structure',
    infinity: 'Centralized Avengers roster transitioning from S.H.I.E.L.D. oversight to Stark Compound.',
    multiverse: 'Decentralized factions: Sam Wilson’s Avengers, New Avengers (Thunderbolts*), Fantastic Four, X-Men.'
  },
  {
    dimension: 'Narrative Engine',
    infinity: 'Linear escalation across Earth and cosmic realms toward Infinity War & Endgame.',
    multiverse: 'Parallel Earths (Earth-616, Earth-838, Earth-828, Earth-10005), TVA lore, and legacy crossovers.'
  },
  {
    dimension: 'Emotional Core',
    infinity: 'Founding heroes learning trust, sacrifice, and what it costs to save one world.',
    multiverse: 'Grief after Endgame, inheriting iconic mantles, and protecting entire realities from collapse.'
  }
];
