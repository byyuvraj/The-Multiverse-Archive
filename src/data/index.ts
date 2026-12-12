import { MCU_MOVIES } from './movies';
import { MCU_CHARACTERS, CHARACTER_DISPLAY_FALLBACKS } from './characters';
import type { ArchiveEntry, CharacterProfile } from './types';

export * from './types';
export * from './movies';
export * from './characters';
export * from './avengersEvolution';
export * from './sagas';
export * from './doomsday';
export * from './quiz';

const movieMap = new Map<string, ArchiveEntry>(MCU_MOVIES.map((m) => [m.id, m]));
const characterMap = new Map<string, CharacterProfile>(MCU_CHARACTERS.map((c) => [c.id, c]));

export function getMovieById(id: string): ArchiveEntry | undefined {
  return movieMap.get(id);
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

export function getMoviesSorted(mode: TimelineMode): ArchiveEntry[] {
  return [...MCU_MOVIES].sort((a, b) =>
    mode === 'release'
      ? a.releaseOrder - b.releaseOrder
      : a.chronologicalPosition - b.chronologicalPosition
  );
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
