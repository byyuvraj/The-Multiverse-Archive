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

export const DOOMSDAY_CONTEXT_MOVIES = [
  {
    movieId: 'avengers-endgame',
    whyItMatters: 'Establishes branching timelines and closes the Russo Brothers’ previous Avengers chapter.'
  },
  {
    movieId: 'doctor-strange-multiverse-of-madness',
    whyItMatters: 'Defines Incursions: collisions between universes that risk destroying one or both realities.'
  },
  {
    movieId: 'the-marvels',
    whyItMatters: 'Strands Monica Rambeau inside an alternate universe alongside Kelsey Grammer’s Beast.'
  },
  {
    movieId: 'deadpool-and-wolverine',
    whyItMatters: 'Integrates TVA anchor-being rules and legacy mutant worlds into MCU continuity.'
  },
  {
    movieId: 'captain-america-brave-new-world',
    whyItMatters: 'Shows Sam Wilson stepping up to rebuild an official Earth-616 Avengers roster.'
  },
  {
    movieId: 'thunderbolts',
    whyItMatters: 'Introduces Sentry and ends with a Fantastic Four ship crossing into Earth-616 space.'
  },
  {
    movieId: 'the-fantastic-four-first-steps',
    whyItMatters: 'Introduces Reed Richards and his family on Earth-828 prior to their Earth-616 crossover.'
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
