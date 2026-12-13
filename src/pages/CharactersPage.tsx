import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Film,
  Network,
  Search,
  Shield,
  Users,
  X
} from 'lucide-react';
import {
  type CharacterProfile,
  MCU_CHARACTERS,
  type TeamFilterCategory,
  getCharacterById,
  getMovieById
} from '../data';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { SpotlightCard } from '../components/SpotlightCard';
import { useLenisScroll } from '../components/lenisContext';

const TEAM_FILTERS: Array<'All' | TeamFilterCategory> = [
  'All',
  'Avengers',
  'Guardians of the Galaxy',
  'Other Teams',
  'Independent'
];

function CharacterConnectionGraph({
  character,
  onSelectHero
}: {
  character: CharacterProfile;
  onSelectHero: (id: string) => void;
}) {
  const links = character.relatedCharacters.slice(0, 6);
  const cx = 190;
  const cy = 148;
  const radius = 98;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-black/60 p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-medium tracking-wider text-zinc-300 uppercase">
          <Network className="h-3.5 w-3.5 text-[#E11D48]" />
          Canon Relationship Graph
        </span>
        <span className="font-mono-code text-[10px] text-zinc-500">Click node to jump</span>
      </div>

      <svg viewBox="0 0 380 296" className="mx-auto w-full max-w-md">
        <defs>
          <clipPath id="centerClip">
            <circle cx={cx} cy={cy} r="28" />
          </clipPath>
          {links.map((rel, idx) => {
            const angle = (idx / Math.max(links.length, 1)) * Math.PI * 2 - Math.PI / 2;
            const x = cx + Math.cos(angle) * radius;
            const y = cy + Math.sin(angle) * radius;
            return (
              <clipPath key={`clip-${rel.targetId}`} id={`nodeClip-${idx}`}>
                <circle cx={x} cy={y} r="20" />
              </clipPath>
            );
          })}
        </defs>

        {links.map((rel, idx) => {
          const angle = (idx / Math.max(links.length, 1)) * Math.PI * 2 - Math.PI / 2;
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius;
          const target = getCharacterById(rel.targetId);
          const nodeColor = target?.accentColor ?? '#71717A';

          return (
            <g key={rel.targetId}>
              <line
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1.25"
                strokeDasharray="3 3"
              />
              {target ? (
                <g
                  onClick={() => onSelectHero(target.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') onSelectHero(target.id);
                  }}
                >
                  <circle cx={x} cy={y} r="21.5" fill="#09090b" stroke={nodeColor} strokeWidth="2" />
                  <image
                    href={target.imageUrl}
                    x={x - 20}
                    y={y - 20}
                    width="40"
                    height="40"
                    preserveAspectRatio="xMidYMin slice"
                    clipPath={`url(#nodeClip-${idx})`}
                  />
                  <text
                    x={x}
                    y={y + 34}
                    textAnchor="middle"
                    fill="#E4E4E7"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    {target.name.split(' ')[0]}
                  </text>
                </g>
              ) : (
                <g>
                  <circle
                    cx={x}
                    cy={y}
                    r="18"
                    fill="#09090b"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.5"
                  />
                  <text x={x} y={y + 32} textAnchor="middle" fill="#71717A" fontSize="9">
                    {rel.targetId}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Center Node with Real Portrait */}
        <circle cx={cx} cy={cy} r="30" fill="#09090b" stroke={character.accentColor} strokeWidth="2.5" />
        <image
          href={character.imageUrl}
          x={cx - 28}
          y={cy - 28}
          width="56"
          height="56"
          preserveAspectRatio="xMidYMin slice"
          clipPath="url(#centerClip)"
        />
      </svg>
    </div>
  );
}

export function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [teamFilter, setTeamFilter] = useState<'All' | TeamFilterCategory>('All');
  const [query, setQuery] = useState('');
  const { pauseScroll, resumeScroll } = useLenisScroll();

  const selectedHeroId = searchParams.get('hero');
  const selectedHero = selectedHeroId ? getCharacterById(selectedHeroId) ?? null : null;

  useEffect(() => {
    if (!selectedHero) return;
    pauseScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const next = new URLSearchParams(searchParams);
        next.delete('hero');
        setSearchParams(next);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      resumeScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedHero, pauseScroll, resumeScroll, searchParams, setSearchParams]);

  const filteredCharacters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MCU_CHARACTERS.filter((char) => {
      if (teamFilter !== 'All' && char.teamCategory !== teamFilter) return false;
      if (q) {
        const matchesName = char.name.toLowerCase().includes(q);
        const matchesAlias = char.alias?.toLowerCase().includes(q) ?? false;
        const matchesTeam = char.teams.some((t) => t.toLowerCase().includes(q));
        if (!matchesName && !matchesAlias && !matchesTeam) return false;
      }
      return true;
    });
  }, [teamFilter, query]);

  const openHero = (heroId: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('hero', heroId);
    setSearchParams(next);
  };

  const closeHero = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('hero');
    setSearchParams(next);
  };

  return (
    <div className="min-h-screen bg-black pb-28">
      {/* Header */}
      <section className="relative border-b border-white/[0.08] bg-[#050507]">
        <div className="vercel-grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="space-y-3">
            <p className="font-mono-code text-[11px] font-medium tracking-[0.2em] text-[#E11D48] uppercase">
              Character Universe · {MCU_CHARACTERS.length} Indexed Profiles
            </p>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Heroes, Allies & Adversaries
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Explore MCU character dossiers, team affiliations, theatrical filmographies, and
              interactive canon relationship networks.
            </p>
          </div>

          {/* Search & Team Filters */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {TEAM_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setTeamFilter(filter)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                    teamFilter === filter
                      ? 'border-white bg-white text-black'
                      : 'border-white/[0.1] bg-zinc-950 text-zinc-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, alias, or team..."
                aria-label="Search characters"
                className="w-full rounded-full border border-white/[0.1] bg-zinc-950 py-2.5 pr-4 pl-10 text-sm text-white placeholder-zinc-500 focus:border-white/30 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Character Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        {filteredCharacters.length === 0 ? (
          <div className="archive-panel mx-auto max-w-md rounded-3xl p-8 text-center space-y-3">
            <Users className="mx-auto h-9 w-9 text-[#E11D48]" />
            <h2 className="font-display text-lg font-bold text-white">No Characters Found</h2>
            <p className="text-xs text-zinc-400">
              Try clearing your search or selecting a different team category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setTeamFilter('All');
              }}
              className="rounded-full bg-white px-5 py-2 text-xs font-semibold text-black"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCharacters.map((char) => {
              const debutMovie = getMovieById(char.firstAppearance);
              return (
                <SpotlightCard key={char.id} className="rounded-3xl">
                  <button
                    type="button"
                    onClick={() => openHero(char.id)}
                    className="group flex h-full w-full flex-col justify-between p-4 text-left"
                  >
                    <div className="space-y-4">
                      <div className="relative overflow-hidden rounded-2xl">
                        <CharacterPortrait
                          name={char.name}
                          imageUrl={char.imageUrl}
                          monogram={char.monogram}
                          accentColor={char.accentColor}
                          size="md"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                        <div className="absolute top-3 right-3 rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 backdrop-blur-md">
                          <span className="font-mono-code text-[10px] font-medium text-zinc-200">
                            {char.appearances.length} Films
                          </span>
                        </div>
                        <div className="absolute inset-x-3.5 bottom-3">
                          <h2 className="font-display text-xl font-bold text-white">
                            {char.name}
                          </h2>
                          {char.alias && (
                            <p className="text-xs font-medium text-rose-300">{char.alias}</p>
                          )}
                        </div>
                      </div>

                      <p className="line-clamp-3 px-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        {char.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 px-1">
                        {char.teams.map((team) => (
                          <span
                            key={team}
                            className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-zinc-300"
                          >
                            {team}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] px-1 pt-3 text-xs">
                      <span className="text-zinc-500">
                        Debut:{' '}
                        <strong className="text-zinc-200">
                          {debutMovie ? debutMovie.title : char.eraDebut}
                        </strong>
                      </span>
                      <ArrowRight className="h-4 w-4 text-zinc-400 transition group-hover:translate-x-1 group-hover:text-white" />
                    </div>
                  </button>
                </SpotlightCard>
              );
            })}
          </div>
        )}
      </section>

      {/* Character Profile Modal */}
      {selectedHero && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-2xl sm:p-6"
          onClick={closeHero}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedHero.name} dossier`}
        >
          <div
            data-lenis-prevent
            className="archive-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/[0.12]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-black/80 px-5 py-3.5 backdrop-blur-2xl">
              <div className="flex items-center gap-2 text-xs">
                <Shield className="h-4 w-4 text-[#E11D48]" />
                <span className="font-mono-code tracking-wider text-zinc-300 uppercase">
                  Character Dossier · {selectedHero.teamCategory}
                </span>
              </div>
              <button
                type="button"
                onClick={closeHero}
                className="rounded-full border border-white/10 bg-white/5 p-1.5 text-zinc-300 hover:bg-white/15 hover:text-white"
                aria-label="Close character dossier"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-8">
              <div className="grid gap-8 md:grid-cols-12">
                <div className="space-y-5 md:col-span-7">
                  <div className="flex items-center gap-4">
                    <CharacterPortrait
                      name={selectedHero.name}
                      imageUrl={selectedHero.imageUrl}
                      monogram={selectedHero.monogram}
                      accentColor={selectedHero.accentColor}
                      size="sm"
                      className="!h-20 !w-20 !rounded-2xl"
                    />
                    <div>
                      <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                        {selectedHero.name}
                      </h2>
                      {selectedHero.alias && (
                        <p className="text-sm font-semibold text-rose-300">{selectedHero.alias}</p>
                      )}
                      <p className="font-mono-code mt-1 text-[11px] text-zinc-400">
                        {selectedHero.statusNote}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {selectedHero.description}
                  </p>

                  <div className="space-y-2">
                    <p className="font-mono-code text-[11px] tracking-wider text-zinc-500 uppercase">
                      Associated Teams & Affiliations
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedHero.teams.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 text-xs font-medium text-white"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Relationships list */}
                  <div className="space-y-2.5 pt-2">
                    <p className="font-mono-code text-[11px] tracking-wider text-zinc-500 uppercase">
                      Established Relationships
                    </p>
                    <div className="grid gap-2">
                      {selectedHero.relatedCharacters.map((rel) => {
                        const target = getCharacterById(rel.targetId);
                        return (
                          <button
                            key={rel.targetId}
                            type="button"
                            onClick={() => target && openHero(target.id)}
                            className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-left text-xs transition hover:border-white/25 hover:bg-white/[0.07]"
                          >
                            <div className="flex items-center gap-2.5">
                              {target && (
                                <CharacterPortrait
                                  name={target.name}
                                  imageUrl={target.imageUrl}
                                  monogram={target.monogram}
                                  accentColor={target.accentColor}
                                  size="xs"
                                />
                              )}
                              <div>
                                <span className="font-semibold text-white">
                                  {target ? target.name : rel.targetId}
                                </span>
                                <span className="ml-2 text-zinc-400">· {rel.relation}</span>
                              </div>
                            </div>
                            {target && <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Column: Connection Graph */}
                <div className="space-y-5 md:col-span-5">
                  <CharacterConnectionGraph character={selectedHero} onSelectHero={openHero} />

                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                    <p className="font-mono-code text-[10px] tracking-wider text-zinc-500 uppercase">
                      First Major MCU Appearance
                    </p>
                    {(() => {
                      const first = getMovieById(selectedHero.firstAppearance);
                      if (!first) return null;
                      return (
                        <Link
                          to={`/timeline?movie=${first.id}`}
                          onClick={closeHero}
                          className="mt-2.5 flex items-center gap-3 text-sm font-semibold text-white hover:text-rose-300"
                        >
                          <img
                            src={first.posterUrl}
                            alt={first.title}
                            className="h-12 w-8 rounded object-cover border border-white/10"
                          />
                          <span className="flex-1">
                            {first.title} ({first.releaseYear})
                          </span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Filmography with real mini posters */}
              <div className="border-t border-white/[0.08] pt-6">
                <h3 className="mb-3 flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-zinc-400 uppercase">
                  <Film className="h-4 w-4 text-[#E11D48]" />
                  Archived Appearances ({selectedHero.appearances.length})
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                  {selectedHero.appearances.map((mId) => {
                    const m = getMovieById(mId);
                    if (!m) return null;
                    const targetScope =
                      m.continuity === 'fox-xmen'
                        ? 'fox-xmen'
                        : m.continuity === 'sony-marvel'
                          ? 'sony-marvel'
                          : 'mcu-all';
                    return (
                      <Link
                        key={m.id}
                        to={`/timeline?scope=${targetScope}&movie=${m.id}`}
                        onClick={closeHero}
                        className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-2.5 text-xs transition hover:border-white/25 hover:bg-white/[0.07]"
                      >
                        <img
                          src={m.posterUrl}
                          alt={m.title}
                          className="h-12 w-8 shrink-0 rounded object-cover border border-white/10"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-white">{m.title}</p>
                          <p className="font-mono-code text-[10px] text-zinc-400">
                            {m.releaseYear} · {m.phase ? `Phase ${m.phase}` : m.saga}
                            {m.mediaType === 'series' ? ' · Series' : ''}
                          </p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
