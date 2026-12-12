import type { QuizQuestion } from './types';

export const MCU_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'Movie Order',
    difficulty: 'Recruit',
    question: 'Which MCU theatrical film takes place FIRST in the main Earth-616 chronological timeline?',
    options: [
      'Iron Man (2008)',
      'Captain America: The First Avenger (2011)',
      'Captain Marvel (2019)',
      'Thor (2011)'
    ],
    correctIndex: 1,
    explanation:
      'Captain America: The First Avenger unfolds primarily during World War II (1942–1945), making it the earliest Earth-616 film chronologically.'
  },
  {
    id: 'q2',
    category: 'Movie Order',
    difficulty: 'Agent',
    question: 'Where does Black Widow (2021) fit into the in-universe chronological timeline?',
    options: [
      'Immediately after Avengers: Endgame',
      'Before Iron Man 2',
      'Between Captain America: Civil War and Avengers: Infinity War',
      'Right after Shang-Chi and the Legend of the Ten Rings'
    ],
    correctIndex: 2,
    explanation:
      'Although released in Phase 4 (2021), Natasha Romanoff’s solo film takes place in 2016 while she is a fugitive after Civil War.'
  },
  {
    id: 'q3',
    category: 'Infinity Stones',
    difficulty: 'Recruit',
    question: 'Which Infinity Stone was housed inside Loki’s Chitauri Scepter and later embedded in Vision?',
    options: ['Space Stone', 'Mind Stone', 'Reality Stone', 'Time Stone'],
    correctIndex: 1,
    explanation:
      'The yellow Mind Stone powered Loki’s Scepter in The Avengers before Tony Stark and Bruce Banner used it in Vision’s creation.'
  },
  {
    id: 'q4',
    category: 'Infinity Stones',
    difficulty: 'Agent',
    question: 'In which film did Malekith attempt to unleash the Reality Stone (the Aether) during the Convergence?',
    options: [
      'Thor',
      'Thor: The Dark World',
      'Guardians of the Galaxy',
      'Doctor Strange'
    ],
    correctIndex: 1,
    explanation:
      'Thor: The Dark World (2013) introduced the Aether, later confirmed by the Collector to be the Reality Stone.'
  },
  {
    id: 'q5',
    category: 'Avengers History',
    difficulty: 'Recruit',
    question: 'What inspired Nick Fury to name the team "The Avengers Initiative"?',
    options: [
      'Howard Stark’s World War II notebook',
      'Carol Danvers’ U.S. Air Force callsign ("Avenger")',
      'An Asgardian prophecy on Mjolnir',
      'A S.H.I.E.L.D. protocol written by Peggy Carter'
    ],
    correctIndex: 1,
    explanation:
      'In Captain Marvel (set in 1995), Nick Fury spots "Carol ‘Avenger’ Danvers" painted on her jet and renames his Protector Initiative.'
  },
  {
    id: 'q6',
    category: 'Story Events',
    difficulty: 'Agent',
    question: 'Which artifact discovered in the Indian Ocean sparked a global race for Adamantium in Captain America: Brave New World?',
    options: [
      'The sunken Wakandan ship',
      'The petrified Celestial Tiamut from Eternals',
      'Fragments of Sokovia’s vibranium core',
      'An Earth-828 Fantastic Four probe'
    ],
    correctIndex: 1,
    explanation:
      'The massive petrified Celestial Tiamut from Eternals (2021) became the source of Adamantium contested in Brave New World (2025).'
  },
  {
    id: 'q7',
    category: 'Character Appearances',
    difficulty: 'Recruit',
    question: 'In which MCU movie did Tom Holland’s Peter Parker (Spider-Man) make his first appearance?',
    options: [
      'Spider-Man: Homecoming',
      'Avengers: Age of Ultron',
      'Captain America: Civil War',
      'Iron Man 3'
    ],
    correctIndex: 2,
    explanation:
      'Tony Stark recruited Peter Parker in Queens to fight at the Leipzig Airport clash in Captain America: Civil War (2016).'
  },
  {
    id: 'q8',
    category: 'Avengers History',
    difficulty: 'Agent',
    question: 'Who formed the five-year Blip Avengers communications team alongside Natasha Romanoff in Endgame?',
    options: [
      'Rocket, Nebula, Okoye, War Machine, and Captain Marvel',
      'Doctor Strange, Star-Lord, Wong, and Shuri',
      'Sam Wilson, Bucky Barnes, Wanda Maximoff, and Vision',
      'Yelena Belova, Red Guardian, Ghost, and U.S. Agent'
    ],
    correctIndex: 0,
    explanation:
      'Between 2018 and 2023, Natasha led field check-ins with Rocket, Nebula, Okoye, James Rhodes, and Carol Danvers.'
  },
  {
    id: 'q9',
    category: 'Movie Order',
    difficulty: 'Archivist',
    question: 'Which film concludes the Infinity Saga in theatrical release order despite taking place after Endgame?',
    options: [
      'Avengers: Endgame',
      'Spider-Man: Far From Home',
      'Black Widow',
      'Captain Marvel'
    ],
    correctIndex: 1,
    explanation:
      'Spider-Man: Far From Home (July 2019) was the 23rd and final film of Phase 3 and the Infinity Saga.'
  },
  {
    id: 'q10',
    category: 'Story Events',
    difficulty: 'Agent',
    question: 'Whose sacrifice during the 2023 Time Heist unlocked the Soul Stone on Vormir?',
    options: ['Clint Barton', 'Gamora', 'Natasha Romanoff', 'Nebula'],
    correctIndex: 2,
    explanation:
      'Natasha Romanoff sacrificed herself on Vormir in Avengers: Endgame so Clint Barton could return with the Soul Stone.'
  },
  {
    id: 'q11',
    category: 'Character Appearances',
    difficulty: 'Archivist',
    question: 'In which alternate reality is The Fantastic Four: First Steps (2025) set?',
    options: ['Earth-616', 'Earth-838', 'Earth-828', 'Earth-10005'],
    correctIndex: 2,
    explanation:
      'The Fantastic Four: First Steps takes place in a retro-futuristic 1960s universe designated Earth-828.'
  },
  {
    id: 'q12',
    category: 'Story Events',
    difficulty: 'Archivist',
    question: 'Which villain is Robert Downey Jr. officially confirmed to portray in Avengers: Doomsday (2026)?',
    options: [
      'Superior Iron Man',
      'Victor von Doom / Doctor Doom',
      'Kang Prime',
      'Ultron Supreme'
    ],
    correctIndex: 1,
    explanation:
      'Marvel Studios confirmed Robert Downey Jr. is returning specifically as Victor von Doom / Doctor Doom, directed by the Russo Brothers.'
  }
];
