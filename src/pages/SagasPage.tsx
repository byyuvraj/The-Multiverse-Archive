import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Layers, Orbit, Sparkles } from 'lucide-react';
import {
  INFINITY_STONES,
  SAGA_COMPARISON,
  SAGA_DETAILS,
  getCharacterById,
  getMovieById
} from '../data';
import { PosterArtwork } from '../components/PosterArtwork';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { SpotlightCard } from '../components/SpotlightCard';

export function SagasPage() {
  const [selectedSagaId, setSelectedSagaId] = useState<'infinity' | 'multiverse'>('infinity');
  const activeSaga = SAGA_DETAILS.find((s) => s.id === selectedSagaId) ?? SAGA_DETAILS[0];

  return (
    <div className="min-h-screen bg-black pb-28">
      {/* Header */}
      <section className="relative border-b border-white/[0.08] bg-[#050507]">
        <div className="vercel-grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="font-mono-code text-[11px] font-medium tracking-[0.2em] text-[#E11D48] uppercase">
                Saga Explorer · Phases 1–6
              </p>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Infinity Saga & Multiverse Saga
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Explore each overarching MCU narrative independently, from the six Infinity Stones
                to multiversal Incursions, and compare how the universe evolved across two distinct
                eras.
              </p>
            </div>

            {/* Saga Switcher */}
            <div className="inline-flex rounded-full border border-white/[0.12] bg-zinc-950 p-1">
              <button
                type="button"
                onClick={() => setSelectedSagaId('infinity')}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                  selectedSagaId === 'infinity'
                    ? 'bg-amber-400 text-black'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Flame className="h-3.5 w-3.5" />
                <span>Infinity Saga</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedSagaId('multiverse')}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                  selectedSagaId === 'multiverse'
                    ? 'bg-[#E11D48] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Orbit className="h-3.5 w-3.5" />
                <span>Multiverse Saga</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-16 px-4 pt-12 sm:px-6 lg:px-8">
        {/* Selected Saga Overview */}
        <SpotlightCard className="rounded-3xl p-6 sm:p-10">
          <div className="space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div>
                <span className="font-mono-code text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
                  {activeSaga.years} · Phases {activeSaga.phases.join(', ')} · {activeSaga.filmCount}{' '}
                  Films
                </span>
                <h2 className="font-display mt-1.5 text-3xl font-extrabold text-white sm:text-4xl">
                  The {activeSaga.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-rose-300">{activeSaga.subtitle}</p>
              </div>
              <Link
                to="/timeline"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition hover:bg-white hover:text-black"
              >
                <span>View in Timeline</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="max-w-4xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {activeSaga.overview}
            </p>

            {/* Turning Points */}
            <div>
              <h3 className="font-mono-code mb-4 text-[11px] font-medium tracking-[0.18em] text-zinc-500 uppercase">
                Major Turning Points
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {activeSaga.keyTurningPoints.map((tp, idx) => {
                  const m = getMovieById(tp.movieId);
                  return (
                    <Link
                      key={tp.title}
                      to={m ? `/timeline?movie=${m.id}` : '/timeline'}
                      className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition hover:border-white/25 hover:bg-white/[0.06]"
                    >
                      {m && (
                        <img
                          src={m.posterUrl}
                          alt={m.title}
                          className="h-20 w-14 shrink-0 rounded-lg object-cover border border-white/10"
                        />
                      )}
                      <div>
                        <span className="font-mono-code text-[10px] text-[#E11D48] uppercase">
                          Milestone 0{idx + 1} · {m ? m.title : ''}
                        </span>
                        <h4 className="font-display mt-1 text-base font-bold text-white">
                          {tp.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">{tp.detail}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Key Characters with real avatars */}
            <div>
              <h3 className="font-mono-code mb-3 text-[11px] font-medium tracking-[0.18em] text-zinc-500 uppercase">
                Key Saga Figures
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeSaga.keyCharacterIds.map((cId) => {
                  const char = getCharacterById(cId);
                  if (!char) return null;
                  return (
                    <Link
                      key={char.id}
                      to={`/characters?hero=${char.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] py-1 pr-3.5 pl-1 text-xs font-medium text-white transition hover:border-white/30"
                    >
                      <CharacterPortrait
                        name={char.name}
                        imageUrl={char.imageUrl}
                        monogram={char.monogram}
                        accentColor={char.accentColor}
                        size="xs"
                        className="!h-6 !w-6"
                      />
                      <span>{char.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Highlighted Real Film Posters */}
            <div>
              <h3 className="font-mono-code mb-4 text-[11px] font-medium tracking-[0.18em] text-zinc-500 uppercase">
                Cornerstone Films
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {activeSaga.featuredMovieIds.slice(0, 5).map((mId) => {
                  const m = getMovieById(mId);
                  if (!m) return null;
                  return (
                    <Link
                      key={m.id}
                      to={`/timeline?movie=${m.id}`}
                      className="block transition hover:-translate-y-1"
                    >
                      <PosterArtwork
                        title={m.title}
                        posterUrl={m.posterUrl}
                        artwork={m.artwork}
                        releaseYear={m.releaseYear}
                        phaseLabel={`Phase ${m.phase}`}
                        size="sm"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Infinity Stones Ledger */}
        <div className="space-y-5">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-code text-[11px] font-medium tracking-[0.18em] text-amber-400 uppercase">
                Infinity Saga Artifact Ledger
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
                The Six Infinity Stones
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              Six cosmic singularities driving Phases 1 through 3.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INFINITY_STONES.map((stone) => (
              <SpotlightCard key={stone.id} className="rounded-2xl p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{
                          backgroundColor: stone.color,
                          boxShadow: `0 0 18px ${stone.color}`
                        }}
                      />
                      <h3 className="font-display text-base font-bold text-white">{stone.name}</h3>
                    </div>
                    <span className="font-mono-code text-[10px] text-zinc-500 uppercase">
                      {stone.firstVessel}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-zinc-300">{stone.aspect}</p>
                  <p className="text-xs leading-relaxed text-zinc-400">{stone.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {stone.keyMovies.map((mId) => {
                      const m = getMovieById(mId);
                      if (!m) return null;
                      return (
                        <Link
                          key={m.id}
                          to={`/timeline?movie=${m.id}`}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-zinc-300 hover:border-white/25 hover:text-white"
                        >
                          {m.title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Side-by-Side Saga Comparison */}
        <div className="space-y-5">
          <div>
            <p className="font-mono-code flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#E11D48] uppercase">
              <Layers className="h-3.5 w-3.5" />
              Comparative Analysis
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              Infinity Saga vs. Multiverse Saga
            </h2>
          </div>

          <div className="archive-panel overflow-hidden rounded-3xl">
            <div className="grid grid-cols-1 border-b border-white/[0.08] bg-white/[0.03] text-xs font-semibold tracking-wider uppercase md:grid-cols-12">
              <div className="px-6 py-4 text-zinc-500 md:col-span-3">Dimension</div>
              <div className="px-6 py-4 text-amber-300 md:col-span-4">
                Infinity Saga (2008–2019)
              </div>
              <div className="px-6 py-4 text-rose-300 md:col-span-5">
                Multiverse Saga (2021–Present)
              </div>
            </div>
            <div className="divide-y divide-white/[0.06]">
              {SAGA_COMPARISON.map((row) => (
                <div key={row.dimension} className="grid grid-cols-1 text-sm md:grid-cols-12">
                  <div className="px-6 py-4 font-display font-bold text-white md:col-span-3">
                    {row.dimension}
                  </div>
                  <div className="px-6 py-4 text-xs leading-relaxed text-zinc-300 sm:text-sm md:col-span-4">
                    {row.infinity}
                  </div>
                  <div className="px-6 py-4 text-xs leading-relaxed text-zinc-300 sm:text-sm md:col-span-5">
                    {row.multiverse}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <Link
              to="/doomsday"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-xs font-bold text-black transition hover:bg-emerald-300"
            >
              <Sparkles className="h-4 w-4" />
              <span>See How This Leads to Avengers: Doomsday</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
