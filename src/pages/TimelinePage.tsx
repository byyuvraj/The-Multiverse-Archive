import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Clock,
  Filter,
  RotateCcw,
  Search,
  Tv
} from 'lucide-react';
import {
  ALL_ARCHIVE_ENTRIES,
  DOOMSDAY_WATCH_IDS,
  FOX_XMEN_MOVIES,
  MCU_MOVIES,
  MCU_SERIES,
  SONY_MARVEL_MOVIES,
  type PhaseNumber,
  type SagaName,
  type TimelineMode,
  type TimelineScope,
  getCharacterById,
  getCharacterDisplayName,
  getMovieById,
  getMoviesSorted
} from '../data';
import { PosterArtwork } from '../components/PosterArtwork';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { SpotlightCard } from '../components/SpotlightCard';
import { MovieDetailModal } from '../components/MovieDetailModal';

const STORAGE_MODE_KEY = 'avengers-archive-timeline-mode';

const SCOPE_OPTIONS: Array<{ id: TimelineScope; label: string; count: number }> = [
  { id: 'mcu-all', label: 'MCU Films & Series', count: MCU_MOVIES.length + MCU_SERIES.length },
  { id: 'doomsday-prep', label: 'Before Doomsday', count: DOOMSDAY_WATCH_IDS.size },
  { id: 'mcu-films', label: 'MCU Films', count: MCU_MOVIES.length },
  { id: 'mcu-series', label: 'Disney+ Series', count: MCU_SERIES.length },
  { id: 'sony-marvel', label: 'Sony Spider-Man & SSU', count: SONY_MARVEL_MOVIES.length },
  { id: 'fox-xmen', label: 'Fox X-Men', count: FOX_XMEN_MOVIES.length },
  { id: 'all', label: 'All Multiverse', count: ALL_ARCHIVE_ENTRIES.length }
];

const VALID_SCOPES = new Set<TimelineScope>(SCOPE_OPTIONS.map((s) => s.id));

export function TimelinePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mode, setMode] = useState<TimelineMode>(() => {
    const saved = localStorage.getItem(STORAGE_MODE_KEY);
    return saved === 'chronological' ? 'chronological' : 'release';
  });

  const urlScope = searchParams.get('scope') as TimelineScope | null;
  const scope: TimelineScope = urlScope && VALID_SCOPES.has(urlScope) ? urlScope : 'mcu-all';

  const [query, setQuery] = useState('');
  const [sagaFilter, setSagaFilter] = useState<'All' | SagaName>('All');
  const [phaseFilter, setPhaseFilter] = useState<'All' | PhaseNumber>('All');
  const [yearFilter, setYearFilter] = useState<string>('All');

  const selectedMovieId = searchParams.get('movie');
  const selectedMovie = selectedMovieId ? getMovieById(selectedMovieId) ?? null : null;

  useEffect(() => {
    localStorage.setItem(STORAGE_MODE_KEY, mode);
  }, [mode]);

  const setScope = (nextScope: TimelineScope) => {
    const next = new URLSearchParams(searchParams);
    next.set('scope', nextScope);
    setSearchParams(next);
  };

  const scopedBaseEntries = useMemo(() => getMoviesSorted(mode, scope), [mode, scope]);

  const availableYears = useMemo(() => {
    return Array.from(new Set(scopedBaseEntries.map((m) => m.releaseYear))).sort((a, b) => a - b);
  }, [scopedBaseEntries]);

  const filteredMovies = useMemo(() => {
    const q = query.trim().toLowerCase();

    return scopedBaseEntries.filter((movie) => {
      if (sagaFilter !== 'All' && movie.saga !== sagaFilter) return false;
      if (phaseFilter !== 'All' && movie.phase !== phaseFilter) return false;
      if (yearFilter !== 'All' && String(movie.releaseYear) !== yearFilter) return false;
      if (q) {
        const matchesTitle = movie.title.toLowerCase().includes(q);
        const matchesYear = String(movie.releaseYear).includes(q);
        const matchesUniverse = movie.universeLabel.toLowerCase().includes(q);
        const matchesChars = movie.characters.some((c) =>
          getCharacterDisplayName(c).toLowerCase().includes(q)
        );
        if (!matchesTitle && !matchesYear && !matchesUniverse && !matchesChars) return false;
      }
      return true;
    });
  }, [scopedBaseEntries, query, sagaFilter, phaseFilter, yearFilter]);

  const hasActiveFilters =
    query.trim() !== '' || sagaFilter !== 'All' || phaseFilter !== 'All' || yearFilter !== 'All';

  const resetFilters = () => {
    setQuery('');
    setSagaFilter('All');
    setPhaseFilter('All');
    setYearFilter('All');
  };

  const openMovie = (movieId: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('movie', movieId);
    setSearchParams(next);
  };

  const closeMovie = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('movie');
    setSearchParams(next);
  };

  const scopeDescription = (() => {
    switch (scope) {
      case 'doomsday-prep':
        return 'Essential MCU films, Disney+ series, and Fox X-Men movies recommended before watching Avengers: Doomsday.';
      case 'mcu-films':
        return 'Canonical Earth-616 MCU theatrical films from 2008 to 2026.';
      case 'mcu-series':
        return 'Marvel Studios Disney+ series and Special Presentations integrated into Earth-616 and multiverse lore.';
      case 'sony-marvel':
        return 'Non-MCU Sony Pictures Marvel films: Sam Raimi Trilogy, Marc Webb Duology, Spider-Verse, and Sony Spider-Man Universe.';
      case 'fox-xmen':
        return 'Non-MCU 20th Century Fox X-Men films (Earth-10005 original & revised timelines) bridging into Deadpool & Wolverine.';
      case 'all':
        return 'Complete archive spanning MCU films, Disney+ series, Sony Spider-Man/SSU, and Fox X-Men with explicit continuity labels.';
      default:
        return 'Complete Earth-616 Sacred Timeline combining MCU theatrical films and Disney+ series.';
    }
  })();

  return (
    <div className="min-h-screen bg-black pb-28">
      {/* Header & Mode Switcher */}
      <section className="relative border-b border-white/[0.08] bg-[#050507]">
        <div className="vercel-grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="font-mono-code text-[11px] font-medium tracking-[0.2em] text-[#E11D48] uppercase">
                Timeline Explorer · {ALL_ARCHIVE_ENTRIES.length} Total Indexed Entries
              </p>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                The Multiverse Timeline
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {scopeDescription}{' '}
                <span className="text-zinc-300">
                  ({mode === 'release' ? 'Mode A: Release Order' : 'Mode B: Chronological Order'})
                </span>
              </p>
            </div>

            {/* Prominent Apple/Vercel Pill Toggle */}
            <div
              className="inline-flex shrink-0 rounded-full border border-white/[0.12] bg-zinc-950 p-1 backdrop-blur-xl"
              role="group"
              aria-label="Timeline ordering mode"
            >
              <button
                type="button"
                onClick={() => setMode('release')}
                className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-tight transition ${
                  mode === 'release' ? 'text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {mode === 'release' && (
                  <motion.span
                    layoutId="timelineModePill"
                    className="absolute inset-0 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.25)]"
                    transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
                  />
                )}
                <Calendar className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Release Order</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('chronological')}
                className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-tight transition ${
                  mode === 'chronological' ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {mode === 'chronological' && (
                  <motion.span
                    layoutId="timelineModePill"
                    className="absolute inset-0 rounded-full bg-[#E11D48] shadow-[0_0_24px_rgba(225,29,72,0.45)]"
                    transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
                  />
                )}
                <Clock className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Chronological Order</span>
              </button>
            </div>
          </div>

          {/* Universe & Continuity Scope Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {SCOPE_OPTIONS.map((opt) => {
              const active = scope === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScope(opt.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                    active
                      ? opt.id === 'doomsday-prep'
                        ? 'border-emerald-400 bg-emerald-400 text-black'
                        : 'border-white bg-white text-black'
                      : opt.id === 'doomsday-prep'
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400/60 hover:text-emerald-200'
                        : 'border-white/[0.1] bg-zinc-950 text-zinc-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`font-mono-code rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-black/10 text-black' : 'bg-white/[0.06] text-zinc-400'
                    }`}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Filter Bar */}
          <div className="mt-5 grid gap-3 rounded-2xl border border-white/[0.08] bg-zinc-950/90 p-3.5 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, year, universe, or character..."
                aria-label="Filter timeline by title or character"
                className="w-full rounded-xl border border-white/[0.08] bg-black py-2.5 pr-3 pl-10 text-sm text-white placeholder-zinc-500 focus:border-white/30 focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={sagaFilter}
                onChange={(e) => setSagaFilter(e.target.value as 'All' | SagaName)}
                aria-label="Filter by Saga"
                className="w-full rounded-xl border border-white/[0.08] bg-black px-3 py-2.5 text-sm text-white focus:border-white/30 focus:outline-none"
              >
                <option value="All">All Sagas & Continuities</option>
                <option value="Infinity Saga">Infinity Saga (Phases 1–3)</option>
                <option value="Multiverse Saga">Multiverse Saga (Phases 4–6)</option>
                <option value="Legacy Multiverse">Legacy Multiverse (Sony & Fox)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={phaseFilter === 'All' ? 'All' : String(phaseFilter)}
                onChange={(e) =>
                  setPhaseFilter(
                    e.target.value === 'All' ? 'All' : (Number(e.target.value) as PhaseNumber)
                  )
                }
                aria-label="Filter by Phase"
                className="w-full rounded-xl border border-white/[0.08] bg-black px-3 py-2.5 text-sm text-white focus:border-white/30 focus:outline-none"
              >
                <option value="All">All Phases</option>
                {[1, 2, 3, 4, 5, 6].map((p) => (
                  <option key={p} value={p}>
                    Phase {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                aria-label="Filter by Release Year"
                className="w-full rounded-xl border border-white/[0.08] bg-black px-3 py-2.5 text-sm text-white focus:border-white/30 focus:outline-none"
              >
                <option value="All">All Years</option>
                {availableYears.map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end md:col-span-1">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                title="Reset filters"
                className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="md:hidden">Reset</span>
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5 text-[#E11D48]" />
              Showing <strong className="text-zinc-200">{filteredMovies.length}</strong> of{' '}
              {scopedBaseEntries.length} entries in this view
            </span>
            <span className="font-mono-code text-[11px]">
              Non-MCU Sony and Fox films are explicitly tagged separate from Earth-616
            </span>
          </div>
        </div>
      </section>

      {/* EDITORIAL SPINE TIMELINE */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        {filteredMovies.length === 0 ? (
          <div className="archive-panel mx-auto max-w-lg rounded-3xl p-10 text-center space-y-4">
            <AlertCircle className="mx-auto h-10 w-10 text-[#E11D48]" />
            <h2 className="font-display text-xl font-bold text-white">No Matching Entries</h2>
            <p className="text-sm text-zinc-400">
              No archived entries match your current universe scope, search, or filter combination.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-white px-5 py-2 text-xs font-semibold text-black"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="relative">
            {/* Spine */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-[#E11D48] via-white/15 to-transparent lg:left-1/2 lg:-translate-x-1/2"
              aria-hidden="true"
            />

            <AnimatePresence mode="popLayout">
              <div className="space-y-10 lg:space-y-14">
                {filteredMovies.map((movie, index) => {
                  const isLeft = index % 2 === 0;
                  const positionNumber = index + 1;
                  const prevInList = index > 0 ? filteredMovies[index - 1] : null;
                  const currentGroupLabel = movie.phase
                    ? `${movie.saga} · Phase ${movie.phase}`
                    : movie.continuity === 'sony-marvel'
                      ? 'Sony Pictures Marvel Continuity (Non-MCU)'
                      : '20th Century Fox X-Men Continuity (Non-MCU)';
                  const prevGroupLabel = prevInList
                    ? prevInList.phase
                      ? `${prevInList.saga} · Phase ${prevInList.phase}`
                      : prevInList.continuity === 'sony-marvel'
                        ? 'Sony Pictures Marvel Continuity (Non-MCU)'
                        : '20th Century Fox X-Men Continuity (Non-MCU)'
                    : null;
                  const showDivider = currentGroupLabel !== prevGroupLabel;

                  return (
                    <motion.div
                      key={movie.id}
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {showDivider && (
                        <div className="relative z-10 mb-8 flex justify-start pl-10 lg:justify-center lg:pl-0">
                          <span className="font-mono-code inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-black px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-zinc-200 uppercase shadow-[0_0_30px_rgba(0,0,0,0.95)]">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                movie.isCanonicalMcu ? 'bg-[#E11D48]' : 'bg-amber-400'
                              }`}
                            />
                            {currentGroupLabel}
                          </span>
                        </div>
                      )}

                      <div className="relative grid grid-cols-1 items-center lg:grid-cols-2 lg:gap-14">
                        {/* Spine Marker */}
                        <div
                          className={`absolute top-8 left-4 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border bg-black shadow-[0_0_20px_rgba(225,29,72,0.4)] lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2 ${
                            movie.isCanonicalMcu ? 'border-white/25' : 'border-amber-400/50'
                          }`}
                          aria-hidden="true"
                        >
                          <span className="font-mono-code text-[10px] font-bold text-white">
                            {String(positionNumber).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Card */}
                        <div
                          className={`pl-11 lg:pl-0 ${
                            isLeft ? 'lg:col-start-1 lg:pr-6' : 'lg:col-start-2 lg:pl-6'
                          }`}
                        >
                          <SpotlightCard className="rounded-2xl p-4 sm:p-5">
                            <div className="flex flex-col gap-5 sm:flex-row">
                              <button
                                type="button"
                                onClick={() => openMovie(movie.id)}
                                className="w-full shrink-0 text-left sm:w-36"
                              >
                                <PosterArtwork
                                  title={movie.title}
                                  posterUrl={movie.posterUrl}
                                  artwork={movie.artwork}
                                  releaseYear={movie.releaseYear}
                                  size="sm"
                                  minimal
                                />
                              </button>

                              <div className="flex flex-1 flex-col justify-between space-y-3">
                                <div>
                                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                                    <span className="font-mono-code rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-semibold text-white">
                                      #{positionNumber} · {movie.releaseYear}
                                    </span>
                                    <span
                                      className={`font-mono-code inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] ${
                                        movie.mediaType === 'series' || movie.mediaType === 'special'
                                          ? 'border-sky-500/30 bg-sky-500/10 text-sky-300'
                                          : movie.isCanonicalMcu
                                            ? 'border-white/10 bg-white/[0.04] text-zinc-300'
                                            : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                                      }`}
                                    >
                                      {(movie.mediaType === 'series' ||
                                        movie.mediaType === 'special') && (
                                        <Tv className="h-2.5 w-2.5" />
                                      )}
                                      {movie.universeLabel}
                                    </span>
                                    {DOOMSDAY_WATCH_IDS.has(movie.id) && (
                                      <span className="font-mono-code rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 uppercase">
                                        Doomsday Prep
                                      </span>
                                    )}
                                  </div>

                                  <h2 className="font-display mt-2.5 text-xl font-bold text-white">
                                    <button
                                      type="button"
                                      onClick={() => openMovie(movie.id)}
                                      className="text-left transition hover:text-zinc-300"
                                    >
                                      {movie.title}
                                    </button>
                                  </h2>

                                  <p className="font-mono-code mt-1 text-[11px] text-sky-300/90">
                                    Story Setting: {movie.inUniverseYear}
                                    {movie.seasonsLabel ? ` · ${movie.seasonsLabel}` : ''}
                                  </p>

                                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                                    {movie.synopsis}
                                  </p>
                                </div>

                                <div className="space-y-3 pt-1">
                                  {movie.characters.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      {movie.characters.slice(0, 4).map((charId) => {
                                        const char = getCharacterById(charId);
                                        if (char) {
                                          return (
                                            <Link
                                              key={charId}
                                              to={`/characters?hero=${charId}`}
                                              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] py-0.5 pr-2.5 pl-1 text-[11px] text-zinc-300 transition hover:border-white/25 hover:text-white"
                                            >
                                              <CharacterPortrait
                                                name={char.name}
                                                imageUrl={char.imageUrl}
                                                monogram={char.monogram}
                                                accentColor={char.accentColor}
                                                size="xs"
                                                className="!h-4 !w-4"
                                              />
                                              <span>{char.name}</span>
                                            </Link>
                                          );
                                        }
                                        return (
                                          <span
                                            key={charId}
                                            className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-0.5 text-[11px] text-zinc-400"
                                          >
                                            {getCharacterDisplayName(charId)}
                                          </span>
                                        );
                                      })}
                                      {movie.characters.length > 4 && (
                                        <span className="px-1 text-[11px] text-zinc-500">
                                          +{movie.characters.length - 4}
                                        </span>
                                      )}
                                    </div>
                                  )}

                                  <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
                                    <span className="font-mono-code text-[10px] text-zinc-500 uppercase">
                                      {movie.phase
                                        ? `Phase ${movie.phase} · ${movie.saga}`
                                        : movie.saga}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => openMovie(movie.id)}
                                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white transition hover:text-rose-300"
                                    >
                                      <span>Explore Details</span>
                                      <ArrowRight className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SpotlightCard>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatePresence>
          </div>
        )}
      </section>

      <MovieDetailModal
        movie={selectedMovie}
        mode={mode}
        scope={scope}
        onClose={closeMovie}
        onSelectMovie={openMovie}
      />
    </div>
  );
}
