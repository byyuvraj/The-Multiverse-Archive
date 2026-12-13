import type { ArchiveEntry } from './types';

export const MCU_SERIES: ArchiveEntry[] = [
  {
    id: 'wandavision',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/wandavision.jpg',
    title: 'WandaVision',
    releaseDate: '2021-01-15',
    releaseYear: 2021,
    releaseOrder: 1,
    chronologicalPosition: 23.2,
    inUniverseYear: '2023',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Set three weeks after the Blip reversal in Avengers: Endgame.',
    phase: 4,
    saga: 'Multiverse Saga',
    episodeCount: 9,
    seasonsLabel: '1 Season · 9 Episodes',
    director: 'Matt Shakman',
    synopsis:
      'Grieving Vision after Endgame, Wanda Maximoff unconsciously casts a Chaos Magic Hex over Westview, New Jersey, trapping residents inside sitcom eras while Agatha Harkness schemes to claim the Scarlet Witch power.',
    characters: ['wanda-maximoff', 'vision', 'monica-rambeau', 'agatha-harkness'],
    keyArtifactOrEvent: 'The Westview Hex, White Vision & Scarlet Witch Awakening',
    importantConnections: [
      {
        targetMovieId: 'avengers-endgame',
        label: 'Immediate Grief Fallout',
        description: 'Takes place weeks after Tony Stark’s funeral and the Blip reversal.'
      },
      {
        targetMovieId: 'doctor-strange-multiverse-of-madness',
        label: 'Darkhold Corruption',
        description: 'Wanda’s study of the Darkhold directly drives her actions in Multiverse of Madness.'
      },
      {
        targetMovieId: 'the-marvels',
        label: 'Monica’s Powers',
        description: 'Walking through the Hex barrier imbues Monica Rambeau with light-energy abilities.'
      }
    ],
    artwork: {
      primaryColor: '#881337',
      secondaryColor: '#09090b',
      accentColor: '#F43F5E',
      motif: 'scarlet-prism',
      catalogCode: 'SER-001',
      tagline: 'WESTVIEW ANOMALY · 9 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'falcon-and-winter-soldier',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/falcon-and-winter-soldier.jpg',
    title: 'The Falcon and the Winter Soldier',
    releaseDate: '2021-03-19',
    releaseYear: 2021,
    releaseOrder: 2,
    chronologicalPosition: 23.3,
    inUniverseYear: '2024',
    chronologyStatus: 'confirmed',
    phase: 4,
    saga: 'Multiverse Saga',
    episodeCount: 6,
    seasonsLabel: '1 Season · 6 Episodes',
    director: 'Kari Skogland',
    synopsis:
      'Six months after Endgame, Sam Wilson hesitates to carry Steve Rogers’ shield until the U.S. government anoints John Walker. Teaming with Bucky Barnes against the Flag Smashers, Sam ultimately embraces the Captain America mantle.',
    characters: ['sam-wilson', 'bucky-barnes', 'john-walker'],
    keyArtifactOrEvent: 'Sam Wilson Becomes Captain America & John Walker Discharged',
    importantConnections: [
      {
        targetMovieId: 'captain-america-brave-new-world',
        label: 'New Captain America',
        description: 'Establishes Sam Wilson’s transition into the Captain America role.'
      },
      {
        targetMovieId: 'thunderbolts',
        label: 'Valentina & U.S. Agent',
        description: 'Valentina Allegra de Fontaine recruits disgraced John Walker as U.S. Agent.'
      }
    ],
    artwork: {
      primaryColor: '#1E3A8A',
      secondaryColor: '#09090b',
      accentColor: '#EF4444',
      motif: 'vibranium-shield',
      catalogCode: 'SER-002',
      tagline: 'SYMBOLS & LEGACY · 6 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'loki-series',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'TVA / Multiverse · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/loki-series.jpg',
    title: 'Loki',
    releaseDate: '2021-06-09',
    releaseYear: 2021,
    releaseOrder: 3,
    chronologicalPosition: 23.1,
    inUniverseYear: 'Outside Time (Post-2012 Escape)',
    chronologyStatus: 'multiversal',
    chronologyNote: 'Branches directly from Endgame’s 2012 Time Heist and unfolds outside linear Sacred Timeline time across 2 seasons.',
    phase: 4,
    saga: 'Multiverse Saga',
    episodeCount: 12,
    seasonsLabel: '2 Seasons · 12 Episodes',
    director: 'Kate Herron / Justin Benson & Aaron Moorhead',
    synopsis:
      'Arrested by the Time Variance Authority after escaping with the Tesseract in 2012, a Loki variant uncovers the truth behind He Who Remains and eventually sacrifices his freedom to weave the dying Multiverse into Yggdrasil.',
    characters: ['loki'],
    keyArtifactOrEvent: 'Death of He Who Remains & Loki Becomes God of Stories',
    importantConnections: [
      {
        targetMovieId: 'avengers-endgame',
        label: '2012 Tesseract Escape',
        description: 'Starts the moment 2012 Loki vanishes with the Space Stone during the Time Heist.'
      },
      {
        targetMovieId: 'deadpool-and-wolverine',
        label: 'TVA & The Void',
        description: 'Introduces the TVA, Alioth, and timeline pruning seen in Deadpool & Wolverine.'
      }
    ],
    artwork: {
      primaryColor: '#065F46',
      secondaryColor: '#09090b',
      accentColor: '#10B981',
      motif: 'temporal-mobius',
      catalogCode: 'SER-003',
      tagline: 'TIME VARIANCE AUTHORITY · 2 SEASONS'
    },
    platform: 'Disney+'
  },
  {
    id: 'what-if',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Alternate Realities · Animated Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/what-if.jpg',
    title: 'What If...?',
    releaseDate: '2021-08-11',
    releaseYear: 2021,
    releaseOrder: 4,
    chronologicalPosition: 23.15,
    inUniverseYear: 'Multiversal Branches',
    chronologyStatus: 'multiversal',
    chronologyNote: 'Animated anthology exploring infinite alternate timelines across the Multiverse.',
    phase: 4,
    saga: 'Multiverse Saga',
    episodeCount: 26,
    seasonsLabel: '3 Seasons · 26 Episodes',
    director: 'Bryan Andrews',
    synopsis:
      'Guided by Uatu the Watcher, each episode examines pivotal MCU turning points gone differently, from Peggy Carter taking the Super-Soldier Serum as Captain Carter to Ultron seizing all six Infinity Stones.',
    characters: ['peggy-carter', 'steve-rogers', 'thor', 'stephen-strange'],
    keyArtifactOrEvent: 'Guardians of the Multiverse & The Watcher',
    importantConnections: [
      {
        targetMovieId: 'doctor-strange-multiverse-of-madness',
        label: 'Captain Carter & Variants',
        description: 'Introduces multiversal variant concepts including Captain Carter.'
      }
    ],
    artwork: {
      primaryColor: '#4C1D95',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'scarlet-prism',
      catalogCode: 'SER-004',
      tagline: 'INFINITE BRANCHES · 3 SEASONS'
    },
    platform: 'Disney+'
  },
  {
    id: 'hawkeye',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/hawkeye.jpg',
    title: 'Hawkeye',
    releaseDate: '2021-11-24',
    releaseYear: 2021,
    releaseOrder: 5,
    chronologicalPosition: 28.1,
    inUniverseYear: 'December 2024',
    chronologyStatus: 'confirmed',
    phase: 4,
    saga: 'Multiverse Saga',
    episodeCount: 6,
    seasonsLabel: '1 Season · 6 Episodes',
    director: 'Rhys Thomas / Bert & Bertie',
    synopsis:
      'Trying to get home to his family for Christmas in New York, Clint Barton teams up with young archer Kate Bishop to clean up his Ronin past while facing Echo, Kingpin, and a grief-stricken Yelena Belova.',
    characters: ['clint-barton', 'yelena-belova', 'kate-bishop', 'maya-lopez'],
    keyArtifactOrEvent: 'Kate Bishop Debut & Yelena Confronts Clint',
    importantConnections: [
      {
        targetMovieId: 'black-widow',
        label: 'Yelena’s Contract',
        description: 'Follows Black Widow’s post-credits scene sending Yelena after Clint Barton.'
      }
    ],
    artwork: {
      primaryColor: '#6B21A8',
      secondaryColor: '#09090b',
      accentColor: '#A855F7',
      motif: 'hourglass',
      catalogCode: 'SER-005',
      tagline: 'NEW YORK HOLIDAY · 6 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'moon-knight',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/moon-knight.jpg',
    title: 'Moon Knight',
    releaseDate: '2022-03-30',
    releaseYear: 2022,
    releaseOrder: 6,
    chronologicalPosition: 28.5,
    inUniverseYear: '2025',
    chronologyStatus: 'confirmed',
    phase: 4,
    saga: 'Multiverse Saga',
    episodeCount: 6,
    seasonsLabel: '1 Season · 6 Episodes',
    director: 'Mohamed Diab',
    synopsis:
      'Mild-mannered museum gift-shop worker Steven Grant discovers he shares a body with mercenary Marc Spector, avatar of Egyptian moon god Khonshu, and must stop Arthur Harrow from awakening Ammit.',
    characters: ['marc-spector'],
    keyArtifactOrEvent: 'Khonshu Avatar Pact & Egyptian Ennead',
    importantConnections: [],
    artwork: {
      primaryColor: '#334155',
      secondaryColor: '#09090b',
      accentColor: '#E2E8F0',
      motif: 'sanctum-mandala',
      catalogCode: 'SER-006',
      tagline: 'FIST OF KHONSHU · 6 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'ms-marvel',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/ms-marvel.jpg',
    title: 'Ms. Marvel',
    releaseDate: '2022-06-08',
    releaseYear: 2022,
    releaseOrder: 7,
    chronologicalPosition: 29.2,
    inUniverseYear: '2025',
    chronologyStatus: 'confirmed',
    phase: 4,
    saga: 'Multiverse Saga',
    episodeCount: 6,
    seasonsLabel: '1 Season · 6 Episodes',
    director: 'Adil & Bilall',
    synopsis:
      'Jersey City teenager and Captain Marvel superfan Kamala Khan unlocks hard-light cosmic abilities through an ancestral Quantum Band bangle, learning of her family’s Partition history and Noor Dimension roots.',
    characters: ['kamala-khan', 'carol-danvers'],
    keyArtifactOrEvent: 'Quantum Band Discovery & Place-Swap With Carol',
    importantConnections: [
      {
        targetMovieId: 'the-marvels',
        label: 'Entangled Light Swap',
        description: 'Finale post-credits swaps Kamala directly with Carol Danvers.'
      }
    ],
    artwork: {
      primaryColor: '#1E40AF',
      secondaryColor: '#09090b',
      accentColor: '#FACC15',
      motif: 'bangle-light',
      catalogCode: 'SER-007',
      tagline: 'QUANTUM BAND · 6 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'she-hulk',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/she-hulk.jpg',
    title: 'She-Hulk: Attorney at Law',
    releaseDate: '2022-08-18',
    releaseYear: 2022,
    releaseOrder: 8,
    chronologicalPosition: 29.1,
    inUniverseYear: '2025',
    chronologyStatus: 'confirmed',
    phase: 4,
    saga: 'Multiverse Saga',
    episodeCount: 9,
    seasonsLabel: '1 Season · 9 Episodes',
    director: 'Kat Coiro / Anu Valia',
    synopsis:
      'Deputy District Attorney Jennifer Walters inherits gamma powers after a car accident with cousin Bruce Banner, heading GLK&H’s superhuman law division while colliding with Emil Blonsky, Wong, and Daredevil.',
    characters: ['jennifer-walters', 'bruce-banner', 'wong', 'matt-murdock'],
    keyArtifactOrEvent: 'Superhuman Law Precedents & Skaar’s Earth Arrival',
    importantConnections: [
      {
        targetMovieId: 'the-incredible-hulk',
        label: 'Emil Blonsky Parole',
        description: 'Revisits Abomination’s rehabilitation after his 2010 Harlem clash.'
      }
    ],
    artwork: {
      primaryColor: '#15803D',
      secondaryColor: '#09090b',
      accentColor: '#A855F7',
      motif: 'gamma-core',
      catalogCode: 'SER-008',
      tagline: 'SUPERHUMAN LAW · 9 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'werewolf-by-night',
    mediaType: 'special',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Special Presentation',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/werewolf-by-night.jpg',
    title: 'Werewolf by Night',
    releaseDate: '2022-10-07',
    releaseYear: 2022,
    releaseOrder: 9,
    chronologicalPosition: 30.1,
    inUniverseYear: '2025',
    chronologyStatus: 'approximate',
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMinutes: 52,
    director: 'Michael Giacchino',
    synopsis:
      'Gathered at Bloodstone Manor to compete for the powerful Bloodstone relic, monster hunters walk into a deadly labyrinth where Jack Russell secretly aids Man-Thing alongside Elsa Bloodstone.',
    characters: ['jack-russell'],
    keyArtifactOrEvent: 'The Bloodstone & Man-Thing Introduction',
    importantConnections: [],
    artwork: {
      primaryColor: '#27272A',
      secondaryColor: '#09090b',
      accentColor: '#EF4444',
      motif: 'panther-claw',
      catalogCode: 'SPC-001',
      tagline: 'BLOODSTONE MANOR · SPECIAL'
    },
    platform: 'Disney+'
  },
  {
    id: 'gotg-holiday-special',
    mediaType: 'special',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Special Presentation',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/gotg-holiday-special.jpg',
    title: 'The Guardians of the Galaxy Holiday Special',
    releaseDate: '2022-11-25',
    releaseYear: 2022,
    releaseOrder: 10,
    chronologicalPosition: 30.2,
    inUniverseYear: 'December 2025',
    chronologyStatus: 'confirmed',
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMinutes: 42,
    director: 'James Gunn',
    synopsis:
      'To cheer up Peter Quill during the holidays on Knowhere, Drax and Mantis travel to Earth to kidnap actor Kevin Bacon while Mantis reveals her long-held sibling secret to Quill.',
    characters: ['peter-quill', 'mantis', 'drax', 'rocket-raccoon', 'groot', 'nebula'],
    keyArtifactOrEvent: 'Knowhere Purchased & Mantis Revealed as Quill’s Sister',
    importantConnections: [
      {
        targetMovieId: 'guardians-of-the-galaxy-vol-3',
        label: 'Knowhere Headquarters',
        description: 'Sets up the Guardians’ rebuilt Knowhere base seen in Vol. 3.'
      }
    ],
    artwork: {
      primaryColor: '#15803D',
      secondaryColor: '#09090b',
      accentColor: '#EF4444',
      motif: 'cassette-star',
      catalogCode: 'SPC-002',
      tagline: 'KNOWHERE HOLIDAY · SPECIAL'
    },
    platform: 'Disney+'
  },
  {
    id: 'secret-invasion',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/secret-invasion.jpg',
    title: 'Secret Invasion',
    releaseDate: '2023-06-21',
    releaseYear: 2023,
    releaseOrder: 11,
    chronologicalPosition: 32.1,
    inUniverseYear: '2026',
    chronologyStatus: 'confirmed',
    phase: 5,
    saga: 'Multiverse Saga',
    episodeCount: 6,
    seasonsLabel: '1 Season · 6 Episodes',
    director: 'Ali Selim',
    synopsis:
      'Nick Fury returns from orbital station S.A.B.E.R. to confront Gravik, a radical Skrull rebel infiltrating global governments and plotting to seize Avengers DNA known as the Harvest.',
    characters: ['nick-fury', 'james-rhodes'],
    keyArtifactOrEvent: 'The Harvest DNA & Global Skrull Exposure',
    importantConnections: [
      {
        targetMovieId: 'the-marvels',
        label: 'Fury Returns to S.A.B.E.R.',
        description: 'Precedes Nick Fury’s orbital peace summit aboard S.A.B.E.R. in The Marvels.'
      }
    ],
    artwork: {
      primaryColor: '#166534',
      secondaryColor: '#09090b',
      accentColor: '#4ADE80',
      motif: 'helicarrier',
      catalogCode: 'SER-009',
      tagline: 'TRUST NO ONE · 6 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'echo',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/echo.jpg',
    title: 'Echo',
    releaseDate: '2024-01-10',
    releaseYear: 2024,
    releaseOrder: 12,
    chronologicalPosition: 33.1,
    inUniverseYear: '2026',
    chronologyStatus: 'confirmed',
    phase: 5,
    saga: 'Multiverse Saga',
    episodeCount: 5,
    seasonsLabel: '1 Season · 5 Episodes',
    director: 'Sydney Freeland',
    synopsis:
      'Pursued by Wilson Fisk’s criminal empire after the events of Hawkeye, Maya Lopez returns to her Choctaw roots in Oklahoma, awakening ancestral abilities to sever Kingpin’s hold.',
    characters: ['maya-lopez', 'matt-murdock'],
    keyArtifactOrEvent: 'Fisk’s New York Mayoral Hint & Choctaw Ancestral Power',
    importantConnections: [],
    artwork: {
      primaryColor: '#7F1D1D',
      secondaryColor: '#09090b',
      accentColor: '#F59E0B',
      motif: 'ten-rings',
      catalogCode: 'SER-010',
      tagline: 'CHOCTAW LEGACY · 5 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'agatha-all-along',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/agatha-all-along.jpg',
    title: 'Agatha All Along',
    releaseDate: '2024-09-18',
    releaseYear: 2024,
    releaseOrder: 13,
    chronologicalPosition: 34.1,
    inUniverseYear: '2026',
    chronologyStatus: 'confirmed',
    phase: 5,
    saga: 'Multiverse Saga',
    episodeCount: 9,
    seasonsLabel: '1 Season · 9 Episodes',
    director: 'Jac Schaeffer',
    synopsis:
      'Freed from Wanda Maximoff’s Westview spell by a mysterious teenager later revealed as Billy Maximoff (Wiccan), powerless witch Agatha Harkness assembles a ragtag coven to walk the Witches’ Road.',
    characters: ['agatha-harkness'],
    keyArtifactOrEvent: 'Billy Maximoff Reincarnation & Witches’ Road',
    importantConnections: [],
    artwork: {
      primaryColor: '#581C87',
      secondaryColor: '#09090b',
      accentColor: '#C084FC',
      motif: 'scarlet-prism',
      catalogCode: 'SER-011',
      tagline: 'THE WITCHES’ ROAD · 9 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'friendly-neighborhood-spider-man',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Alternate Universe · Animated Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/friendly-neighborhood-spider-man.jpg',
    title: 'Your Friendly Neighborhood Spider-Man',
    releaseDate: '2025-01-29',
    releaseYear: 2025,
    releaseOrder: 14,
    chronologicalPosition: 23.18,
    inUniverseYear: 'Alternate 2016 Branch',
    chronologyStatus: 'multiversal',
    chronologyNote: 'Set in a branching timeline where Norman Osborn mentors young Peter Parker instead of Tony Stark.',
    phase: 5,
    saga: 'Multiverse Saga',
    episodeCount: 10,
    seasonsLabel: '1 Season · 10 Episodes',
    director: 'Jeff Trammell',
    synopsis:
      'In a branched reality adjacent to Civil War, freshman Peter Parker gains his spider-abilities during a Doctor Strange portal battle and receives mentorship from Oscorp CEO Norman Osborn.',
    characters: ['peter-parker', 'stephen-strange', 'matt-murdock'],
    keyArtifactOrEvent: 'Norman Osborn Mentorship Branch',
    importantConnections: [
      {
        targetMovieId: 'captain-america-civil-war',
        label: 'Divergent Recruitment',
        description: 'Contrasts Norman Osborn’s mentorship with Tony Stark’s Queens recruitment.'
      }
    ],
    artwork: {
      primaryColor: '#DC2626',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'web-crest',
      catalogCode: 'SER-012',
      tagline: 'BRANCHING TIMELINE · 10 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'daredevil-born-again',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/daredevil-born-again.jpg',
    title: 'Daredevil: Born Again',
    releaseDate: '2025-03-04',
    releaseYear: 2025,
    releaseOrder: 15,
    chronologicalPosition: 35.1,
    inUniverseYear: '2027',
    chronologyStatus: 'confirmed',
    phase: 5,
    saga: 'Multiverse Saga',
    episodeCount: 17,
    seasonsLabel: '2 Seasons · 2025–2026',
    director: 'Justin Benson & Aaron Moorhead',
    synopsis:
      'After a devastating tragedy pulls Matt Murdock away from his Daredevil vigilante mask, Wilson Fisk rises to Mayor of New York on an anti-vigilante platform, forcing Matt and Frank Castle back into the streets.',
    characters: ['matt-murdock'],
    keyArtifactOrEvent: 'Mayor Fisk’s Anti-Vigilante Task Force',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Matt Murdock on Earth-616',
        description: 'Follows Matt Murdock’s MCU film integration from No Way Home.'
      },
      {
        targetMovieId: 'spider-man-brand-new-day',
        label: 'New York Street-Level Context',
        description: 'Frames New York’s vigilante climate and Frank Castle’s return ahead of Brand New Day.'
      }
    ],
    artwork: {
      primaryColor: '#991B1B',
      secondaryColor: '#09090b',
      accentColor: '#F87171',
      motif: 'fractured-shield',
      catalogCode: 'SER-013',
      tagline: 'HELL’S KITCHEN · 2 SEASONS'
    },
    platform: 'Disney+'
  },
  {
    id: 'ironheart',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/ironheart.jpg',
    title: 'Ironheart',
    releaseDate: '2025-06-24',
    releaseYear: 2025,
    releaseOrder: 16,
    chronologicalPosition: 36.1,
    inUniverseYear: '2027',
    chronologyStatus: 'confirmed',
    phase: 5,
    saga: 'Multiverse Saga',
    episodeCount: 6,
    seasonsLabel: '1 Season · 6 Episodes',
    director: 'Sam Bailey / Angela Barnes',
    synopsis:
      'Returning to Chicago after helping Wakanda in Wakanda Forever, MIT prodigy Riri Williams builds her most ambitious armored suit yet, colliding with Parker Robbins (The Hood) where technology meets dark magic.',
    characters: ['riri-williams'],
    keyArtifactOrEvent: 'Technology vs. Magic & Mephisto Bargain',
    importantConnections: [
      {
        targetMovieId: 'black-panther-wakanda-forever',
        label: 'Post-Wakanda Return',
        description: 'Picks up Riri Williams’ story after her Wakandan armor debut.'
      }
    ],
    artwork: {
      primaryColor: '#B91C1C',
      secondaryColor: '#09090b',
      accentColor: '#F59E0B',
      motif: 'arc-reactor',
      catalogCode: 'SER-014',
      tagline: 'TECH MEETS MAGIC · 6 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'eyes-of-wakanda',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Animated Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/eyes-of-wakanda.jpg',
    title: 'Eyes of Wakanda',
    releaseDate: '2025-08-01',
    releaseYear: 2025,
    releaseOrder: 17,
    chronologicalPosition: 0.5,
    inUniverseYear: 'Ancient History (~1260 BCE–19th Century)',
    chronologyStatus: 'confirmed',
    chronologyNote: 'Animated anthology spanning ancient Wakandan history; placed first on the Disney+ chronological timeline.',
    phase: 6,
    saga: 'Multiverse Saga',
    episodeCount: 4,
    seasonsLabel: '1 Season · 4 Episodes',
    director: 'Todd Harris',
    synopsis:
      'Chronicles generations of Hatut Zeraze (War Dogs) dispatched across ancient civilizations by Wakanda to recover stolen Vibranium artifacts before the outside world learns the secret of the Golden City.',
    characters: ['okoye'],
    keyArtifactOrEvent: 'Ancient Hatut Zeraze Artifact Recoveries',
    importantConnections: [
      {
        targetMovieId: 'black-panther',
        label: 'Wakandan Secrecy Roots',
        description: 'Shows the centuries-long mission that kept Wakanda’s Vibranium hidden.'
      }
    ],
    artwork: {
      primaryColor: '#6B21A8',
      secondaryColor: '#09090b',
      accentColor: '#FACC15',
      motif: 'wakanda-sun',
      catalogCode: 'SER-015',
      tagline: 'HATUT ZERAZE · 4 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'wonder-man',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/wonder-man.jpg',
    title: 'Wonder Man',
    releaseDate: '2026-01-27',
    releaseYear: 2026,
    releaseOrder: 18,
    chronologicalPosition: 37.5,
    inUniverseYear: '2028',
    chronologyStatus: 'confirmed',
    phase: 6,
    saga: 'Multiverse Saga',
    episodeCount: 8,
    seasonsLabel: '1 Season · 8 Episodes',
    director: 'Destin Daniel Cretton',
    synopsis:
      'Struggling Hollywood actor Simon Williams hides secret ionic abilities while auditioning for a remake of the classic Wonder Man film alongside former fake Mandarin Trevor Slattery.',
    characters: ['simon-williams'],
    keyArtifactOrEvent: 'Ionic Powers & Hollywood Superhuman Scrutiny',
    importantConnections: [
      {
        targetMovieId: 'iron-man-3',
        label: 'Trevor Slattery Arc',
        description: 'Continues Trevor Slattery’s Hollywood journey after Shang-Chi.'
      }
    ],
    artwork: {
      primaryColor: '#B91C1C',
      secondaryColor: '#09090b',
      accentColor: '#F59E0B',
      motif: 'extremis',
      catalogCode: 'SER-016',
      tagline: 'HOLLYWOOD SPOTLIGHT · 8 EPISODES'
    },
    platform: 'Disney+'
  },
  {
    id: 'visionquest',
    mediaType: 'series',
    continuity: 'mcu-series',
    universeLabel: 'Earth-616 · Disney+ Series',
    isCanonicalMcu: true,
    posterUrl: '/media/posters/visionquest.jpg',
    title: 'VisionQuest',
    releaseDate: '2026-10-13',
    releaseYear: 2026,
    releaseOrder: 19,
    chronologicalPosition: 38.5,
    inUniverseYear: '2028',
    chronologyStatus: 'confirmed',
    phase: 6,
    saga: 'Multiverse Saga',
    episodeCount: 8,
    seasonsLabel: '1 Season · 8 Episodes',
    director: 'Terry Matalas',
    synopsis:
      'Having regained original Vision’s memories in Westview before flying away, White Vision journeys to reconstruct his identity and purpose, confronting legacies of Ultron, J.A.R.V.I.S., and Tommy Maximoff.',
    characters: ['vision', 'wanda-maximoff'],
    keyArtifactOrEvent: 'White Vision Identity Reconstruction',
    importantConnections: [
      {
        targetMovieId: 'avengers-age-of-ultron',
        label: 'AI Lineage',
        description: 'Revisits Vision’s origins in J.A.R.V.I.S. and Ultron’s programming.'
      }
    ],
    artwork: {
      primaryColor: '#334155',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'ultron-nexus',
      catalogCode: 'SER-017',
      tagline: 'WHITE VISION · 8 EPISODES'
    },
    platform: 'Disney+'
  }
];

export const SONY_MARVEL_MOVIES: ArchiveEntry[] = [
  {
    id: 'spider-man-2002',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-96283 · Sam Raimi Trilogy',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/spider-man-2002.jpg',
    title: 'Spider-Man',
    releaseDate: '2002-05-03',
    releaseYear: 2002,
    releaseOrder: 1,
    chronologicalPosition: 1,
    inUniverseYear: '2002 (Earth-96283)',
    chronologyStatus: 'multiversal',
    chronologyNote: 'Separate Sony continuity (Earth-96283); crosses into Earth-616 via Spider-Man: No Way Home.',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 121,
    director: 'Sam Raimi',
    synopsis:
      'Bitten by a genetically engineered spider, high schooler Peter Parker learns after Uncle Ben’s death that with great power comes great responsibility, facing Norman Osborn as the Green Goblin.',
    characters: ['peter-parker'],
    keyArtifactOrEvent: 'Green Goblin & Birth of Earth-96283 Spider-Man',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Multiverse Crossover',
        description: 'Tobey Maguire’s Spider-Man and Willem Dafoe’s Green Goblin cross into Earth-616.'
      }
    ],
    artwork: {
      primaryColor: '#B91C1C',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'web-crest',
      catalogCode: 'SNY-001',
      tagline: 'EARTH-96283 · RAIMI TRILOGY'
    },
    platform: 'Theatrical'
  },
  {
    id: 'spider-man-2',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-96283 · Sam Raimi Trilogy',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/spider-man-2.jpg',
    title: 'Spider-Man 2',
    releaseDate: '2004-06-30',
    releaseYear: 2004,
    releaseOrder: 2,
    chronologicalPosition: 2,
    inUniverseYear: '2004 (Earth-96283)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 127,
    director: 'Sam Raimi',
    synopsis:
      'Overwhelmed by his double life as Spider-Man, Peter Parker loses his powers just as brilliant scientist Otto Octavius is fused with mechanical tentacles to become Doctor Octopus.',
    characters: ['peter-parker'],
    keyArtifactOrEvent: 'Fusion Reactor & Doctor Octopus',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Doc Ock Pulled Across',
        description: 'Alfred Molina’s Otto Octavius is pulled into the MCU moments before his river sacrifice.'
      }
    ],
    artwork: {
      primaryColor: '#991B1B',
      secondaryColor: '#09090b',
      accentColor: '#F59E0B',
      motif: 'web-crest',
      catalogCode: 'SNY-002',
      tagline: 'EARTH-96283 · DOC OCK'
    },
    platform: 'Theatrical'
  },
  {
    id: 'spider-man-3',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-96283 · Sam Raimi Trilogy',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/spider-man-3.jpg',
    title: 'Spider-Man 3',
    releaseDate: '2007-05-04',
    releaseYear: 2007,
    releaseOrder: 3,
    chronologicalPosition: 3,
    inUniverseYear: '2005 (Earth-96283)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 139,
    director: 'Sam Raimi',
    synopsis:
      'Bonded to an alien black symbiote that amplifies his aggression, Peter Parker confronts Flint Marko (Sandman), Harry Osborn, and Eddie Brock’s Venom.',
    characters: ['peter-parker', 'eddie-brock'],
    keyArtifactOrEvent: 'Black Symbiote, Sandman & New Goblin',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Sandman Joins Breach',
        description: 'Thomas Haden Church’s Sandman enters the MCU via Strange’s spell.'
      }
    ],
    artwork: {
      primaryColor: '#18181B',
      secondaryColor: '#09090b',
      accentColor: '#DC2626',
      motif: 'web-crest',
      catalogCode: 'SNY-003',
      tagline: 'EARTH-96283 · SYMBIOTE'
    },
    platform: 'Theatrical'
  },
  {
    id: 'amazing-spider-man',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-120703 · Marc Webb Duology',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/amazing-spider-man.jpg',
    title: 'The Amazing Spider-Man',
    releaseDate: '2012-07-03',
    releaseYear: 2012,
    releaseOrder: 4,
    chronologicalPosition: 4,
    inUniverseYear: '2012 (Earth-120703)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 136,
    director: 'Marc Webb',
    synopsis:
      'Investigating his father’s Oscorp research alongside Gwen Stacy, Andrew Garfield’s Peter Parker gains spider powers and stops Dr. Curt Connors as the Lizard.',
    characters: ['peter-parker', 'gwen-stacy'],
    keyArtifactOrEvent: 'Oscorp Cross-Species Genetics & The Lizard',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Amazing Spider-Man Returns',
        description: 'Andrew Garfield’s Peter Parker and Curt Connors appear on Earth-616.'
      }
    ],
    artwork: {
      primaryColor: '#1E3A8A',
      secondaryColor: '#09090b',
      accentColor: '#EF4444',
      motif: 'web-crest',
      catalogCode: 'SNY-004',
      tagline: 'EARTH-120703 · OSCORP'
    },
    platform: 'Theatrical'
  },
  {
    id: 'amazing-spider-man-2',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-120703 · Marc Webb Duology',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/amazing-spider-man-2.jpg',
    title: 'The Amazing Spider-Man 2',
    releaseDate: '2014-05-02',
    releaseYear: 2014,
    releaseOrder: 5,
    chronologicalPosition: 5,
    inUniverseYear: '2014 (Earth-120703)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 142,
    director: 'Marc Webb',
    synopsis:
      'Peter Parker faces Oscorp electrical engineer Max Dillon (Electro) and Harry Osborn’s Green Goblin, ending in the tragic loss of Gwen Stacy that haunts him years later.',
    characters: ['peter-parker', 'gwen-stacy'],
    keyArtifactOrEvent: 'Electro Grid Duel & Loss of Gwen Stacy',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Redemption Save',
        description: 'Andrew’s Peter saves MJ from falling, finding closure for Gwen Stacy.'
      }
    ],
    artwork: {
      primaryColor: '#1D4ED8',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'web-crest',
      catalogCode: 'SNY-005',
      tagline: 'EARTH-120703 · ELECTRO'
    },
    platform: 'Theatrical'
  },
  {
    id: 'venom',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-688 · Sony Spider-Man Universe',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/venom.jpg',
    title: 'Venom',
    releaseDate: '2018-10-05',
    releaseYear: 2018,
    releaseOrder: 6,
    chronologicalPosition: 7,
    inUniverseYear: '2018 (Earth-688)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 112,
    director: 'Ruben Fleischer',
    synopsis:
      'Investigative journalist Eddie Brock bonds with an alien Klyntar symbiote recovered by the Life Foundation, becoming Venom to stop Carlton Drake and Riot.',
    characters: ['eddie-brock'],
    keyArtifactOrEvent: 'Eddie Brock & Venom Symbiote Bond',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Symbiote Drop Crossover',
        description: 'Eddie and Venom briefly warp into Earth-616 after Let There Be Carnage.'
      }
    ],
    artwork: {
      primaryColor: '#18181B',
      secondaryColor: '#000000',
      accentColor: '#E4E4E7',
      motif: 'void-blades',
      catalogCode: 'SSU-001',
      tagline: 'EARTH-688 · LETHAL PROTECTOR'
    },
    platform: 'Theatrical'
  },
  {
    id: 'into-the-spider-verse',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-1610 · Animated Spider-Verse',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/into-the-spider-verse.jpg',
    title: 'Spider-Man: Into the Spider-Verse',
    releaseDate: '2018-12-14',
    releaseYear: 2018,
    releaseOrder: 7,
    chronologicalPosition: 8,
    inUniverseYear: '2018 (Earth-1610)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 117,
    director: 'Bob Persichetti, Peter Ramsey & Rodney Rothman',
    synopsis:
      'Brooklyn teenager Miles Morales gains spider powers just as Kingpin’s Super-Collider pulls Peter B. Parker, Gwen Stacy, Spider-Ham, Peni Parker, and Spider-Man Noir across dimensions.',
    characters: ['miles-morales', 'gwen-stacy', 'peter-parker'],
    keyArtifactOrEvent: 'Alchemax Super-Collider & Leap of Faith',
    importantConnections: [],
    artwork: {
      primaryColor: '#DC2626',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'multiverse-web',
      catalogCode: 'SPV-001',
      tagline: 'EARTH-1610 · SPIDER-VERSE'
    },
    platform: 'Theatrical'
  },
  {
    id: 'venom-let-there-be-carnage',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-688 · Sony Spider-Man Universe',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/venom-let-there-be-carnage.jpg',
    title: 'Venom: Let There Be Carnage',
    releaseDate: '2021-10-01',
    releaseYear: 2021,
    releaseOrder: 8,
    chronologicalPosition: 9,
    inUniverseYear: '2021 (Earth-688)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 97,
    director: 'Andy Serkis',
    synopsis:
      'Serial killer Cletus Kasady spawns a crimson symbiote offspring called Carnage, forcing Eddie Brock and Venom to reconcile before a multiversal hive-mind shift briefly pulls them to Earth-616.',
    characters: ['eddie-brock'],
    keyArtifactOrEvent: 'Carnage Clash & Earth-616 Post-Credits Jump',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Multiverse Hive-Mind',
        description: 'Eddie and Venom are pulled into a Mexican resort in Earth-616.'
      }
    ],
    artwork: {
      primaryColor: '#991B1B',
      secondaryColor: '#000000',
      accentColor: '#EF4444',
      motif: 'void-blades',
      catalogCode: 'SSU-002',
      tagline: 'EARTH-688 · CARNAGE'
    },
    platform: 'Theatrical'
  },
  {
    id: 'morbius',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-688 · Sony Spider-Man Universe',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/morbius.jpg',
    title: 'Morbius',
    releaseDate: '2022-04-01',
    releaseYear: 2022,
    releaseOrder: 9,
    chronologicalPosition: 10,
    inUniverseYear: '2022 (Earth-688)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 104,
    director: 'Daniel Espinosa',
    synopsis:
      'Biochemist Dr. Michael Morbius attempts to cure his rare blood disease with vampire bat DNA, gaining echolocation and superhuman speed while struggling with an uncontrollable bloodlust.',
    characters: ['michael-morbius'],
    keyArtifactOrEvent: 'Living Vampire Serum & Vulture Rift Cameo',
    importantConnections: [
      {
        targetMovieId: 'spider-man-homecoming',
        label: 'Adrian Toomes Crossover',
        description: 'End credits show Earth-616’s Adrian Toomes transported to Earth-688.'
      }
    ],
    artwork: {
      primaryColor: '#1E293B',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'void-blades',
      catalogCode: 'SSU-003',
      tagline: 'EARTH-688 · LIVING VAMPIRE'
    },
    platform: 'Theatrical'
  },
  {
    id: 'across-the-spider-verse',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-1610 / Spider-Society · Spider-Verse',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/across-the-spider-verse.jpg',
    title: 'Spider-Man: Across the Spider-Verse',
    releaseDate: '2023-06-02',
    releaseYear: 2023,
    releaseOrder: 10,
    chronologicalPosition: 11,
    inUniverseYear: '2019 (Earth-1610 / Earth-928)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 140,
    director: 'Joaquim Dos Santos, Kemp Powers & Justin K. Thompson',
    synopsis:
      'Reuniting with Gwen Stacy, Miles Morales enters Miguel O’Hara’s Spider-Society on Earth-928, where he refuses to accept "canon events" and flees across dimensions to save his father from The Spot.',
    characters: ['miles-morales', 'gwen-stacy', 'peter-parker'],
    keyArtifactOrEvent: 'Spider-Society, Canon Events & Earth-42 Cliffhanger',
    importantConnections: [
      {
        targetMovieId: 'spider-man-no-way-home',
        label: 'Earth-199999 Reference',
        description: 'Miguel O’Hara explicitly references Doctor Strange and Earth-199999’s Peter Parker.'
      }
    ],
    artwork: {
      primaryColor: '#BE123C',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'multiverse-web',
      catalogCode: 'SPV-002',
      tagline: 'SPIDER-SOCIETY · CANON EVENTS'
    },
    platform: 'Theatrical'
  },
  {
    id: 'madame-web',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Sony Marvel Continuity (2003)',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/madame-web.jpg',
    title: 'Madame Web',
    releaseDate: '2024-02-14',
    releaseYear: 2024,
    releaseOrder: 11,
    chronologicalPosition: 6,
    inUniverseYear: '2003 (Sony Continuity)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 116,
    director: 'S. J. Clarkson',
    synopsis:
      'Manhattan paramedic Cassandra Webb develops clairvoyant visions of the future and protects three young women destined to become Spider-Women from Ezekiel Sims in 2003.',
    characters: ['cassandra-webb'],
    keyArtifactOrEvent: 'Web of Life and Destiny & Clairvoyance',
    importantConnections: [],
    artwork: {
      primaryColor: '#7F1D1D',
      secondaryColor: '#09090b',
      accentColor: '#F43F5E',
      motif: 'web-crest',
      catalogCode: 'SSU-004',
      tagline: 'WEB OF LIFE · 2003'
    },
    platform: 'Theatrical'
  },
  {
    id: 'venom-the-last-dance',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-688 · Sony Spider-Man Universe',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/venom-the-last-dance.jpg',
    title: 'Venom: The Last Dance',
    releaseDate: '2024-10-25',
    releaseYear: 2024,
    releaseOrder: 12,
    chronologicalPosition: 12,
    inUniverseYear: '2024 (Earth-688)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 109,
    director: 'Kelly Marcel',
    synopsis:
      'On the run from both military Area 51 forces and Xenophages sent by symbiote creator Knull, Eddie Brock and Venom make one final stand to keep the Codex out of Knull’s grasp.',
    characters: ['eddie-brock'],
    keyArtifactOrEvent: 'Knull’s Codex & Venom’s Sacrifice',
    importantConnections: [],
    artwork: {
      primaryColor: '#18181B',
      secondaryColor: '#000000',
      accentColor: '#A1A1AA',
      motif: 'void-blades',
      catalogCode: 'SSU-005',
      tagline: 'EARTH-688 · KNULL & CODEX'
    },
    platform: 'Theatrical'
  },
  {
    id: 'kraven-the-hunter',
    mediaType: 'movie',
    continuity: 'sony-marvel',
    universeLabel: 'Earth-688 · Sony Spider-Man Universe',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/kraven-the-hunter.jpg',
    title: 'Kraven the Hunter',
    releaseDate: '2024-12-13',
    releaseYear: 2024,
    releaseOrder: 13,
    chronologicalPosition: 13,
    inUniverseYear: 'Present (Earth-688)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 127,
    director: 'J. C. Chandor',
    synopsis:
      'Estranged from his ruthless crime-lord father Nikolai, Sergei Kravinoff gains primal apex-predator abilities after a lion encounter and hunts down underworld bosses alongside clashes with the Rhino.',
    characters: ['sergei-kravinoff'],
    keyArtifactOrEvent: 'Origin of Sergei Kravinoff & The Rhino',
    importantConnections: [],
    artwork: {
      primaryColor: '#7C2D12',
      secondaryColor: '#09090b',
      accentColor: '#F59E0B',
      motif: 'panther-claw',
      catalogCode: 'SSU-006',
      tagline: 'EARTH-688 · APEX HUNTER'
    },
    platform: 'Theatrical'
  }
];

export const FOX_XMEN_MOVIES: ArchiveEntry[] = [
  {
    id: 'x-men-2000',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Fox X-Men Original Timeline',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/x-men-2000.jpg',
    title: 'X-Men',
    releaseDate: '2000-07-14',
    releaseYear: 2000,
    releaseOrder: 1,
    chronologicalPosition: 6,
    inUniverseYear: '2000 (Original Timeline)',
    chronologyStatus: 'multiversal',
    chronologyNote: 'Original Fox X-Men timeline prior to Days of Future Past reset.',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 104,
    director: 'Bryan Singer',
    synopsis:
      'In a world fearful of mutant evolution, wandering amnesiac Logan (Wolverine) and runaway Rogue are taken in by Professor Charles Xavier’s X-Men to stop Magneto from mutating world leaders at Ellis Island.',
    characters: ['logan', 'charles-xavier', 'erik-lehnsherr', 'jean-grey', 'scott-summers', 'mystique'],
    keyArtifactOrEvent: 'Liberty Island Clash & Xavier’s School',
    importantConnections: [
      {
        targetMovieId: 'deadpool-and-wolverine',
        label: 'Earth-10005 Foundation',
        description: 'Introduces the Earth-10005 mutant universe later revisited in Deadpool & Wolverine.'
      }
    ],
    artwork: {
      primaryColor: '#1E3A8A',
      secondaryColor: '#09090b',
      accentColor: '#FACC15',
      motif: 'void-blades',
      catalogCode: 'XMN-001',
      tagline: 'EARTH-10005 · MUTANT DAWN'
    },
    platform: 'Theatrical'
  },
  {
    id: 'x2',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Fox X-Men Original Timeline',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/x2.jpg',
    title: 'X2: X-Men United',
    releaseDate: '2003-05-02',
    releaseYear: 2003,
    releaseOrder: 2,
    chronologicalPosition: 7,
    inUniverseYear: '2003 (Original Timeline)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 134,
    director: 'Bryan Singer',
    synopsis:
      'When Colonel William Stryker attacks Xavier’s Mansion and hijacks a secondary Cerebro at Alkali Lake to wipe out mutantkind, the X-Men and Magneto forge a temporary truce.',
    characters: ['logan', 'charles-xavier', 'erik-lehnsherr', 'jean-grey', 'scott-summers', 'mystique', 'kurt-wagner'],
    keyArtifactOrEvent: 'Alkali Lake Dam & Jean Grey’s Phoenix Sacrifice',
    importantConnections: [],
    artwork: {
      primaryColor: '#1E40AF',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'void-blades',
      catalogCode: 'XMN-002',
      tagline: 'ALKALI LAKE · CEREBRO'
    },
    platform: 'Theatrical'
  },
  {
    id: 'x-men-the-last-stand',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Fox X-Men Original Timeline',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/x-men-the-last-stand.jpg',
    title: 'X-Men: The Last Stand',
    releaseDate: '2006-05-26',
    releaseYear: 2006,
    releaseOrder: 3,
    chronologicalPosition: 8,
    inUniverseYear: '2006 (Original Timeline)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 104,
    director: 'Brett Ratner',
    synopsis:
      'The discovery of a mutant "cure" divides mutantkind while Jean Grey returns consumed by the Dark Phoenix persona, sparking an all-out assault on Alcatraz Island.',
    characters: ['logan', 'charles-xavier', 'erik-lehnsherr', 'jean-grey', 'hank-mccoy'],
    keyArtifactOrEvent: 'Mutant Cure & Dark Phoenix Awakening',
    importantConnections: [],
    artwork: {
      primaryColor: '#991B1B',
      secondaryColor: '#09090b',
      accentColor: '#F59E0B',
      motif: 'scarlet-prism',
      catalogCode: 'XMN-003',
      tagline: 'ALCATRAZ STAND · DARK PHOENIX'
    },
    platform: 'Theatrical'
  },
  {
    id: 'x-men-origins-wolverine',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Fox X-Men Original Timeline',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/x-men-origins-wolverine.jpg',
    title: 'X-Men Origins: Wolverine',
    releaseDate: '2009-05-01',
    releaseYear: 2009,
    releaseOrder: 4,
    chronologicalPosition: 2,
    inUniverseYear: '1979 (Pre-Reset Origin)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 107,
    director: 'Gavin Hood',
    synopsis:
      'Traces James "Logan" Howlett and Victor Creed across centuries of war up to Weapon X at Alkali Lake, where Stryker bonds Adamantium to Logan’s skeleton.',
    characters: ['logan'],
    keyArtifactOrEvent: 'Weapon X Adamantium Bonding',
    importantConnections: [
      {
        targetMovieId: 'deadpool-and-wolverine',
        label: 'Sabretooth & Deadpool Joke',
        description: 'Deadpool & Wolverine directly revisits Weapon X and Sabretooth in the Void.'
      }
    ],
    artwork: {
      primaryColor: '#334155',
      secondaryColor: '#09090b',
      accentColor: '#FACC15',
      motif: 'void-blades',
      catalogCode: 'XMN-004',
      tagline: 'WEAPON X · ADAMANTIUM'
    },
    platform: 'Theatrical'
  },
  {
    id: 'x-men-first-class',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Fox X-Men Prequel Era',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/x-men-first-class.jpg',
    title: 'X-Men: First Class',
    releaseDate: '2011-06-03',
    releaseYear: 2011,
    releaseOrder: 5,
    chronologicalPosition: 1,
    inUniverseYear: '1962',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 132,
    director: 'Matthew Vaughn',
    synopsis:
      'During the 1962 Cuban Missile Crisis, young telepath Charles Xavier and Holocaust survivor Erik Lehnsherr assemble the first mutant class to stop Sebastian Shaw, ending in their ideological split.',
    characters: ['charles-xavier', 'erik-lehnsherr', 'mystique', 'hank-mccoy', 'logan'],
    keyArtifactOrEvent: 'Cuban Missile Crisis & Brotherhood Split',
    importantConnections: [],
    artwork: {
      primaryColor: '#B45309',
      secondaryColor: '#09090b',
      accentColor: '#FACC15',
      motif: 'vibranium-shield',
      catalogCode: 'XMN-005',
      tagline: '1962 · FIRST CLASS'
    },
    platform: 'Theatrical'
  },
  {
    id: 'the-wolverine',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Fox X-Men Original Timeline',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/the-wolverine.jpg',
    title: 'The Wolverine',
    releaseDate: '2013-07-26',
    releaseYear: 2013,
    releaseOrder: 6,
    chronologicalPosition: 9,
    inUniverseYear: '2013 (Original Timeline)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 126,
    director: 'James Mangold',
    synopsis:
      'Summoned to Japan by an old WWII acquaintance, a grieving Logan confronts the Silver Samurai and Viper while grappling with the burden of immortality.',
    characters: ['logan', 'charles-xavier', 'erik-lehnsherr'],
    keyArtifactOrEvent: 'Yashida Silver Samurai & Sentinel Tease',
    importantConnections: [],
    artwork: {
      primaryColor: '#7F1D1D',
      secondaryColor: '#09090b',
      accentColor: '#E4E4E7',
      motif: 'void-blades',
      catalogCode: 'XMN-006',
      tagline: 'TOKYO · SILVER SAMURAI'
    },
    platform: 'Theatrical'
  },
  {
    id: 'x-men-days-of-future-past',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Timeline Convergence',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/x-men-days-of-future-past.jpg',
    title: 'X-Men: Days of Future Past',
    releaseDate: '2014-05-23',
    releaseYear: 2014,
    releaseOrder: 7,
    chronologicalPosition: 3,
    inUniverseYear: '1973 / 2023 (Reset)',
    chronologyStatus: 'multiversal',
    chronologyNote: 'Bridges the dystopian 2023 future back to 1973, creating the revised Fox X-Men timeline.',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 132,
    director: 'Bryan Singer',
    synopsis:
      'With Sentinels driving mutants to extinction in 2023, Wolverine’s consciousness is sent back to 1973 to stop Mystique from assassinating Bolivar Trask and rewrite the X-Men timeline.',
    characters: ['logan', 'charles-xavier', 'erik-lehnsherr', 'mystique', 'hank-mccoy'],
    keyArtifactOrEvent: '1973 Paris Peace Accords & Timeline Rewrite',
    importantConnections: [
      {
        targetMovieId: 'deadpool-and-wolverine',
        label: 'Revised Earth-10005',
        description: 'Establishes the reset timeline where Deadpool and Logan’s Anchor Being arc occur.'
      }
    ],
    artwork: {
      primaryColor: '#4C1D95',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'temporal-mobius',
      catalogCode: 'XMN-007',
      tagline: '1973 / 2023 · TIMELINE RESET'
    },
    platform: 'Theatrical'
  },
  {
    id: 'deadpool',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Revised Fox Timeline',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/deadpool.jpg',
    title: 'Deadpool',
    releaseDate: '2016-02-12',
    releaseYear: 2016,
    releaseOrder: 8,
    chronologicalPosition: 10,
    inUniverseYear: '2016 (Earth-10005)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 108,
    director: 'Tim Miller',
    synopsis:
      'Former special forces mercenary Wade Wilson undergoes an experimental cure for terminal cancer, gaining accelerated healing and a scarred appearance while hunting down Ajax alongside Colossus and Negasonic.',
    characters: ['wade-wilson'],
    keyArtifactOrEvent: 'Weapon Workshop Mutation & Deadpool Born',
    importantConnections: [
      {
        targetMovieId: 'deadpool-and-wolverine',
        label: 'Earth-10005 Origins',
        description: 'Introduces Wade Wilson’s Earth-10005 family protected in Deadpool & Wolverine.'
      }
    ],
    artwork: {
      primaryColor: '#B91C1C',
      secondaryColor: '#09090b',
      accentColor: '#EF4444',
      motif: 'void-blades',
      catalogCode: 'XMN-008',
      tagline: 'EARTH-10005 · MERC WITH A MOUTH'
    },
    platform: 'Theatrical'
  },
  {
    id: 'x-men-apocalypse',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Revised Fox Timeline',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/x-men-apocalypse.jpg',
    title: 'X-Men: Apocalypse',
    releaseDate: '2016-05-27',
    releaseYear: 2016,
    releaseOrder: 9,
    chronologicalPosition: 4,
    inUniverseYear: '1983 (Revised Timeline)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 144,
    director: 'Bryan Singer',
    synopsis:
      'Awakening in 1983, ancient mutant En Sabah Nur recruits Magneto and three Horsemen to remake Earth, prompting Mystique and a young class of Jean Grey, Cyclops, and Nightcrawler to unite.',
    characters: ['charles-xavier', 'erik-lehnsherr', 'mystique', 'jean-grey', 'scott-summers', 'hank-mccoy', 'logan'],
    keyArtifactOrEvent: 'Cairo Battle & Phoenix Unleashed',
    importantConnections: [],
    artwork: {
      primaryColor: '#1E3A8A',
      secondaryColor: '#09090b',
      accentColor: '#38BDF8',
      motif: 'celestial-glyph',
      catalogCode: 'XMN-009',
      tagline: '1983 · EN SABAH NUR'
    },
    platform: 'Theatrical'
  },
  {
    id: 'logan-film',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 Future · Fox X-Men',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/logan-film.jpg',
    title: 'Logan',
    releaseDate: '2017-03-03',
    releaseYear: 2017,
    releaseOrder: 10,
    chronologicalPosition: 13,
    inUniverseYear: '2029 (Earth-10005 Future)',
    chronologyStatus: 'multiversal',
    chronologyNote: 'Set in 2029; Logan’s death serves as the Anchor Being crisis triggering Deadpool & Wolverine.',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 137,
    director: 'James Mangold',
    synopsis:
      'In a bleak 2029 where mutant births have ceased, an aging, weakened Logan cares for an ailing Charles Xavier until young mutant Laura (X-23) seeks shelter on a perilous journey toward Eden.',
    characters: ['logan', 'charles-xavier'],
    keyArtifactOrEvent: 'X-23 Escape & Earth-10005 Anchor Being Death',
    importantConnections: [
      {
        targetMovieId: 'deadpool-and-wolverine',
        label: 'Anchor Being Catalyst',
        description: 'Logan’s 2029 death causes Earth-10005 to begin unraveling in Deadpool & Wolverine.'
      }
    ],
    artwork: {
      primaryColor: '#451A03',
      secondaryColor: '#09090b',
      accentColor: '#F59E0B',
      motif: 'void-blades',
      catalogCode: 'XMN-010',
      tagline: '2029 · ANCHOR BEING'
    },
    platform: 'Theatrical'
  },
  {
    id: 'deadpool-2',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Revised Fox Timeline',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/deadpool-2.jpg',
    title: 'Deadpool 2',
    releaseDate: '2018-05-18',
    releaseYear: 2018,
    releaseOrder: 11,
    chronologicalPosition: 11,
    inUniverseYear: '2018 (Earth-10005)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 119,
    director: 'David Leitch',
    synopsis:
      'Forming the short-lived X-Force alongside Domino, Wade Wilson defends young mutant Russell Collins from time-traveling cyborg Cable before using Cable’s time-slider to alter his own timeline.',
    characters: ['wade-wilson'],
    keyArtifactOrEvent: 'Cable’s Time-Slider & X-Force',
    importantConnections: [
      {
        targetMovieId: 'deadpool-and-wolverine',
        label: 'Time-Slider Violations',
        description: 'Wade’s misuse of Cable’s time device draws TVA scrutiny.'
      }
    ],
    artwork: {
      primaryColor: '#991B1B',
      secondaryColor: '#09090b',
      accentColor: '#FACC15',
      motif: 'void-blades',
      catalogCode: 'XMN-011',
      tagline: 'X-FORCE · CABLE’S TIME SLIDER'
    },
    platform: 'Theatrical'
  },
  {
    id: 'dark-phoenix',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Revised Fox Timeline',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/dark-phoenix.jpg',
    title: 'Dark Phoenix',
    releaseDate: '2019-06-07',
    releaseYear: 2019,
    releaseOrder: 12,
    chronologicalPosition: 5,
    inUniverseYear: '1992 (Revised Timeline)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 114,
    director: 'Simon Kinberg',
    synopsis:
      'Struck by a cosmic solar flare during a 1992 space shuttle rescue, Jean Grey struggles to contain an overwhelming telepathic force hunted by Vuk and the D’Bari.',
    characters: ['jean-grey', 'charles-xavier', 'erik-lehnsherr', 'scott-summers', 'mystique', 'hank-mccoy'],
    keyArtifactOrEvent: 'Cosmic Phoenix Flare & Xavier’s School Renamed',
    importantConnections: [],
    artwork: {
      primaryColor: '#7C2D12',
      secondaryColor: '#09090b',
      accentColor: '#FB923C',
      motif: 'scarlet-prism',
      catalogCode: 'XMN-012',
      tagline: '1992 · COSMIC PHOENIX'
    },
    platform: 'Theatrical'
  },
  {
    id: 'the-new-mutants',
    mediaType: 'movie',
    continuity: 'fox-xmen',
    universeLabel: 'Earth-10005 · Fox X-Men',
    isCanonicalMcu: false,
    posterUrl: '/media/posters/the-new-mutants.jpg',
    title: 'The New Mutants',
    releaseDate: '2020-08-28',
    releaseYear: 2020,
    releaseOrder: 13,
    chronologicalPosition: 12,
    inUniverseYear: '2020s (Fox Continuity)',
    chronologyStatus: 'multiversal',
    saga: 'Legacy Multiverse',
    runtimeMinutes: 94,
    director: 'Josh Boone',
    synopsis:
      'Five young mutants (Danielle Moonstar, Magik, Wolfsbane, Cannonball, and Sunspot) discover their abilities while trapped inside a secret Essex Corporation psychiatric facility.',
    characters: [],
    keyArtifactOrEvent: 'Milbury Hospital & Demon Bear Confrontation',
    importantConnections: [],
    artwork: {
      primaryColor: '#1E293B',
      secondaryColor: '#09090b',
      accentColor: '#F43F5E',
      motif: 'glass-mask',
      catalogCode: 'XMN-013',
      tagline: 'ESSEX CORP · FINAL FOX ENTRY'
    },
    platform: 'Theatrical'
  }
];
