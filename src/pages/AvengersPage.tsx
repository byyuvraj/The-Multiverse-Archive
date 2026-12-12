import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Film, GitCommit, Info, Shield, Users } from 'lucide-react';
import { AVENGERS_MILESTONES, getCharacterById, getCharacterDisplayName, getMovieById } from '../data';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { SpotlightCard } from '../components/SpotlightCard';

export function AvengersPage() {
  const [activeId, setActiveId] = useState(AVENGERS_MILESTONES[0].id);
  const activeMilestone =
    AVENGERS_MILESTONES.find((m) => m.id === activeId) ?? AVENGERS_MILESTONES[0];

  return (
    <div className="min-h-screen bg-black pb-28">
      {/* Header */}
      <section className="relative border-b border-white/[0.08] bg-[#050507]">
        <div className="vercel-grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono-code text-[11px] font-medium tracking-[0.2em] text-[#E11D48] uppercase">
              Team Lineage · 2012 – 2026
            </p>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              The Evolution of the Avengers
            </h1>
            <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
              Trace how Earth’s Mightiest Heroes formed in Manhattan, expanded, fractured under the
              Sokovia Accords, reunited through the Time Heist, and branched into overlapping teams
              across the Multiverse Saga.
            </p>
          </div>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-zinc-950 px-4 py-2 text-xs text-zinc-300">
            <Info className="h-3.5 w-3.5 text-[#E11D48]" />
            <span>
              All milestones distinguish <strong className="text-white">Established Canon</strong>{' '}
              from <strong className="text-emerald-300">Developing Canon</strong> ahead of
              Avengers: Doomsday.
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Milestone Selector + Detail */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        {/* Stepper pills */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {AVENGERS_MILESTONES.map((milestone, idx) => {
            const isActive = milestone.id === activeMilestone.id;
            return (
              <button
                key={milestone.id}
                type="button"
                onClick={() => setActiveId(milestone.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  isActive
                    ? 'border-white bg-white text-black shadow-[0_0_32px_rgba(255,255,255,0.16)]'
                    : 'border-white/[0.08] bg-zinc-950/90 text-white hover:border-white/25'
                }`}
              >
                <p
                  className={`font-mono-code text-[10px] font-semibold tracking-wider uppercase ${
                    isActive ? 'text-zinc-600' : 'text-zinc-500'
                  }`}
                >
                  0{idx + 1} · {milestone.era.split('·')[1]?.trim()}
                </p>
                <p className="mt-1.5 line-clamp-2 font-display text-xs font-bold sm:text-sm">
                  {milestone.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Panel */}
        <SpotlightCard className="mt-8 rounded-3xl p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-6">
            <div>
              <span className="font-mono-code text-xs font-semibold tracking-[0.18em] text-[#E11D48] uppercase">
                {activeMilestone.era} · {activeMilestone.timeframe}
              </span>
              <h2 className="font-display mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
                {activeMilestone.title}
              </h2>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${
                activeMilestone.canonStatus === 'Established Canon'
                  ? 'border-sky-500/35 bg-sky-500/10 text-sky-300'
                  : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {activeMilestone.canonStatus}
            </span>
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="font-mono-code text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                  Historical Context
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {activeMilestone.summary}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E11D48]/25 bg-[#E11D48]/10 p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-rose-200 uppercase">
                  <Shield className="h-4 w-4 text-[#E11D48]" />
                  What Changed for the Team
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-100">
                  {activeMilestone.whatChanged}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-zinc-300 uppercase">
                  <GitCommit className="h-4 w-4 text-sky-400" />
                  Timeline Connection
                </h3>
                <p className="mt-1.5 text-sm text-zinc-300">{activeMilestone.timelineConnection}</p>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              {/* Roster Snapshot */}
              <div className="rounded-2xl border border-white/[0.08] bg-black/60 p-5">
                <h3 className="font-mono-code text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                  Active Roster / Faction Snapshot
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeMilestone.rosterSnapshot.map((member) => (
                    <span
                      key={member}
                      className="rounded-full border border-white/[0.1] bg-white/[0.05] px-3 py-1 text-xs font-medium text-white"
                    >
                      {member}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Characters with real avatars */}
              <div className="rounded-2xl border border-white/[0.08] bg-black/60 p-5">
                <h3 className="flex items-center gap-2 text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                  <Users className="h-3.5 w-3.5 text-[#E11D48]" />
                  Key Figures
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeMilestone.keyCharacters.map((charId) => {
                    const char = getCharacterById(charId);
                    return (
                      <Link
                        key={charId}
                        to={`/characters?hero=${charId}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] py-1 pr-3 pl-1 text-xs text-zinc-200 transition hover:border-white/30 hover:text-white"
                      >
                        {char && (
                          <CharacterPortrait
                            name={char.name}
                            imageUrl={char.imageUrl}
                            monogram={char.monogram}
                            accentColor={char.accentColor}
                            size="xs"
                            className="!h-5 !w-5"
                          />
                        )}
                        <span>{getCharacterDisplayName(charId)}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Referenced Films with real posters */}
              <div className="rounded-2xl border border-white/[0.08] bg-black/60 p-5">
                <h3 className="flex items-center gap-2 text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                  <Film className="h-3.5 w-3.5 text-[#E11D48]" />
                  Referenced MCU Films
                </h3>
                <div className="mt-3 space-y-2">
                  {activeMilestone.movieIds.map((mId) => {
                    const m = getMovieById(mId);
                    if (!m) return null;
                    return (
                      <Link
                        key={m.id}
                        to={`/timeline?movie=${m.id}`}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-2 text-xs transition hover:border-white/25 hover:bg-white/[0.06]"
                      >
                        <img
                          src={m.posterUrl}
                          alt={m.title}
                          className="h-11 w-7.5 shrink-0 rounded object-cover border border-white/10"
                        />
                        <span className="flex-1 font-medium text-white">
                          {m.title} ({m.releaseYear})
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Full Progression Grid */}
        <div className="mt-16 space-y-5">
          <h2 className="font-display text-2xl font-bold text-white">Complete Evolution Ledger</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {AVENGERS_MILESTONES.map((item, idx) => (
              <SpotlightCard
                key={item.id}
                className={`rounded-2xl ${
                  item.id === activeMilestone.id ? 'border-[#E11D48]/60' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(item.id);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="flex h-full w-full flex-col justify-between p-5 text-left"
                >
                  <div>
                    <span className="font-mono-code text-[10px] tracking-widest text-[#E11D48] uppercase">
                      Milestone 0{idx + 1}
                    </span>
                    <h3 className="font-display mt-1 text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-400">
                      {item.whatChanged}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                    Inspect Milestone <ArrowRight className="h-3 w-3" />
                  </span>
                </button>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
