export type SagaName = 'Infinity Saga' | 'Multiverse Saga' | 'Legacy Multiverse';

export type ContinuityGroup = 'mcu-film' | 'mcu-series' | 'sony-marvel' | 'fox-xmen';

export type PhaseNumber = 1 | 2 | 3 | 4 | 5 | 6;

export type MediaType = 'movie' | 'series' | 'special';

export type ChronologyStatus = 'confirmed' | 'multiversal' | 'approximate';

export type ArtworkMotif =
  | 'arc-reactor'
  | 'gamma-core'
  | 'dual-armor'
  | 'bifrost'
  | 'vibranium-shield'
  | 'stark-tower'
  | 'extremis'
  | 'aether'
  | 'helicarrier'
  | 'orb-galaxy'
  | 'ultron-nexus'
  | 'pym-particles'
  | 'fractured-shield'
  | 'sanctum-mandala'
  | 'cassette-star'
  | 'web-crest'
  | 'thunder-crown'
  | 'panther-claw'
  | 'infinity-gauntlet'
  | 'quantum-tunnel'
  | 'star-emblem'
  | 'temporal-mobius'
  | 'glass-mask'
  | 'hourglass'
  | 'ten-rings'
  | 'celestial-glyph'
  | 'multiverse-web'
  | 'scarlet-prism'
  | 'stormbreaker'
  | 'wakanda-sun'
  | 'quantum-citadel'
  | 'rocket-crest'
  | 'bangle-light'
  | 'void-blades'
  | 'adamantium-wing'
  | 'asterisk-squad'
  | 'retro-orbit'
  | 'spider-dawn'
  | 'doom-monolith';

export interface StoryConnection {
  targetMovieId: string;
  label: string;
  description: string;
}

export interface MovieArtwork {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  motif: ArtworkMotif;
  catalogCode: string;
  tagline: string;
}

export interface ArchiveEntry {
  id: string;
  mediaType: MediaType;
  continuity: ContinuityGroup;
  universeLabel: string;
  isCanonicalMcu: boolean;
  title: string;
  releaseDate: string; // ISO YYYY-MM-DD
  releaseYear: number;
  releaseOrder: number;
  chronologicalPosition: number;
  inUniverseYear: string;
  chronologyStatus: ChronologyStatus;
  chronologyNote?: string;
  phase?: PhaseNumber;
  saga: SagaName;
  runtimeMinutes?: number;
  director: string;
  synopsis: string;
  posterUrl: string;
  characters: string[]; // Character IDs
  importantConnections: StoryConnection[];
  keyArtifactOrEvent: string;
  artwork: MovieArtwork;
  episodeCount?: number;
  seasonsLabel?: string;
  platform?: 'Theatrical' | 'Disney+';
}

export type TeamFilterCategory =
  | 'Avengers'
  | 'Guardians of the Galaxy'
  | 'Other Teams'
  | 'Independent';

export interface CharacterRelationship {
  targetId: string;
  relation: string;
}

export interface CharacterProfile {
  id: string;
  name: string;
  alias?: string;
  statusNote: string;
  description: string;
  firstAppearance: string; // Movie ID
  appearances: string[]; // Movie IDs
  teams: string[];
  teamCategory: TeamFilterCategory;
  relatedCharacters: CharacterRelationship[];
  imageUrl: string;
  accentColor: string;
  monogram: string;
  eraDebut: string;
}

export interface AvengersMilestone {
  id: string;
  era: string;
  title: string;
  timeframe: string;
  summary: string;
  whatChanged: string;
  canonStatus: 'Established Canon' | 'Developing Canon';
  movieIds: string[];
  keyCharacters: string[];
  rosterSnapshot: string[];
  timelineConnection: string;
}

export interface InfinityStoneInfo {
  id: string;
  name: string;
  color: string;
  aspect: string;
  firstVessel: string;
  summary: string;
  keyMovies: string[];
}

export interface SagaDetail {
  id: 'infinity' | 'multiverse';
  name: SagaName;
  years: string;
  phases: PhaseNumber[];
  filmCount: number;
  subtitle: string;
  overview: string;
  keyTurningPoints: {
    title: string;
    movieId: string;
    detail: string;
  }[];
  featuredMovieIds: string[];
  keyCharacterIds: string[];
}

export type TheoryCategory =
  | 'Character returns'
  | 'New alliances'
  | 'Villain theories'
  | 'Multiverse theories'
  | 'Story predictions';

export interface DoomsdayTheory {
  id: string;
  author: string;
  title: string;
  description: string;
  category: TheoryCategory;
  votes: number;
  createdAt: string;
  isCommunitySeed?: boolean;
}

export interface QuizQuestion {
  id: string;
  category:
    | 'Movie Order'
    | 'Character Appearances'
    | 'Story Events'
    | 'Infinity Stones'
    | 'Avengers History';
  difficulty: 'Recruit' | 'Agent' | 'Archivist';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
