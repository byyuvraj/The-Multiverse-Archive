import type { DoomsdayTheory } from './types';

export const DOOMSDAY_CONFIRMED_INFO = {
  title: 'Avengers: Doomsday',
  posterUrl: '/media/posters/avengers-doomsday.jpg',
  usReleaseDate: 'December 18, 2026',
  indiaReleaseDate: 'December 17, 2026',
  phase: 'Phase 6 · Multiverse Saga',
  directors: 'Anthony & Joe Russo',
  primaryAntagonist: 'Victor von Doom / Doctor Doom (Portrayed by Robert Downey Jr.)',
  statusNote:
    'Scheduled theatrical release. Marvel Studios has confirmed Robert Downey Jr. is portraying Victor von Doom, not an alternate Tony Stark variant.',
  confirmedFactions: [
    {
      faction: 'Avengers & Returnees',
      members: 'Sam Wilson (Captain America), Steve Rogers, Thor, Scott Lang (Ant-Man), Loki, Peggy Carter'
    },
    {
      faction: 'The Fantastic Four (Earth-828)',
      members: 'Reed Richards, Sue Storm, Johnny Storm, Ben Grimm'
    },
    {
      faction: 'New Avengers (Thunderbolts*)',
      members: 'Yelena Belova, Bucky Barnes, John Walker, Alexei Shostakov, Bob Reynolds (Sentry)'
    },
    {
      faction: 'X-Men & Allies',
      members: 'Professor X, Magneto, Cyclops, Beast, Nightcrawler, Mystique, Gambit, Shuri, Shang-Chi'
    }
  ]
};

export interface DoomsdayWatchItem {
  movieId: string;
  group: 'MCU Films' | 'Disney+ Series' | 'X-Men Legacy';
  whyItMatters: string;
}

export const DOOMSDAY_CONTEXT_MOVIES: DoomsdayWatchItem[] = [
  {
    movieId: 'x-men-2000',
    group: 'X-Men Legacy',
    whyItMatters:
      'Introduces Patrick Stewart’s Professor X, Ian McKellen’s Magneto, Cyclops, and Mystique from Earth-10005.'
  },
  {
    movieId: 'x2',
    group: 'X-Men Legacy',
    whyItMatters:
      'Introduces Alan Cumming’s Nightcrawler and deepens the classic Earth-10005 X-Men ensemble.'
  },
  {
    movieId: 'x-men-the-last-stand',
    group: 'X-Men Legacy',
    whyItMatters:
      'Introduces Kelsey Grammer’s Hank McCoy / Beast, who returns in The Marvels and Avengers: Doomsday.'
  },
  {
    movieId: 'x-men-days-of-future-past',
    group: 'X-Men Legacy',
    whyItMatters:
      'Unites the classic X-Men cast and resets Earth-10005’s timeline, restoring the team for future crossovers.'
  },
  {
    movieId: 'deadpool',
    group: 'X-Men Legacy',
    whyItMatters:
      'Introduces Wade Wilson on Earth-10005 and connects directly to the Fox X-Men corner.'
  },
  {
    movieId: 'logan-film',
    group: 'X-Men Legacy',
    whyItMatters:
      'Establishes Logan’s 2029 death—the Anchor Being tragedy that triggers Earth-10005’s crisis in Deadpool & Wolverine.'
  },
  {
    movieId: 'deadpool-2',
    group: 'X-Men Legacy',
    whyItMatters:
      'Introduces Cable’s time-slider device used by Wade to travel across timelines into Earth-616.'
  },
  {
    movieId: 'avengers-endgame',
    group: 'MCU Films',
    whyItMatters:
      'Establishes branching timelines via the Time Heist and closes the Russo Brothers’ previous Avengers chapter.'
  },
  {
    movieId: 'wandavision',
    group: 'Disney+ Series',
    whyItMatters:
      'Transforms Monica Rambeau into Photon (later stranded in an X-Men reality) and sets Wanda’s Darkhold arc.'
  },
  {
    movieId: 'falcon-and-winter-soldier',
    group: 'Disney+ Series',
    whyItMatters:
      'Shows Sam Wilson claiming the Captain America shield and introduces John Walker / U.S. Agent and Valentina.'
  },
  {
    movieId: 'loki-series',
    group: 'Disney+ Series',
    whyItMatters:
      'Introduces the TVA, He Who Remains, and culminates in Loki becoming the God of Stories holding the Multiverse Tree together.'
  },
  {
    movieId: 'shang-chi',
    group: 'MCU Films',
    whyItMatters:
      'Introduces Shang-Chi and the mysterious Ten Rings beacon investigated by Wong, Banner, and Captain Marvel.'
  },
  {
    movieId: 'hawkeye',
    group: 'Disney+ Series',
    whyItMatters:
      'Tracks Yelena Belova’s post-Endgame reckoning over Natasha Romanoff ahead of her New Avengers role.'
  },
  {
    movieId: 'spider-man-no-way-home',
    group: 'MCU Films',
    whyItMatters:
      'Demonstrates the fragile boundaries between universes when Strange’s spell tears open the Multiverse.'
  },
  {
    movieId: 'doctor-strange-multiverse-of-madness',
    group: 'MCU Films',
    whyItMatters:
      'Defines Incursions: collisions between universes that risk destroying one or both realities.'
  },
  {
    movieId: 'ms-marvel',
    group: 'Disney+ Series',
    whyItMatters:
      'Introduces Kamala Khan and the Quantum Bands that trigger the space-time rift in The Marvels.'
  },
  {
    movieId: 'the-marvels',
    group: 'MCU Films',
    whyItMatters:
      'Strands Monica Rambeau inside an alternate universe alongside Kelsey Grammer’s Beast.'
  },
  {
    movieId: 'deadpool-and-wolverine',
    group: 'MCU Films',
    whyItMatters:
      'Integrates TVA anchor-being rules and legacy mutant worlds directly into MCU continuity.'
  },
  {
    movieId: 'captain-america-brave-new-world',
    group: 'MCU Films',
    whyItMatters:
      'Shows Sam Wilson stepping up to rebuild an official Earth-616 Avengers roster.'
  },
  {
    movieId: 'thunderbolts',
    group: 'MCU Films',
    whyItMatters:
      'Introduces Sentry / New Avengers and ends with a Fantastic Four ship crossing into Earth-616 space.'
  },
  {
    movieId: 'the-fantastic-four-first-steps',
    group: 'MCU Films',
    whyItMatters:
      'Introduces Reed Richards and his family on Earth-828 prior to their Earth-616 crossover.'
  }
];

export const INITIAL_DOOMSDAY_THEORIES: DoomsdayTheory[] = [
  {
    id: 'theory-1',
    author: 'Archivist_Karan',
    title: 'Earth-828 Fantastic Four Warn Earth-616 About Incursions',
    description:
      'Building on the Thunderbolts* post-credits vessel arrival, Reed Richards and Sue Storm travel to Earth-616 not for a casual visit, but because Doctor Doom’s actions or Galactus fallout triggered an imminent Incursion between Earth-828 and Earth-616.',
    category: 'Multiverse theories',
    votes: 42,
    createdAt: '2026-11-28',
    isCommunitySeed: true
  },
  {
    id: 'theory-2',
    author: 'IndoreMarvelClub',
    title: 'Doctor Doom Targets Loki’s Multiversal Throne',
    description:
      'With Tom Hiddleston confirmed in the cast, Victor von Doom may seek the source holding the branching timelines together, forcing Avengers, New Avengers, and X-Men to defend the Multiverse’s central nexus.',
    category: 'Villain theories',
    votes: 37,
    createdAt: '2026-12-01',
    isCommunitySeed: true
  },
  {
    id: 'theory-3',
    author: 'QuantumSpectre',
    title: 'Two Avengers Teams Forced Into an Uneasy Alliance',
    description:
      'Sam Wilson’s newly assembled Avengers and Yelena/Bucky’s New Avengers (Thunderbolts*) start at odds over jurisdiction until an X-Men reality breach forces both rosters to unite alongside Wakanda.',
    category: 'New alliances',
    votes: 29,
    createdAt: '2026-12-04',
    isCommunitySeed: true
  },
  {
    id: 'theory-4',
    author: 'SentryWatch',
    title: 'Steve Rogers’ Past Return Created a Timeline Ripple',
    description:
      'With Chris Evans and Hayley Atwell both confirmed, Steve’s decision to live an alternate life at the end of Endgame could become a focal point in explaining why multiple timelines are colliding.',
    category: 'Character returns',
    votes: 24,
    createdAt: '2026-12-07',
    isCommunitySeed: true
  }
];
