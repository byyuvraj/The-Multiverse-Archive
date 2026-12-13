import { MCU_MOVIES } from './movies';
import { MCU_SERIES, SONY_MARVEL_MOVIES, FOX_XMEN_MOVIES } from './seriesAndAdjacent';
import { MCU_CHARACTERS, CHARACTER_DISPLAY_FALLBACKS } from './characters';
import { DOOMSDAY_CONTEXT_MOVIES } from './doomsday';
import type { ArchiveEntry, CharacterProfile } from './types';

export * from './types';
export * from './movies';
export * from './seriesAndAdjacent';
export * from './characters';
export * from './avengersEvolution';
export * from './sagas';
export * from './doomsday';
export * from './quiz';

export const ALL_ARCHIVE_ENTRIES: ArchiveEntry[] = [
  ...MCU_MOVIES,
  ...MCU_SERIES,
  ...SONY_MARVEL_MOVIES,
  ...FOX_XMEN_MOVIES
];

export const DOOMSDAY_WATCH_IDS = new Set(DOOMSDAY_CONTEXT_MOVIES.map((item) => item.movieId));

const entryMap = new Map<string, ArchiveEntry>(ALL_ARCHIVE_ENTRIES.map((m) => [m.id, m]));
const characterMap = new Map<string, CharacterProfile>(MCU_CHARACTERS.map((c) => [c.id, c]));

export function getMovieById(id: string): ArchiveEntry | undefined {
  return entryMap.get(id);
}

export function getCharacterById(id: string): CharacterProfile | undefined {
  return characterMap.get(id);
}

export function getCharacterDisplayName(id: string): string {
  const char = characterMap.get(id);
  if (char) return char.name;
  return CHARACTER_DISPLAY_FALLBACKS[id] ?? id;
}

export type TimelineMode = 'release' | 'chronological';

export type TimelineScope =
  | 'mcu-all'
  | 'doomsday-prep'
  | 'mcu-films'
  | 'mcu-series'
  | 'sony-marvel'
  | 'fox-xmen'
  | 'all';

export function getEntriesByScope(scope: TimelineScope): ArchiveEntry[] {
  switch (scope) {
    case 'mcu-films':
      return MCU_MOVIES;
    case 'mcu-series':
      return MCU_SERIES;
    case 'mcu-all':
      return [...MCU_MOVIES, ...MCU_SERIES];
    case 'doomsday-prep':
      return ALL_ARCHIVE_ENTRIES.filter((entry) => DOOMSDAY_WATCH_IDS.has(entry.id));
    case 'sony-marvel':
      return SONY_MARVEL_MOVIES;
    case 'fox-xmen':
      return FOX_XMEN_MOVIES;
    case 'all':
      return ALL_ARCHIVE_ENTRIES;
  }
}

export function getMoviesSorted(
  mode: TimelineMode,
  scope: TimelineScope = 'mcu-films'
): ArchiveEntry[] {
  const list = [...getEntriesByScope(scope)];
  if (mode === 'release') {
    return list.sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
  }
  const continuityWeight: Record<ArchiveEntry['continuity'], number> = {
    'mcu-film': 0,
    'mcu-series': 0,
    'sony-marvel': 1000,
    'fox-xmen': 2000
  };
  return list.sort((a, b) => {
    const wa = continuityWeight[a.continuity] + a.chronologicalPosition;
    const wb = continuityWeight[b.continuity] + b.chronologicalPosition;
    return wa - wb;
  });
}

export function formatReleaseDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  });
}
