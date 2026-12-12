import type { AvengersMilestone } from './types';

export const AVENGERS_MILESTONES: AvengersMilestone[] = [
  {
    id: 'formation',
    era: 'Milestone 01 · 2012',
    title: 'Formation of the Original Six',
    timeframe: 'Phase 1 · Battle of New York',
    summary:
      'Conceived by Nick Fury as the Avengers Initiative after meeting Carol Danvers in 1995, the team first assembled in 2012 when Loki wielded the Mind Stone Scepter and opened a Chitauri portal above Manhattan.',
    whatChanged:
      'Individual heroes (Iron Man, Captain America, Thor, Hulk, Black Widow, and Hawkeye) shifted from isolated operatives into a unified defense response team.',
    canonStatus: 'Established Canon',
    movieIds: ['iron-man', 'captain-america-the-first-avenger', 'thor', 'the-avengers'],
    keyCharacters: ['tony-stark', 'steve-rogers', 'thor', 'bruce-banner', 'natasha-romanoff', 'clint-barton', 'nick-fury'],
    rosterSnapshot: ['Iron Man', 'Captain America', 'Thor', 'Hulk', 'Black Widow', 'Hawkeye'],
    timelineConnection: 'Directly triggered by HYDRA/Tesseract fallout and Fury’s 1995 P.E.G.A.S.U.S. contingency.'
  },
  {
    id: 'expansion-and-schism',
    era: 'Milestone 02 · 2014–2016',
    title: 'Expansion, Sokovia & The Civil War Schism',
    timeframe: 'Phase 2–3 · Age of Ultron to Civil War',
    summary:
      'After S.H.I.E.L.D. collapsed due to HYDRA’s infiltration, Tony Stark funded the Avengers independently. Following the Sokovia crisis, Vision, Wanda Maximoff, Sam Wilson, and James Rhodes joined the active Compound roster, only for the Sokovia Accords to fracture the team in 2016.',
    whatChanged:
      'The original roster expanded with enhanced and armored recruits, then split into UN-sanctioned loyalists and underground Secret Avengers.',
    canonStatus: 'Established Canon',
    movieIds: [
      'captain-america-the-winter-soldier',
      'avengers-age-of-ultron',
      'ant-man',
      'captain-america-civil-war',
      'black-widow'
    ],
    keyCharacters: ['wanda-maximoff', 'vision', 'sam-wilson', 'james-rhodes', 'scott-lang', 'peter-parker'],
    rosterSnapshot: [
      'Captain America',
      'Black Widow',
      'Falcon',
      'War Machine',
      'Wanda Maximoff',
      'Vision'
    ],
    timelineConnection: 'Leaves Earth divided just two years before Thanos begins hunting the Infinity Stones.'
  },
  {
    id: 'infinity-war-stand',
    era: 'Milestone 03 · 2018',
    title: 'The Divided Stand Against Thanos',
    timeframe: 'Phase 3 · Infinity War',
    summary:
      'With the team still fractured from Civil War, Avengers fought on separate fronts: Iron Man, Spider-Man, and Doctor Strange allied with Guardians on Titan, while Captain America, Black Widow, Hulk, and Wakanda defended Vision in Wakanda.',
    whatChanged:
      'Despite uniting Sorcerers, Wakandans, and cosmic outlaws, the lack of a unified Avengers front culminated in the Decimation, erasing half of all universe life.',
    canonStatus: 'Established Canon',
    movieIds: ['thor-ragnarok', 'black-panther', 'avengers-infinity-war', 'ant-man-and-the-wasp'],
    keyCharacters: ['tony-stark', 'steve-rogers', 'stephen-strange', 'tchalla', 'thor', 'peter-quill'],
    rosterSnapshot: [
      'Earth-616 Avengers',
      'Masters of the Mystic Arts',
      'Wakanda Forces',
      'Guardians of the Galaxy'
    ],
    timelineConnection: 'Simultaneous Quantum Realm expedition traps Scott Lang for five subjective hours.'
  },
  {
    id: 'endgame-aftermath',
    era: 'Milestone 04 · 2018–2023',
    title: 'The Blip, Time Heist & Endgame Aftermath',
    timeframe: 'Phase 3 · Avengers: Endgame',
    summary:
      'During the five-year Blip, Natasha Romanoff coordinated remaining Earth and cosmic operatives including Rocket, Nebula, Okoye, Rhodey, and Carol Danvers. Scott Lang’s Quantum escape enabled the 2023 Time Heist, restoring the universe at the cost of Natasha Romanoff and Tony Stark, while Steve Rogers retired.',
    whatChanged:
      'The founding era concluded permanently: Stark Tower and Avengers Compound lay in ruins, three founding Avengers departed active duty, and Sam Wilson received the shield.',
    canonStatus: 'Established Canon',
    movieIds: ['captain-marvel', 'avengers-endgame', 'spider-man-far-from-home'],
    keyCharacters: ['natasha-romanoff', 'tony-stark', 'steve-rogers', 'bruce-banner', 'scott-lang', 'carol-danvers'],
    rosterSnapshot: [
      'Smart Hulk',
      'Thor',
      'Hawkeye',
      'War Machine',
      'Rocket & Nebula',
      'Captain Marvel'
    ],
    timelineConnection: '2012 Loki’s escape during the Time Heist branches timelines, inaugurating the Multiverse Saga.'
  },
  {
    id: 'new-heroes-and-teams',
    era: 'Milestone 05 · 2024–2027',
    title: 'Emergence of New Heroes & Rival Teams',
    timeframe: 'Phase 4–5 · Decentralized Era',
    summary:
      'Without a central Avengers roster, Wong, Bruce Banner, and Carol Danvers maintained an informal network (greeting Shang-Chi), while Sam Wilson navigated the Red Hulk crisis and vowed to rebuild the Avengers. Simultaneously, Yelena Belova and Bucky Barnes emerged from Project Sentry as a distinct "New Avengers" squad in Thunderbolts*.',
    whatChanged:
      'Protection of Earth shifted from one monolithic team to overlapping networks: Sam Wilson’s Avengers initiative, the Thunderbolts* / New Avengers, Wakanda, and Kamar-Taj.',
    canonStatus: 'Established Canon',
    movieIds: [
      'shang-chi',
      'captain-america-brave-new-world',
      'thunderbolts',
      'spider-man-brand-new-day'
    ],
    keyCharacters: ['sam-wilson', 'yelena-belova', 'bucky-barnes', 'shang-chi', 'wong', 'peter-parker'],
    rosterSnapshot: [
      'Sam Wilson (Captain America)',
      'Thunderbolts* / New Avengers',
      'Wong & Shang-Chi',
      'Shuri (Black Panther)'
    ],
    timelineConnection: 'Thunderbolts* concludes with an alternate-universe Fantastic Four ship entering Earth-616 space.'
  },
  {
    id: 'multiverse-convergence',
    era: 'Milestone 06 · 2026 & Beyond',
    title: 'Multiverse Convergence & The Road to Doomsday',
    timeframe: 'Phase 6 · Fantastic Four to Avengers: Doomsday',
    summary:
      'Incursions, TVA timeline instability, Monica Rambeau’s crossover into an X-Men universe, and Earth-828’s Fantastic Four crossing dimensions set the stage for Avengers: Doomsday (Dec 18, 2026), where multiple teams face Victor von Doom.',
    whatChanged:
      'Official casting confirms Earth-616 Avengers, New Avengers, Wakandans, Fantastic Four, and legacy X-Men converging, while exact team alliances and Doom’s origin remain to be seen in theaters.',
    canonStatus: 'Developing Canon',
    movieIds: ['the-marvels', 'deadpool-and-wolverine', 'the-fantastic-four-first-steps'],
    keyCharacters: ['reed-richards', 'sue-storm', 'sam-wilson', 'yelena-belova', 'thor', 'loki'],
    rosterSnapshot: [
      'Avengers',
      'New Avengers (Thunderbolts*)',
      'Fantastic Four (Earth-828)',
      'X-Men & Wakandans'
    ],
    timelineConnection: 'All Multiverse Saga threads converge directly into Avengers: Doomsday.'
  }
];
