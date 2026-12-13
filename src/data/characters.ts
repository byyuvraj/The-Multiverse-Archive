import type { CharacterProfile } from './types';

export const MCU_CHARACTERS: CharacterProfile[] = [
  {
    id: 'tony-stark',
    imageUrl: '/media/characters/tony-stark.jpg',
    name: 'Tony Stark',
    alias: 'Iron Man',
    statusNote: 'Deceased (2023) · Sacrificed in Avengers: Endgame',
    description:
      'Genius billionaire engineer who sparked the modern age of Earth-616 heroes in 2008. Co-founder of the Avengers whose arc spans self-centered weapons mogul to the savior who wielded the Nano Gauntlet against Thanos.',
    firstAppearance: 'iron-man',
    appearances: [
      'iron-man',
      'the-incredible-hulk',
      'iron-man-2',
      'the-avengers',
      'iron-man-3',
      'avengers-age-of-ultron',
      'captain-america-civil-war',
      'spider-man-homecoming',
      'avengers-infinity-war',
      'avengers-endgame'
    ],
    teams: ['Avengers (Founding Member)'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'steve-rogers', relation: 'Co-Leader & ideological rival turned reconciled ally' },
      { targetId: 'pepper-potts', relation: 'Partner & spouse' },
      { targetId: 'james-rhodes', relation: 'Best friend & War Machine partner' },
      { targetId: 'peter-parker', relation: 'Mentor & father figure' },
      { targetId: 'bruce-banner', relation: 'Science Bros & lab collaborator' }
    ],
    accentColor: '#EF4444',
    monogram: 'TS',
    eraDebut: 'Phase 1 · 2008'
  },
  {
    id: 'steve-rogers',
    imageUrl: '/media/characters/steve-rogers.jpg',
    name: 'Steve Rogers',
    alias: 'Captain America',
    statusNote: 'Retired · Returned to past timeline in 2023',
    description:
      'Recipient of the Super-Soldier Serum during World War II who awakened 70 years later to become the moral compass and field leader of the Avengers, eventually passing his vibranium shield to Sam Wilson.',
    firstAppearance: 'captain-america-the-first-avenger',
    appearances: [
      'captain-america-the-first-avenger',
      'the-avengers',
      'captain-america-the-winter-soldier',
      'avengers-age-of-ultron',
      'captain-america-civil-war',
      'avengers-infinity-war',
      'avengers-endgame'
    ],
    teams: ['Avengers (Founding Member)', 'S.H.I.E.L.D. (Former)'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'bucky-barnes', relation: 'Lifelong best friend' },
      { targetId: 'peggy-carter', relation: 'True love & SSR co-founder' },
      { targetId: 'sam-wilson', relation: 'Trusted wingman & chosen successor' },
      { targetId: 'natasha-romanoff', relation: 'Close confidante & field partner' },
      { targetId: 'tony-stark', relation: 'Co-Leader & Avengers co-founder' }
    ],
    accentColor: '#3B82F6',
    monogram: 'SR',
    eraDebut: 'Phase 1 · 2011'
  },
  {
    id: 'thor',
    imageUrl: '/media/characters/thor.jpg',
    name: 'Thor Odinson',
    alias: 'God of Thunder',
    statusNote: 'Active · Travelling the cosmos with Love',
    description:
      'Asgardian prince and wielder of Mjolnir and Stormbreaker. Through the loss of his homeland, family, and brother Loki, Thor grew from impulsive warrior into a seasoned cosmic protector.',
    firstAppearance: 'thor',
    appearances: [
      'thor',
      'the-avengers',
      'thor-the-dark-world',
      'avengers-age-of-ultron',
      'doctor-strange',
      'thor-ragnarok',
      'avengers-infinity-war',
      'avengers-endgame',
      'thor-love-and-thunder'
    ],
    teams: ['Avengers (Founding Member)', 'Guardians of the Galaxy (Temporary)'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'loki', relation: 'Adoptive brother & lifelong foil' },
      { targetId: 'bruce-banner', relation: 'Sakaar arena teammate & Revengers ally' },
      { targetId: 'valkyrie', relation: 'King of New Asgard & trusted ally' },
      { targetId: 'rocket-raccoon', relation: 'Nidavellir & Time Heist partner' }
    ],
    accentColor: '#38BDF8',
    monogram: 'TO',
    eraDebut: 'Phase 1 · 2011'
  },
  {
    id: 'bruce-banner',
    imageUrl: '/media/characters/bruce-banner.jpg',
    name: 'Bruce Banner',
    alias: 'Hulk / Smart Hulk',
    statusNote: 'Active · Earth-616',
    description:
      'Renowned nuclear physicist transformed by gamma radiation into the Hulk. After merging his intellect with the Hulk’s strength, he performed the reverse-Snap in Endgame to restore half the universe.',
    firstAppearance: 'the-incredible-hulk',
    appearances: [
      'the-incredible-hulk',
      'the-avengers',
      'iron-man-3',
      'avengers-age-of-ultron',
      'thor-ragnarok',
      'avengers-infinity-war',
      'avengers-endgame',
      'shang-chi',
      'spider-man-brand-new-day'
    ],
    teams: ['Avengers (Founding Member)'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'tony-stark', relation: 'Science Bros & Ultron co-creator' },
      { targetId: 'natasha-romanoff', relation: 'Close bond & calming anchor' },
      { targetId: 'thor', relation: 'Sakaar ally' },
      { targetId: 'thaddeus-ross', relation: 'Longtime pursuer' }
    ],
    accentColor: '#22C55E',
    monogram: 'BB',
    eraDebut: 'Phase 1 · 2008'
  },
  {
    id: 'natasha-romanoff',
    imageUrl: '/media/characters/natasha-romanoff.jpg',
    name: 'Natasha Romanoff',
    alias: 'Black Widow',
    statusNote: 'Deceased (2023) · Sacrificed on Vormir',
    description:
      'Former Red Room operative who defected to S.H.I.E.L.D. and became a pillar of the Avengers. During the five-year Blip, she held the remaining heroes together before sacrificing herself on Vormir for the Soul Stone.',
    firstAppearance: 'iron-man-2',
    appearances: [
      'iron-man-2',
      'the-avengers',
      'captain-america-the-winter-soldier',
      'avengers-age-of-ultron',
      'captain-america-civil-war',
      'avengers-infinity-war',
      'avengers-endgame',
      'black-widow'
    ],
    teams: ['Avengers (Founding Member)', 'S.H.I.E.L.D. (Former)'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'clint-barton', relation: 'Best friend & Budapest partner' },
      { targetId: 'yelena-belova', relation: 'Surrogate sister' },
      { targetId: 'steve-rogers', relation: 'Trusted partner & fugitive ally' },
      { targetId: 'bruce-banner', relation: 'Deep emotional bond' }
    ],
    accentColor: '#F43F5E',
    monogram: 'NR',
    eraDebut: 'Phase 1 · 2010'
  },
  {
    id: 'clint-barton',
    imageUrl: '/media/characters/clint-barton.jpg',
    name: 'Clint Barton',
    alias: 'Hawkeye',
    statusNote: 'Active / Semi-Retired · Mentor to Kate Bishop',
    description:
      'Master marksman and S.H.I.E.L.D. tactical specialist who served as a founding Avenger. Often the human heart of the team, guiding Wanda Maximoff in Sokovia and keeping the team grounded.',
    firstAppearance: 'thor',
    appearances: [
      'thor',
      'the-avengers',
      'avengers-age-of-ultron',
      'captain-america-civil-war',
      'avengers-endgame',
      'hawkeye'
    ],
    teams: ['Avengers (Founding Member)', 'S.H.I.E.L.D. (Former)'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'natasha-romanoff', relation: 'Best friend & Vormir witness' },
      { targetId: 'wanda-maximoff', relation: 'Mentor during Age of Ultron & Civil War' },
      { targetId: 'nick-fury', relation: 'Former S.H.I.E.L.D. director' }
    ],
    accentColor: '#A855F7',
    monogram: 'CB',
    eraDebut: 'Phase 1 · 2011'
  },
  {
    id: 'sam-wilson',
    imageUrl: '/media/characters/sam-wilson.jpg',
    name: 'Sam Wilson',
    alias: 'Captain America (formerly Falcon)',
    statusNote: 'Active · Leading efforts to rebuild the Avengers',
    description:
      'Former USAF pararescue specialist who became Steve Rogers’ steadfast ally as Falcon. Entrusted with the Captain America shield after Endgame, Sam steps forward to forge a new Avengers era.',
    firstAppearance: 'captain-america-the-winter-soldier',
    appearances: [
      'captain-america-the-winter-soldier',
      'avengers-age-of-ultron',
      'ant-man',
      'captain-america-civil-war',
      'avengers-infinity-war',
      'avengers-endgame',
      'falcon-and-winter-soldier',
      'captain-america-brave-new-world'
    ],
    teams: ['Avengers'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'steve-rogers', relation: 'Mentor & predecessor' },
      { targetId: 'bucky-barnes', relation: 'Rival turned close partner' },
      { targetId: 'scott-lang', relation: 'Avengers Compound sparring rival' }
    ],
    accentColor: '#3B82F6',
    monogram: 'SW',
    eraDebut: 'Phase 2 · 2014'
  },
  {
    id: 'bucky-barnes',
    imageUrl: '/media/characters/bucky-barnes.jpg',
    name: 'Bucky Barnes',
    alias: 'The Winter Soldier',
    statusNote: 'Active · Member of Thunderbolts* / New Avengers',
    description:
      'Steve Rogers’ WWII friend brainwashed by HYDRA into the cybernetic Winter Soldier. After shedding his programming in Wakanda, Bucky works to make amends and joins the Thunderbolts* alliance.',
    firstAppearance: 'captain-america-the-first-avenger',
    appearances: [
      'captain-america-the-first-avenger',
      'captain-america-the-winter-soldier',
      'captain-america-civil-war',
      'black-panther',
      'avengers-infinity-war',
      'avengers-endgame',
      'falcon-and-winter-soldier',
      'captain-america-brave-new-world',
      'thunderbolts'
    ],
    teams: ['Thunderbolts* / New Avengers', 'Avengers Ally'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'steve-rogers', relation: 'Childhood friend & wartime brother' },
      { targetId: 'sam-wilson', relation: 'Close ally' },
      { targetId: 'shuri', relation: 'Healed his HYDRA conditioning in Wakanda' },
      { targetId: 'yelena-belova', relation: 'Thunderbolts* teammate' }
    ],
    accentColor: '#94A3B8',
    monogram: 'BB',
    eraDebut: 'Phase 1 · 2011'
  },
  {
    id: 'wanda-maximoff',
    imageUrl: '/media/characters/wanda-maximoff.jpg',
    name: 'Wanda Maximoff',
    alias: 'Scarlet Witch',
    statusNote: 'Presumed Fallen at Mount Wundagore (2024)',
    description:
      'Sokovian survivor gifted Chaos Magic enhanced by the Mind Stone. From reluctant Avengers recruit to devastating force after losing Vision, her grief reshaped Westview and fractured the Multiverse via the Darkhold.',
    firstAppearance: 'captain-america-the-winter-soldier',
    appearances: [
      'captain-america-the-winter-soldier',
      'avengers-age-of-ultron',
      'captain-america-civil-war',
      'avengers-infinity-war',
      'avengers-endgame',
      'wandavision',
      'doctor-strange-multiverse-of-madness'
    ],
    teams: ['Avengers (Former)'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'vision', relation: 'Partner & husband' },
      { targetId: 'clint-barton', relation: 'Mentor & advocate' },
      { targetId: 'stephen-strange', relation: 'Multiversal adversary' }
    ],
    accentColor: '#E11D48',
    monogram: 'WM',
    eraDebut: 'Phase 2 · 2014'
  },
  {
    id: 'vision',
    imageUrl: '/media/characters/vision.jpg',
    name: 'Vision',
    alias: 'The Vision',
    statusNote: 'Original destroyed (2018) · White Vision active',
    description:
      'Synthezoid born from J.A.R.V.I.S., Vibranium, Ultron’s cradle, and the Mind Stone. Worthy of lifting Mjolnir, Vision fought alongside the Avengers until Thanos tore the Mind Stone from his brow.',
    firstAppearance: 'avengers-age-of-ultron',
    appearances: ['avengers-age-of-ultron', 'captain-america-civil-war', 'avengers-infinity-war', 'wandavision'],
    teams: ['Avengers'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'wanda-maximoff', relation: 'Partner & spouse' },
      { targetId: 'tony-stark', relation: 'Creator (J.A.R.V.I.S. origin)' },
      { targetId: 'shuri', relation: 'Attempted Mind Stone extraction' }
    ],
    accentColor: '#F59E0B',
    monogram: 'VI',
    eraDebut: 'Phase 2 · 2015'
  },
  {
    id: 'james-rhodes',
    imageUrl: '/media/characters/james-rhodes.jpg',
    name: 'James Rhodes',
    alias: 'War Machine',
    statusNote: 'Active · Earth-616',
    description:
      'Decorated USAF officer and Tony Stark’s closest friend who pilots the heavily armored War Machine suit across major Avengers engagements from Sokovia to the Compound ruins.',
    firstAppearance: 'iron-man',
    appearances: [
      'iron-man',
      'iron-man-2',
      'iron-man-3',
      'avengers-age-of-ultron',
      'captain-america-civil-war',
      'avengers-infinity-war',
      'avengers-endgame'
    ],
    teams: ['Avengers', 'U.S. Air Force'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'tony-stark', relation: 'Lifelong best friend' },
      { targetId: 'nebula', relation: 'Morag Time Heist partner' }
    ],
    accentColor: '#64748B',
    monogram: 'JR',
    eraDebut: 'Phase 1 · 2008'
  },
  {
    id: 'scott-lang',
    imageUrl: '/media/characters/scott-lang.jpg',
    name: 'Scott Lang',
    alias: 'Ant-Man',
    statusNote: 'Active · Earth-616',
    description:
      'Electrical engineer and former thief chosen by Hank Pym to wield Pym Particle shrinking tech. His five-hour stay in the Quantum Realm (five years on Earth) unlocked the Avengers’ Time Heist.',
    firstAppearance: 'ant-man',
    appearances: [
      'ant-man',
      'captain-america-civil-war',
      'ant-man-and-the-wasp',
      'avengers-endgame',
      'ant-man-and-the-wasp-quantumania'
    ],
    teams: ['Avengers'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'hope-van-dyne', relation: 'Partner & Wasp teammate' },
      { targetId: 'sam-wilson', relation: 'Recruited him for Civil War' }
    ],
    accentColor: '#EF4444',
    monogram: 'SL',
    eraDebut: 'Phase 2 · 2015'
  },
  {
    id: 'hope-van-dyne',
    imageUrl: '/media/characters/hope-van-dyne.jpg',
    name: 'Hope van Dyne',
    alias: 'The Wasp',
    statusNote: 'Active · Pym Van Dyne Foundation',
    description:
      'Brilliant scientist and martial artist who inherited the winged Wasp suit, partnering with Scott Lang across the Quantum Realm and joining the final battle against Thanos.',
    firstAppearance: 'ant-man',
    appearances: ['ant-man', 'ant-man-and-the-wasp', 'avengers-endgame', 'ant-man-and-the-wasp-quantumania'],
    teams: ['Avengers Ally'],
    teamCategory: 'Avengers',
    relatedCharacters: [{ targetId: 'scott-lang', relation: 'Partner & co-hero' }],
    accentColor: '#F59E0B',
    monogram: 'HV',
    eraDebut: 'Phase 2 · 2015'
  },
  {
    id: 'peter-parker',
    imageUrl: '/media/characters/peter-parker.jpg',
    name: 'Peter Parker',
    alias: 'Spider-Man',
    statusNote: 'Active · Operating anonymously in New York (2028)',
    description:
      'Queens prodigy bitten by a radioactive spider and mentored by Tony Stark. After Doctor Strange’s spell erased Peter Parker from global memory to stop a multiversal collapse, he fights alone as Spider-Man.',
    firstAppearance: 'captain-america-civil-war',
    appearances: [
      'captain-america-civil-war',
      'spider-man-homecoming',
      'avengers-infinity-war',
      'avengers-endgame',
      'spider-man-far-from-home',
      'spider-man-no-way-home',
      'spider-man-brand-new-day'
    ],
    teams: ['Avengers (Inducted on Q-Ship)'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'tony-stark', relation: 'Mentor & Iron Spider creator' },
      { targetId: 'stephen-strange', relation: 'Titan & Multiverse ally' },
      { targetId: 'yelena-belova', relation: 'Crosses paths in Brand New Day' }
    ],
    accentColor: '#DC2626',
    monogram: 'PP',
    eraDebut: 'Phase 3 · 2016'
  },
  {
    id: 'carol-danvers',
    imageUrl: '/media/characters/carol-danvers.jpg',
    name: 'Carol Danvers',
    alias: 'Captain Marvel',
    statusNote: 'Active · Cosmic Protector',
    description:
      'Former U.S. Air Force pilot imbued with Tesseract energy in 1989. Nick Fury named the Avengers Initiative after her callsign, and she serves as Earth’s cosmic vanguard across the galaxy.',
    firstAppearance: 'captain-marvel',
    appearances: ['captain-marvel', 'avengers-endgame', 'shang-chi', 'ms-marvel', 'the-marvels'],
    teams: ['Avengers', 'The Marvels'],
    teamCategory: 'Avengers',
    relatedCharacters: [
      { targetId: 'nick-fury', relation: '1995 ally & pager contact' },
      { targetId: 'monica-rambeau', relation: 'Surrogate niece & teammate' },
      { targetId: 'kamala-khan', relation: 'Admirer & teammate' }
    ],
    accentColor: '#FACC15',
    monogram: 'CD',
    eraDebut: 'Phase 3 · 2019'
  },
  {
    id: 'peter-quill',
    imageUrl: '/media/characters/peter-quill.jpg',
    name: 'Peter Quill',
    alias: 'Star-Lord',
    statusNote: 'Active · Returned to Earth to reunite with grandfather',
    description:
      'Abducted from Missouri in 1988 and raised by Ravagers, Quill forged the Guardians of the Galaxy out of misfits and outlaws before passing leadership to Rocket.',
    firstAppearance: 'guardians-of-the-galaxy',
    appearances: [
      'guardians-of-the-galaxy',
      'guardians-of-the-galaxy-vol-2',
      'avengers-infinity-war',
      'avengers-endgame',
      'thor-love-and-thunder',
      'guardians-of-the-galaxy-vol-3'
    ],
    teams: ['Guardians of the Galaxy (Former Leader)'],
    teamCategory: 'Guardians of the Galaxy',
    relatedCharacters: [
      { targetId: 'gamora', relation: 'Romantic partner & team co-founder' },
      { targetId: 'rocket-raccoon', relation: 'Best friend & Guardians successor' },
      { targetId: 'drax', relation: 'Comrade' },
      { targetId: 'mantis', relation: 'Half-sister' }
    ],
    accentColor: '#D946EF',
    monogram: 'PQ',
    eraDebut: 'Phase 2 · 2014'
  },
  {
    id: 'gamora',
    imageUrl: '/media/characters/gamora.jpg',
    name: 'Gamora',
    alias: 'Deadliest Woman in the Galaxy',
    statusNote: '2014 Variant active with Ravagers · Prime deceased (2018)',
    description:
      'Adopted daughter of Thanos who rebelled against the Mad Titan to protect the Power Stone with the Guardians. After 2018 Gamora was sacrificed on Vormir, her 2014 variant carved a new life with the Ravagers.',
    firstAppearance: 'guardians-of-the-galaxy',
    appearances: [
      'guardians-of-the-galaxy',
      'guardians-of-the-galaxy-vol-2',
      'avengers-infinity-war',
      'avengers-endgame',
      'guardians-of-the-galaxy-vol-3'
    ],
    teams: ['Guardians of the Galaxy (Former)', 'Ravagers'],
    teamCategory: 'Guardians of the Galaxy',
    relatedCharacters: [
      { targetId: 'nebula', relation: 'Adoptive sister' },
      { targetId: 'peter-quill', relation: 'Partner (Prime timeline)' },
      { targetId: 'thanos', relation: 'Adoptive father & nemesis' }
    ],
    accentColor: '#10B981',
    monogram: 'GA',
    eraDebut: 'Phase 2 · 2014'
  },
  {
    id: 'rocket-raccoon',
    imageUrl: '/media/characters/rocket-raccoon.jpg',
    name: 'Rocket',
    alias: 'Subject 89P13 · Captain of the Guardians',
    statusNote: 'Active · Leader of the new Guardians of the Galaxy',
    description:
      'Cybernetically engineered tactical genius created by the High Evolutionary. Surviving the Blip as an Avenger alongside Nebula, Rocket confronted his past trauma to become captain of Knowhere’s Guardians.',
    firstAppearance: 'guardians-of-the-galaxy',
    appearances: [
      'guardians-of-the-galaxy',
      'guardians-of-the-galaxy-vol-2',
      'avengers-infinity-war',
      'avengers-endgame',
      'thor-love-and-thunder',
      'guardians-of-the-galaxy-vol-3'
    ],
    teams: ['Guardians of the Galaxy (Captain)', 'Avengers (Blip Era)'],
    teamCategory: 'Guardians of the Galaxy',
    relatedCharacters: [
      { targetId: 'groot', relation: 'Lifelong partner & family' },
      { targetId: 'peter-quill', relation: 'Close friend & former captain' },
      { targetId: 'nebula', relation: 'Five-year Blip Avengers comrades' },
      { targetId: 'thor', relation: 'Nidavellir companion' }
    ],
    accentColor: '#FB923C',
    monogram: 'RK',
    eraDebut: 'Phase 2 · 2014'
  },
  {
    id: 'groot',
    imageUrl: '/media/characters/groot.jpg',
    name: 'Groot',
    alias: 'Flora Colossus',
    statusNote: 'Active · Guardians of the Galaxy',
    description:
      'Sentient tree-like warrior devoted to Rocket and his Guardians family. Following the original Groot’s sacrifice above Xandar, his offspring grew through infancy and adolescence into a towering protector.',
    firstAppearance: 'guardians-of-the-galaxy',
    appearances: [
      'guardians-of-the-galaxy',
      'guardians-of-the-galaxy-vol-2',
      'avengers-infinity-war',
      'avengers-endgame',
      'thor-love-and-thunder',
      'guardians-of-the-galaxy-vol-3'
    ],
    teams: ['Guardians of the Galaxy'],
    teamCategory: 'Guardians of the Galaxy',
    relatedCharacters: [
      { targetId: 'rocket-raccoon', relation: 'Inseparable best friend & guardian' },
      { targetId: 'thor', relation: 'Forged Stormbreaker’s handle' }
    ],
    accentColor: '#84CC16',
    monogram: 'GR',
    eraDebut: 'Phase 2 · 2014'
  },
  {
    id: 'drax',
    imageUrl: '/media/characters/drax.jpg',
    name: 'Drax the Destroyer',
    alias: 'Protector of Knowhere',
    statusNote: 'Active · Raising rescued children on Knowhere',
    description:
      'Kylosian warrior driven initially by vengeance against Ronan and Thanos for his family, later discovering his true purpose as a loving guardian and father figure on Knowhere.',
    firstAppearance: 'guardians-of-the-galaxy',
    appearances: [
      'guardians-of-the-galaxy',
      'guardians-of-the-galaxy-vol-2',
      'avengers-infinity-war',
      'avengers-endgame',
      'thor-love-and-thunder',
      'guardians-of-the-galaxy-vol-3'
    ],
    teams: ['Guardians of the Galaxy (Former)'],
    teamCategory: 'Guardians of the Galaxy',
    relatedCharacters: [
      { targetId: 'mantis', relation: 'Close friend' },
      { targetId: 'peter-quill', relation: 'Teammate' }
    ],
    accentColor: '#DC2626',
    monogram: 'DX',
    eraDebut: 'Phase 2 · 2014'
  },
  {
    id: 'nebula',
    imageUrl: '/media/characters/nebula.jpg',
    name: 'Nebula',
    alias: 'Daughter of Thanos',
    statusNote: 'Active · Leader of Knowhere community',
    description:
      'Cybernetically tortured by Thanos throughout her youth, Nebula reconciled with Gamora, fought beside the Avengers for five years during the Blip, and helped build Knowhere into a haven.',
    firstAppearance: 'guardians-of-the-galaxy',
    appearances: [
      'guardians-of-the-galaxy',
      'guardians-of-the-galaxy-vol-2',
      'avengers-infinity-war',
      'avengers-endgame',
      'thor-love-and-thunder',
      'guardians-of-the-galaxy-vol-3'
    ],
    teams: ['Guardians of the Galaxy (Former)', 'Avengers (Blip Era)'],
    teamCategory: 'Guardians of the Galaxy',
    relatedCharacters: [
      { targetId: 'gamora', relation: 'Sister' },
      { targetId: 'rocket-raccoon', relation: 'Closest ally during the Blip' },
      { targetId: 'james-rhodes', relation: 'Time Heist partner' }
    ],
    accentColor: '#38BDF8',
    monogram: 'NB',
    eraDebut: 'Phase 2 · 2014'
  },
  {
    id: 'mantis',
    imageUrl: '/media/characters/mantis.jpg',
    name: 'Mantis',
    alias: 'Empath',
    statusNote: 'Active · Journeying independently',
    description:
      'Empathic warrior raised by Ego who joined the Guardians, aided the Titan ambush against Thanos, and departed Knowhere to discover her own path alongside the Abilisks.',
    firstAppearance: 'guardians-of-the-galaxy-vol-2',
    appearances: [
      'guardians-of-the-galaxy-vol-2',
      'avengers-infinity-war',
      'avengers-endgame',
      'thor-love-and-thunder',
      'guardians-of-the-galaxy-vol-3'
    ],
    teams: ['Guardians of the Galaxy (Former)'],
    teamCategory: 'Guardians of the Galaxy',
    relatedCharacters: [
      { targetId: 'peter-quill', relation: 'Half-brother' },
      { targetId: 'drax', relation: 'Close friend' }
    ],
    accentColor: '#34D399',
    monogram: 'MA',
    eraDebut: 'Phase 3 · 2017'
  },
  {
    id: 'stephen-strange',
    imageUrl: '/media/characters/stephen-strange.jpg',
    name: 'Dr. Stephen Strange',
    alias: 'Doctor Strange',
    statusNote: 'Active · Investigating Incursions with Clea',
    description:
      'Former neurosurgeon turned Master of the Mystic Arts and keeper of the Time Stone. Strange foresaw the single winning timeline against Thanos and now confronts multiversal incursions.',
    firstAppearance: 'doctor-strange',
    appearances: [
      'doctor-strange',
      'thor-ragnarok',
      'avengers-infinity-war',
      'avengers-endgame',
      'spider-man-no-way-home',
      'doctor-strange-multiverse-of-madness'
    ],
    teams: ['Masters of the Mystic Arts', 'Avengers Ally'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'wong', relation: 'Colleague & Sorcerer Supreme' },
      { targetId: 'peter-parker', relation: 'Ally & Time-Space spell caster' },
      { targetId: 'wanda-maximoff', relation: 'Multiversal rival' },
      { targetId: 'america-chavez', relation: 'Protector & mentor' }
    ],
    accentColor: '#10B981',
    monogram: 'DS',
    eraDebut: 'Phase 3 · 2016'
  },
  {
    id: 'wong',
    imageUrl: '/media/characters/wong.jpg',
    name: 'Wong',
    alias: 'Sorcerer Supreme',
    statusNote: 'Active · Kamar-Taj',
    description:
      'Master of the Mystic Arts who ascended to Sorcerer Supreme during the Blip. Serves as a vital bridge connecting Kamar-Taj, Shang-Chi, Spider-Man, and Earth’s Avengers network.',
    firstAppearance: 'doctor-strange',
    appearances: [
      'doctor-strange',
      'avengers-infinity-war',
      'avengers-endgame',
      'shang-chi',
      'spider-man-no-way-home',
      'doctor-strange-multiverse-of-madness'
    ],
    teams: ['Masters of the Mystic Arts'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'stephen-strange', relation: 'Close ally & predecessor' },
      { targetId: 'shang-chi', relation: 'Ten Rings beacon contact' },
      { targetId: 'america-chavez', relation: 'Kamar-Taj mentor' }
    ],
    accentColor: '#F59E0B',
    monogram: 'WG',
    eraDebut: 'Phase 3 · 2016'
  },
  {
    id: 'tchalla',
    imageUrl: '/media/characters/tchalla.jpg',
    name: 'T’Challa',
    alias: 'Black Panther',
    statusNote: 'Deceased (2024) · Honored King of Wakanda',
    description:
      'Noble king of Wakanda who stood against vengeance in Civil War, opened Wakanda’s Vibranium science to the world, and led Wakanda’s armies against Thanos in Infinity War and Endgame.',
    firstAppearance: 'captain-america-civil-war',
    appearances: [
      'captain-america-civil-war',
      'black-panther',
      'avengers-infinity-war',
      'avengers-endgame'
    ],
    teams: ['Wakanda Royal Family', 'Avengers Ally'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'shuri', relation: 'Younger sister & successor' },
      { targetId: 'okoye', relation: 'General of the Dora Milaje' },
      { targetId: 'bucky-barnes', relation: 'Granted sanctuary in Wakanda' }
    ],
    accentColor: '#A855F7',
    monogram: 'TC',
    eraDebut: 'Phase 3 · 2016'
  },
  {
    id: 'shuri',
    imageUrl: '/media/characters/shuri.jpg',
    name: 'Shuri',
    alias: 'Black Panther',
    statusNote: 'Active · Protector of Wakanda',
    description:
      'Technological prodigy behind Wakanda’s Vibranium advancements. Following the loss of her brother T’Challa and mother Ramonda, Shuri synthesized the Heart-Shaped Herb to become the new Black Panther.',
    firstAppearance: 'black-panther',
    appearances: [
      'black-panther',
      'avengers-infinity-war',
      'avengers-endgame',
      'black-panther-wakanda-forever'
    ],
    teams: ['Wakanda Royal Family', 'Avengers Ally'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'tchalla', relation: 'Older brother' },
      { targetId: 'okoye', relation: 'Dora Milaje protector' },
      { targetId: 'bucky-barnes', relation: 'Restored his mind' }
    ],
    accentColor: '#C084FC',
    monogram: 'SH',
    eraDebut: 'Phase 3 · 2018'
  },
  {
    id: 'yelena-belova',
    imageUrl: '/media/characters/yelena-belova.jpg',
    name: 'Yelena Belova',
    alias: 'Black Widow · New Avengers',
    statusNote: 'Active · Thunderbolts* / New Avengers',
    description:
      'Red Room-trained assassin and surrogate sister to Natasha Romanoff. After liberating mind-controlled Widows and reckoning with Natasha’s death, Yelena unites a volatile squad in Thunderbolts*.',
    firstAppearance: 'black-widow',
    appearances: ['black-widow', 'hawkeye', 'thunderbolts', 'spider-man-brand-new-day'],
    teams: ['Thunderbolts* / New Avengers'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'natasha-romanoff', relation: 'Surrogate sister' },
      { targetId: 'alexei-shostakov', relation: 'Surrogate father' },
      { targetId: 'bucky-barnes', relation: 'Thunderbolts* teammate' },
      { targetId: 'bob-reynolds', relation: 'Trusted anchor for Sentry' }
    ],
    accentColor: '#F87171',
    monogram: 'YB',
    eraDebut: 'Phase 4 · 2021'
  },
  {
    id: 'reed-richards',
    imageUrl: '/media/characters/reed-richards.jpg',
    name: 'Reed Richards',
    alias: 'Mister Fantastic',
    statusNote: 'Active · Earth-828 Fantastic Four Leader',
    description:
      'Brilliant scientist and leader of Earth-828’s Fantastic Four, celebrated in his retro-futuristic world for cosmic exploration before confronting Galactus and crossing into the broader Multiverse Saga.',
    firstAppearance: 'the-fantastic-four-first-steps',
    appearances: ['doctor-strange-multiverse-of-madness', 'the-fantastic-four-first-steps'],
    teams: ['Fantastic Four (Earth-828)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'sue-storm', relation: 'Spouse & co-leader' },
      { targetId: 'johnny-storm', relation: 'Brother-in-law & teammate' },
      { targetId: 'ben-grimm', relation: 'Best friend & teammate' }
    ],
    accentColor: '#38BDF8',
    monogram: 'RR',
    eraDebut: 'Phase 6 · 2025'
  },
  {
    id: 'sue-storm',
    imageUrl: '/media/characters/sue-storm.jpg',
    name: 'Sue Storm',
    alias: 'Invisible Woman',
    statusNote: 'Active · Earth-828 Fantastic Four',
    description:
      'Heart and diplomat of Earth-828’s First Family, balancing public stewardship with formidable force-field and invisibility powers as Galactus threatens her world.',
    firstAppearance: 'the-fantastic-four-first-steps',
    appearances: ['the-fantastic-four-first-steps'],
    teams: ['Fantastic Four (Earth-828)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'reed-richards', relation: 'Husband & teammate' },
      { targetId: 'johnny-storm', relation: 'Younger brother' },
      { targetId: 'ben-grimm', relation: 'Family & teammate' }
    ],
    accentColor: '#60A5FA',
    monogram: 'SS',
    eraDebut: 'Phase 6 · 2025'
  },
  {
    id: 'johnny-storm',
    imageUrl: '/media/characters/johnny-storm.jpg',
    name: 'Johnny Storm',
    alias: 'Human Torch',
    statusNote: 'Active · Earth-828 Fantastic Four',
    description:
      'Daring astronaut and flame-wielding member of the Fantastic Four from Earth-828.',
    firstAppearance: 'the-fantastic-four-first-steps',
    appearances: ['the-fantastic-four-first-steps'],
    teams: ['Fantastic Four (Earth-828)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'sue-storm', relation: 'Older sister' },
      { targetId: 'ben-grimm', relation: 'Teammate & banter rival' }
    ],
    accentColor: '#FB923C',
    monogram: 'JS',
    eraDebut: 'Phase 6 · 2025'
  },
  {
    id: 'ben-grimm',
    imageUrl: '/media/characters/ben-grimm.jpg',
    name: 'Ben Grimm',
    alias: 'The Thing',
    statusNote: 'Active · Earth-828 Fantastic Four',
    description:
      'Resilient pilot and powerhouse of the Fantastic Four whose stone exterior hides deep loyalty to Reed, Sue, and Johnny.',
    firstAppearance: 'the-fantastic-four-first-steps',
    appearances: ['the-fantastic-four-first-steps'],
    teams: ['Fantastic Four (Earth-828)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'reed-richards', relation: 'Lifelong friend' },
      { targetId: 'johnny-storm', relation: 'Teammate' }
    ],
    accentColor: '#F59E0B',
    monogram: 'BG',
    eraDebut: 'Phase 6 · 2025'
  },
  {
    id: 'nick-fury',
    imageUrl: '/media/characters/nick-fury.jpg',
    name: 'Nick Fury',
    alias: 'Former Director of S.H.I.E.L.D.',
    statusNote: 'Active · Overseeing S.A.B.E.R. orbital defense',
    description:
      'Master strategist who conceived the Avengers Initiative after meeting Carol Danvers in 1995 and brought Earth’s Mightiest Heroes together in 2012.',
    firstAppearance: 'iron-man',
    appearances: [
      'iron-man',
      'iron-man-2',
      'thor',
      'captain-america-the-first-avenger',
      'the-avengers',
      'captain-america-the-winter-soldier',
      'avengers-age-of-ultron',
      'avengers-infinity-war',
      'captain-marvel',
      'avengers-endgame',
      'spider-man-far-from-home',
      'the-marvels'
    ],
    teams: ['S.H.I.E.L.D. (Former Director)', 'S.A.B.E.R.'],
    teamCategory: 'Independent',
    relatedCharacters: [
      { targetId: 'carol-danvers', relation: '1995 cosmic partner' },
      { targetId: 'natasha-romanoff', relation: 'Top S.H.I.E.L.D. operative' },
      { targetId: 'steve-rogers', relation: 'Trusted recruit' }
    ],
    accentColor: '#94A3B8',
    monogram: 'NF',
    eraDebut: 'Phase 1 · 2008'
  },
  {
    id: 'loki',
    imageUrl: '/media/characters/loki.jpg',
    name: 'Loki Laufeyson',
    alias: 'God of Mischief · God of Stories',
    statusNote: 'Prime deceased (2018) · Variant holds Multiverse timelines',
    description:
      'Asgardian prince of Frost Giant heritage whose Manhattan invasion forged the original Avengers. After Prime Loki died defending Thor in 2018, a 2012 variant stepped outside time to sustain the Multiverse.',
    firstAppearance: 'thor',
    appearances: [
      'thor',
      'the-avengers',
      'thor-the-dark-world',
      'thor-ragnarok',
      'avengers-infinity-war',
      'avengers-endgame',
      'loki-series'
    ],
    teams: ['Asgard', 'TVA (Variant)'],
    teamCategory: 'Independent',
    relatedCharacters: [
      { targetId: 'thor', relation: 'Adoptive brother' },
      { targetId: 'thanos', relation: 'Chitauri benefactor turned killer' }
    ],
    accentColor: '#10B981',
    monogram: 'LK',
    eraDebut: 'Phase 1 · 2011'
  },
  {
    id: 'shang-chi',
    imageUrl: '/media/characters/shang-chi.jpg',
    name: 'Shang-Chi',
    alias: 'Master of the Ten Rings',
    statusNote: 'Active · Earth-616',
    description:
      'Martial artist who inherited the ancient Ten Rings from his father Wenwu after defending Ta Lo, drawing immediate attention from Wong, Bruce Banner, and Carol Danvers.',
    firstAppearance: 'shang-chi',
    appearances: ['shang-chi'],
    teams: ['Independent / Avengers Network Contact'],
    teamCategory: 'Independent',
    relatedCharacters: [
      { targetId: 'wong', relation: 'Kamar-Taj contact' },
      { targetId: 'bruce-banner', relation: 'Analyzed Ten Rings signal' }
    ],
    accentColor: '#F59E0B',
    monogram: 'SC',
    eraDebut: 'Phase 4 · 2021'
  },
  {
    id: 'wade-wilson',
    imageUrl: '/media/characters/wade-wilson.jpg',
    name: 'Wade Wilson',
    alias: 'Deadpool',
    statusNote: 'Active · Earth-10005',
    description:
      'Self-aware mercenary from Earth-10005 who teamed with a Wolverine variant and resisted TVA pruning to preserve his dying reality.',
    firstAppearance: 'deadpool',
    appearances: ['deadpool', 'deadpool-2', 'deadpool-and-wolverine'],
    teams: ['Earth-10005'],
    teamCategory: 'Independent',
    relatedCharacters: [{ targetId: 'logan', relation: 'Reluctant Void & Earth-10005 partner' }],
    accentColor: '#DC2626',
    monogram: 'WW',
    eraDebut: 'Fox X-Men · 2016'
  },
  {
    id: 'logan',
    imageUrl: '/media/characters/logan.jpg',
    name: 'Logan',
    alias: 'Wolverine',
    statusNote: 'Earth-10005 Prime deceased (2029) · Variant active',
    description:
      'Haunted mutant armed with adamantium claws whose 2029 death served as Earth-10005’s Anchor Being tragedy until a Wolverine variant helped Wade Wilson stop Cassandra Nova.',
    firstAppearance: 'x-men-2000',
    appearances: [
      'x-men-2000',
      'x2',
      'x-men-the-last-stand',
      'x-men-days-of-future-past',
      'logan-film',
      'deadpool-and-wolverine'
    ],
    teams: ['X-Men (Earth-10005)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'wade-wilson', relation: 'Partner' },
      { targetId: 'charles-xavier', relation: 'Mentor & father figure' },
      { targetId: 'erik-lehnsherr', relation: 'Rival & reluctant ally' },
      { targetId: 'scott-summers', relation: 'X-Men teammate' }
    ],
    accentColor: '#FACC15',
    monogram: 'LG',
    eraDebut: 'Fox X-Men · 2000'
  },
  {
    id: 'charles-xavier',
    imageUrl: '/media/characters/charles-xavier.jpg',
    name: 'Charles Xavier',
    alias: 'Professor X',
    statusNote: 'Earth-10005 Leader · Confirmed for Avengers: Doomsday',
    description:
      'Telepathic founder of Xavier’s School for Gifted Youngsters who champions mutant-human coexistence and leads the X-Men across timelines.',
    firstAppearance: 'x-men-2000',
    appearances: ['x-men-2000', 'x2', 'x-men-the-last-stand', 'x-men-days-of-future-past', 'logan-film'],
    teams: ['X-Men (Earth-10005)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'erik-lehnsherr', relation: 'Oldest friend & ideological foil' },
      { targetId: 'logan', relation: 'Trusted protector' },
      { targetId: 'scott-summers', relation: 'First student & field leader' },
      { targetId: 'hank-mccoy', relation: 'Colleague & confidant' }
    ],
    accentColor: '#38BDF8',
    monogram: 'CX',
    eraDebut: 'Fox X-Men · 2000'
  },
  {
    id: 'erik-lehnsherr',
    imageUrl: '/media/characters/erik-lehnsherr.jpg',
    name: 'Erik Lehnsherr',
    alias: 'Magneto',
    statusNote: 'Earth-10005 · Confirmed for Avengers: Doomsday',
    description:
      'Holocaust survivor and master of magnetism who oscillates between Xavier’s fiercest adversary and his indispensable ally against existential mutant threats.',
    firstAppearance: 'x-men-2000',
    appearances: ['x-men-2000', 'x2', 'x-men-the-last-stand', 'x-men-days-of-future-past'],
    teams: ['Brotherhood of Mutants', 'X-Men Ally (Earth-10005)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'charles-xavier', relation: 'Lifelong friend & ideological rival' },
      { targetId: 'mystique', relation: 'Longtime lieutenant' },
      { targetId: 'logan', relation: 'Formidable rival' }
    ],
    accentColor: '#A855F7',
    monogram: 'EL',
    eraDebut: 'Fox X-Men · 2000'
  },
  {
    id: 'hank-mccoy',
    imageUrl: '/media/characters/hank-mccoy.jpg',
    name: 'Hank McCoy',
    alias: 'Beast',
    statusNote: 'Alternate Reality X-Men · Confirmed for Avengers: Doomsday',
    description:
      'Brilliant biochemist and diplomat of the X-Men whose blue-furred physique conceals razor-sharp intellect; examined Monica Rambeau after her multiversal rift in The Marvels.',
    firstAppearance: 'x-men-the-last-stand',
    appearances: ['x-men-the-last-stand', 'x-men-days-of-future-past'],
    teams: ['X-Men (Alternate Reality)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'charles-xavier', relation: 'X-Men founder & mentor' },
      { targetId: 'monica-rambeau', relation: 'Tended her after space-time rift' },
      { targetId: 'scott-summers', relation: 'X-Men teammate' }
    ],
    accentColor: '#2563EB',
    monogram: 'HM',
    eraDebut: 'Fox X-Men · 2006'
  },
  {
    id: 'scott-summers',
    imageUrl: '/media/characters/scott-summers.jpg',
    name: 'Scott Summers',
    alias: 'Cyclops',
    statusNote: 'Earth-10005 Field Leader · Confirmed for Avengers: Doomsday',
    description:
      'Disciplined strategist and field commander of the X-Men wielding optic concussive blasts through ruby-quartz lenses.',
    firstAppearance: 'x-men-2000',
    appearances: ['x-men-2000', 'x2', 'x-men-days-of-future-past'],
    teams: ['X-Men (Earth-10005)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'charles-xavier', relation: 'Mentor & father figure' },
      { targetId: 'logan', relation: 'Teammate & rival' },
      { targetId: 'hank-mccoy', relation: 'X-Men teammate' }
    ],
    accentColor: '#EF4444',
    monogram: 'SS',
    eraDebut: 'Fox X-Men · 2000'
  },
  {
    id: 'kurt-wagner',
    imageUrl: '/media/characters/kurt-wagner.jpg',
    name: 'Kurt Wagner',
    alias: 'Nightcrawler',
    statusNote: 'Earth-10005 · Confirmed for Avengers: Doomsday',
    description:
      'Devout, acrobatic teleporting mutant recruited by the X-Men during the Alkali Lake crisis.',
    firstAppearance: 'x2',
    appearances: ['x2'],
    teams: ['X-Men (Earth-10005)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'charles-xavier', relation: 'X-Men leader' },
      { targetId: 'logan', relation: 'Alkali Lake comrade' }
    ],
    accentColor: '#6366F1',
    monogram: 'KW',
    eraDebut: 'Fox X-Men · 2003'
  },
  {
    id: 'mystique',
    imageUrl: '/media/characters/mystique.jpg',
    name: 'Raven Darkhölme',
    alias: 'Mystique',
    statusNote: 'Earth-10005 · Confirmed for Avengers: Doomsday',
    description:
      'Shape-shifting mutant operative whose 1973 choices became the fulcrum of Earth-10005’s Sentinel crisis and timeline reset.',
    firstAppearance: 'x-men-2000',
    appearances: ['x-men-2000', 'x2', 'x-men-days-of-future-past'],
    teams: ['Brotherhood of Mutants', 'X-Men (Alternate Timeline)'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'erik-lehnsherr', relation: 'Brotherhood ally' },
      { targetId: 'charles-xavier', relation: 'Adoptive sister in 1973 timeline' }
    ],
    accentColor: '#3B82F6',
    monogram: 'RD',
    eraDebut: 'Fox X-Men · 2000'
  },
  {
    id: 'monica-rambeau',
    imageUrl: '/media/characters/monica-rambeau.jpg',
    name: 'Monica Rambeau',
    alias: 'Photon',
    statusNote: 'Stranded in Alternate X-Men Reality (The Marvels)',
    description:
      'S.A.B.E.R. astronaut who gained electromagnetic sight and phasing powers inside Wanda’s Westview Hex before sealing a multiversal tear that stranded her alongside Beast.',
    firstAppearance: 'captain-marvel',
    appearances: ['captain-marvel', 'wandavision', 'the-marvels'],
    teams: ['S.A.B.E.R.', 'The Marvels'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'carol-danvers', relation: 'Surrogate aunt & teammate' },
      { targetId: 'kamala-khan', relation: 'Light-entangled partner' },
      { targetId: 'hank-mccoy', relation: 'Met in alternate X-Men reality' }
    ],
    accentColor: '#38BDF8',
    monogram: 'MR',
    eraDebut: 'Phase 3 · 2019'
  },
  {
    id: 'kamala-khan',
    imageUrl: '/media/characters/kamala-khan.jpg',
    name: 'Kamala Khan',
    alias: 'Ms. Marvel',
    statusNote: 'Active · Recruiting young heroes on Earth-616',
    description:
      'Jersey City teen hero wielding hard-light Noor powers unlocked by a Quantum Band, uniting with Carol Danvers and Monica Rambeau in The Marvels.',
    firstAppearance: 'ms-marvel',
    appearances: ['ms-marvel', 'the-marvels'],
    teams: ['The Marvels'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'carol-danvers', relation: 'Idol & teammate' },
      { targetId: 'monica-rambeau', relation: 'The Marvels teammate' }
    ],
    accentColor: '#FACC15',
    monogram: 'KK',
    eraDebut: 'Phase 4 · 2022'
  },
  {
    id: 'john-walker',
    imageUrl: '/media/characters/john-walker.jpg',
    name: 'John Walker',
    alias: 'U.S. Agent',
    statusNote: 'Active · New Avengers (Thunderbolts*)',
    description:
      'Decorated soldier briefly named the government’s replacement Captain America before taking Super-Soldier serum and joining Valentina’s Thunderbolts* / New Avengers.',
    firstAppearance: 'falcon-and-winter-soldier',
    appearances: ['falcon-and-winter-soldier', 'thunderbolts'],
    teams: ['Thunderbolts* / New Avengers'],
    teamCategory: 'Other Teams',
    relatedCharacters: [
      { targetId: 'sam-wilson', relation: 'Former shield rival' },
      { targetId: 'bucky-barnes', relation: 'Thunderbolts* teammate' },
      { targetId: 'yelena-belova', relation: 'Thunderbolts* teammate' }
    ],
    accentColor: '#DC2626',
    monogram: 'JW',
    eraDebut: 'Phase 4 · 2021'
  },
  {
    id: 'thanos',
    imageUrl: '/media/characters/thanos.jpg',
    name: 'Thanos',
    alias: 'The Mad Titan',
    statusNote: 'Deceased (2018 & 2023)',
    description:
      'Titan warlord obsessed with halving universal life to prevent resource collapse. Gathering all six Infinity Stones, he triggered the Decimation before being defeated by the Avengers in Endgame.',
    firstAppearance: 'the-avengers',
    appearances: [
      'guardians-of-the-galaxy',
      'avengers-infinity-war',
      'avengers-endgame'
    ],
    teams: ['Black Order (Leader)'],
    teamCategory: 'Independent',
    relatedCharacters: [
      { targetId: 'gamora', relation: 'Adoptive daughter' },
      { targetId: 'nebula', relation: 'Adoptive daughter' },
      { targetId: 'tony-stark', relation: 'Ultimate nemesis' }
    ],
    accentColor: '#A855F7',
    monogram: 'TH',
    eraDebut: 'Phase 1 · 2012 (Cameo)'
  }
];

export const CHARACTER_DISPLAY_FALLBACKS: Record<string, string> = {
  'pepper-potts': 'Pepper Potts',
  'thaddeus-ross': 'Thaddeus Ross / Red Hulk',
  'peggy-carter': 'Peggy Carter',
  'okoye': 'Okoye',
  'valkyrie': 'Valkyrie',
  'ava-starr': 'Ava Starr / Ghost',
  'alexei-shostakov': 'Alexei Shostakov / Red Guardian',
  'sersi': 'Sersi',
  'ikaris': 'Ikaris',
  'america-chavez': 'America Chavez',
  'bob-reynolds': 'Bob Reynolds / Sentry',
  'marc-spector': 'Marc Spector / Moon Knight',
  'jennifer-walters': 'Jennifer Walters / She-Hulk',
  'matt-murdock': 'Matt Murdock / Daredevil',
  'maya-lopez': 'Maya Lopez / Echo',
  'agatha-harkness': 'Agatha Harkness',
  'riri-williams': 'Riri Williams / Ironheart',
  'simon-williams': 'Simon Williams / Wonder Man',
  'kate-bishop': 'Kate Bishop / Hawkeye',
  'jack-russell': 'Jack Russell / Werewolf by Night',
  'miles-morales': 'Miles Morales / Spider-Man',
  'gwen-stacy': 'Gwen Stacy',
  'eddie-brock': 'Eddie Brock / Venom',
  'michael-morbius': 'Dr. Michael Morbius',
  'cassandra-webb': 'Cassandra Webb / Madame Web',
  'sergei-kravinoff': 'Sergei Kravinoff / Kraven',
  'jean-grey': 'Jean Grey'
};
