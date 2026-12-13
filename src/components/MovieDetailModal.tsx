import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Film,
  GitMerge,
  Sparkles,
  Tv,
  Users,
  X
} from 'lucide-react';
import {
  type ArchiveEntry,
  DOOMSDAY_CONTEXT_MOVIES,
  type TimelineMode,
  type TimelineScope,
  formatReleaseDate,
  getCharacterById,
  getCharacterDisplayName,
  getMovieById,
  getMoviesSorted
} from '../data';
import { PosterArtwork } from './PosterArtwork';
import { CharacterPortrait } from './CharacterPortrait';
import { useLenisScroll } from './lenisContext';

interface MovieDetailModalProps {
  movie: ArchiveEntry | null;
  mode: TimelineMode;
  scope?: TimelineScope;
  onClose: () => void;
  onSelectMovie: (movieId: string) => void;
}

export function MovieDetailModal({
  movie,
  mode,
  scope = 'mcu-all',
  onClose,
  onSelectMovie
}: MovieDetailModalProps) {
  const { pauseScroll, resumeScroll } = useLenisScroll();

  useEffect(() => {
    if (!movie) return;
    pauseScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      resumeScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [movie, onClose, pauseScroll, resumeScroll]);

  if (!movie) return null;

  const sorted = getMoviesSorted(mode, scope);
  const currentIndex = sorted.findIndex((m) => m.id === movie.id);
  const prevMovie = currentIndex > 0 ? sorted[currentIndex - 1] : null;
  const nextMovie = currentIndex >= 0 && currentIndex < sorted.length - 1 ? sorted[currentIndex + 1] : null;
  const doomsdayNote = DOOMSDAY_CONTEXT_MOVIES.find((item) => item.movieId === movie.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-2xl sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${movie.title} archive details`}
    >
      <div
        data-lenis-prevent
        className="archive-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/[0.12]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Atmospheric Blurred Poster Backdrop */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 overflow-hidden rounded-t-3xl opacity-35">
          <img
            src={movie.posterUrl}
            alt=""
            className="h-full w-full scale-125 object-cover blur-3xl"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-[#09090b]/80 to-[#09090b]" />
        </div>

        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-black/75 px-5 py-3.5 backdrop-blur-2xl">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="font-mono-code rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-semibold text-white">
              {movie.artwork.catalogCode}
            </span>
            <span className="font-mono-code text-zinc-400">{movie.universeLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 bg-white/5 p-1.5 text-zinc-300 transition hover:bg-white/15 hover:text-white"
            aria-label="Close movie details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative z-10 p-5 sm:p-8 space-y-8">
          {/* Header Grid */}
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <PosterArtwork
                title={movie.title}
                posterUrl={movie.posterUrl}
                artwork={movie.artwork}
                releaseYear={movie.releaseYear}
                size="lg"
                minimal
                className="mx-auto max-w-[260px] shadow-[0_32px_80px_rgba(0,0,0,0.9)]"
              />
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                    movie.isCanonicalMcu
                      ? 'border-white/12 bg-white/[0.06] text-zinc-200'
                      : 'border-amber-500/35 bg-amber-500/10 text-amber-300'
                  }`}
                >
                  {movie.isCanonicalMcu ? movie.saga : 'Non-MCU Legacy Continuity'}
                </span>
                {movie.phase && (
                  <span className="rounded-full border border-[#E11D48]/35 bg-[#E11D48]/15 px-3 py-1 text-[11px] font-medium text-rose-300">
                    Phase {movie.phase}
                  </span>
                )}
                <span className="font-mono-code rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[11px] text-sky-300">
                  Story: {movie.inUniverseYear}
                </span>
              </div>

              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {movie.title}
              </h2>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                  {formatReleaseDate(movie.releaseDate)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Film className="h-3.5 w-3.5 text-zinc-400" />
                  {movie.director}
                </span>
                {movie.runtimeMinutes && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-zinc-400" />
                    {movie.runtimeMinutes} min
                  </span>
                )}
                {movie.seasonsLabel && (
                  <span className="inline-flex items-center gap-1.5">
                    <Tv className="h-3.5 w-3.5 text-sky-400" />
                    {movie.seasonsLabel}
                  </span>
                )}
              </div>

              {movie.chronologyNote && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <div>
                    <span className="font-semibold uppercase tracking-wider">
                      {movie.chronologyStatus === 'multiversal'
                        ? 'Continuity & Multiverse Note: '
                        : 'Timeline Note: '}
                    </span>
                    {movie.chronologyNote}
                  </div>
                </div>
              )}

              <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                {movie.synopsis}
              </p>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <p className="font-mono-code text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                  Key Artifact / Turning Point
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium text-white">
                  <Sparkles className="h-4 w-4 text-[#E11D48]" />
                  {movie.keyArtifactOrEvent}
                </p>
              </div>

              {doomsdayNote && (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                  <p className="font-mono-code text-[10px] tracking-[0.16em] text-emerald-300 uppercase">
                    Road to Avengers: Doomsday · Essential Watch
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-emerald-100 sm:text-sm">
                    {doomsdayNote.whyItMatters}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Characters with Real Portraits */}
          {movie.characters.length > 0 && (
            <div className="space-y-3 border-t border-white/[0.08] pt-6">
              <h3 className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-zinc-400 uppercase">
                <Users className="h-4 w-4 text-[#E11D48]" />
                Main Characters Featured
              </h3>
              <div className="flex flex-wrap gap-2">
                {movie.characters.map((charId) => {
                  const profile = getCharacterById(charId);
                  const label = getCharacterDisplayName(charId);
                  if (profile) {
                    return (
                      <Link
                        key={charId}
                        to={`/characters?hero=${charId}`}
                        onClick={onClose}
                        className="group inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] py-1 pr-3.5 pl-1 text-xs font-medium text-zinc-100 transition hover:border-white/30 hover:bg-white/[0.1]"
                      >
                        <CharacterPortrait
                          name={profile.name}
                          imageUrl={profile.imageUrl}
                          monogram={profile.monogram}
                          accentColor={profile.accentColor}
                          size="xs"
                          className="!h-6 !w-6"
                        />
                        <span>{label}</span>
                      </Link>
                    );
                  }
                  return (
                    <span
                      key={charId}
                      className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs text-zinc-400"
                    >
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Important Story Connections */}
          {movie.importantConnections.length > 0 && (
            <div className="space-y-3 border-t border-white/[0.08] pt-6">
              <h3 className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-zinc-400 uppercase">
                <GitMerge className="h-4 w-4 text-[#E11D48]" />
                Important Story Connections
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {movie.importantConnections.map((conn) => {
                  const target = getMovieById(conn.targetMovieId);
                  if (!target) return null;
                  return (
                    <button
                      key={`${movie.id}-${conn.targetMovieId}`}
                      type="button"
                      onClick={() => onSelectMovie(target.id)}
                      className="group flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 text-left transition hover:border-white/25 hover:bg-white/[0.07]"
                    >
                      <img
                        src={target.posterUrl}
                        alt={target.title}
                        className="h-16 w-11 shrink-0 rounded-lg object-cover border border-white/10"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-code text-[10px] font-semibold tracking-wider text-rose-300 uppercase">
                            {conn.label}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:text-white" />
                        </div>
                        <p className="mt-0.5 truncate font-display text-sm font-semibold text-white">
                          {target.title} ({target.releaseYear})
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                          {conn.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Timeline Prev / Next */}
          <div className="grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
            {prevMovie ? (
              <button
                type="button"
                onClick={() => onSelectMovie(prevMovie.id)}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 text-left transition hover:border-white/25 hover:bg-white/[0.06]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-zinc-400" />
                <div className="min-w-0">
                  <p className="font-mono-code text-[10px] text-zinc-500 uppercase">
                    Previous ({mode === 'release' ? 'Release' : 'Chrono'})
                  </p>
                  <p className="truncate text-sm font-semibold text-white">{prevMovie.title}</p>
                </div>
              </button>
            ) : (
              <div className="rounded-2xl border border-white/[0.05] bg-white/[0.01] p-3.5 text-xs text-zinc-600">
                Start of Active Timeline View
              </div>
            )}

            {nextMovie ? (
              <button
                type="button"
                onClick={() => onSelectMovie(nextMovie.id)}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 text-right transition hover:border-white/25 hover:bg-white/[0.06]"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-mono-code text-[10px] text-zinc-500 uppercase">
                    Next ({mode === 'release' ? 'Release' : 'Chrono'})
                  </p>
                  <p className="truncate text-sm font-semibold text-white">{nextMovie.title}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400" />
              </button>
            ) : (
              <div className="rounded-2xl border border-white/[0.05] bg-white/[0.01] p-3.5 text-right text-xs text-zinc-600">
                Latest Entry in Active Timeline View
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
