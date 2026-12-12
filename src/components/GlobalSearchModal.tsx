import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Film, Search, Users, X } from 'lucide-react';
import { ALL_ARCHIVE_ENTRIES, MCU_CHARACTERS } from '../data';
import { CharacterPortrait } from './CharacterPortrait';

interface GlobalSearchModalProps {
  onClose: () => void;
}

export function GlobalSearchModal({ onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const { movieResults, characterResults } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        movieResults: ALL_ARCHIVE_ENTRIES.slice(0, 5),
        characterResults: MCU_CHARACTERS.slice(0, 4)
      };
    }
    return {
      movieResults: ALL_ARCHIVE_ENTRIES.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.saga.toLowerCase().includes(q) ||
          m.universeLabel.toLowerCase().includes(q) ||
          m.inUniverseYear.toLowerCase().includes(q) ||
          String(m.releaseYear).includes(q)
      ).slice(0, 7),
      characterResults: MCU_CHARACTERS.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.alias && c.alias.toLowerCase().includes(q)) ||
          c.teams.some((t) => t.toLowerCase().includes(q))
      ).slice(0, 6)
    };
  }, [query]);

  const handleSelectMovie = (id: string) => {
    onClose();
    navigate(`/timeline?scope=all&movie=${id}`);
  };

  const handleSelectCharacter = (id: string) => {
    onClose();
    navigate(`/characters?hero=${id}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-16 backdrop-blur-xl sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global Archive Search"
    >
      <div
        data-lenis-prevent
        className="archive-panel w-full max-w-2xl overflow-hidden rounded-2xl border border-white/[0.14]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search MCU films, Disney+ series, Sony Spider-Man, X-Men, or heroes..."
            className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none sm:text-base"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div data-lenis-prevent className="max-h-[65vh] overflow-y-auto p-4 space-y-6">
          {/* Titles */}
          <div>
            <div className="mb-2 flex items-center justify-between text-[11px] font-medium tracking-[0.14em] text-zinc-400 uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Film className="h-3.5 w-3.5 text-[#E11D48]" /> Films & Series ({movieResults.length})
              </span>
              {!query && <span className="font-mono-code text-[10px] text-zinc-500">Featured</span>}
            </div>
            {movieResults.length === 0 ? (
              <p className="py-2 text-xs text-zinc-500">No matching films or series found.</p>
            ) : (
              <div className="grid gap-1.5">
                {movieResults.map((movie) => (
                  <button
                    key={movie.id}
                    type="button"
                    onClick={() => handleSelectMovie(movie.id)}
                    className="flex w-full items-center justify-between rounded-xl border border-transparent bg-white/[0.02] px-3 py-2 text-left transition hover:border-white/[0.1] hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="h-11 w-8 rounded object-cover border border-white/10"
                      />
                      <div>
                        <p className="text-sm font-medium text-white">{movie.title}</p>
                        <p className="font-mono-code text-[11px] text-zinc-400">
                          {movie.releaseYear} · {movie.universeLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-zinc-500" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Characters */}
          <div>
            <div className="mb-2 flex items-center justify-between text-[11px] font-medium tracking-[0.14em] text-zinc-400 uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-[#E11D48]" /> Characters ({characterResults.length})
              </span>
              {!query && <span className="font-mono-code text-[10px] text-zinc-500">Key Profiles</span>}
            </div>
            {characterResults.length === 0 ? (
              <p className="py-2 text-xs text-zinc-500">No matching characters found.</p>
            ) : (
              <div className="grid gap-1.5">
                {characterResults.map((char) => (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => handleSelectCharacter(char.id)}
                    className="flex w-full items-center justify-between rounded-xl border border-transparent bg-white/[0.02] px-3 py-2 text-left transition hover:border-white/[0.1] hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-3">
                      <CharacterPortrait
                        name={char.name}
                        imageUrl={char.imageUrl}
                        monogram={char.monogram}
                        accentColor={char.accentColor}
                        size="xs"
                      />
                      <div>
                        <p className="text-sm font-medium text-white">
                          {char.name}{' '}
                          {char.alias && (
                            <span className="text-xs font-normal text-zinc-400">· {char.alias}</span>
                          )}
                        </p>
                        <p className="text-[11px] text-zinc-400">{char.teams[0]}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-zinc-500" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] bg-black/60 px-4 py-2 text-[11px] text-zinc-500">
          <span>Press ESC to close</span>
          <span className="font-mono-code">
            {ALL_ARCHIVE_ENTRIES.length} Entries · {MCU_CHARACTERS.length} Profiles
          </span>
        </div>
      </div>
    </div>
  );
}
