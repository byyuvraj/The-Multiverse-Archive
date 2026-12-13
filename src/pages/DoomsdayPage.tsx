import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Film,
  Flame,
  Send,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
  Users
} from 'lucide-react';
import {
  DOOMSDAY_CONFIRMED_INFO,
  DOOMSDAY_CONTEXT_MOVIES,
  type DoomsdayTheory,
  type DoomsdayWatchItem,
  INITIAL_DOOMSDAY_THEORIES,
  type TheoryCategory,
  getMovieById
} from '../data';
import { PosterArtwork } from '../components/PosterArtwork';
import { SpotlightCard } from '../components/SpotlightCard';

const THEORIES_STORAGE_KEY = 'avengers-archive-doomsday-theories-v1';
const VOTED_IDS_STORAGE_KEY = 'avengers-archive-doomsday-voted-v1';

const THEORY_CATEGORIES: TheoryCategory[] = [
  'Character returns',
  'New alliances',
  'Villain theories',
  'Multiverse theories',
  'Story predictions'
];

export function DoomsdayPage() {
  const [theories, setTheories] = useState<DoomsdayTheory[]>(() => {
    try {
      const raw = localStorage.getItem(THEORIES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial community seed
    }
    return INITIAL_DOOMSDAY_THEORIES;
  });

  const [votedIds, setVotedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(VOTED_IDS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore parse failure
    }
    return [];
  });

  const [categoryFilter, setCategoryFilter] = useState<'All' | TheoryCategory>('All');
  const [sortBy, setSortBy] = useState<'votes' | 'newest'>('votes');
  const [watchGroup, setWatchGroup] = useState<'All' | DoomsdayWatchItem['group']>('All');

  // Form state
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TheoryCategory>('Multiverse theories');
  const [description, setDescription] = useState('');
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(THEORIES_STORAGE_KEY, JSON.stringify(theories));
  }, [theories]);

  useEffect(() => {
    localStorage.setItem(VOTED_IDS_STORAGE_KEY, JSON.stringify(votedIds));
  }, [votedIds]);

  const handleToggleVote = (id: string) => {
    const alreadyVoted = votedIds.includes(id);
    setVotedIds((prev) => (alreadyVoted ? prev.filter((item) => item !== id) : [...prev, id]));
    setTheories((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, votes: Math.max(0, t.votes + (alreadyVoted ? -1 : 1)) } : t
      )
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitNotice(null);

    if (author.trim().length < 2 || title.trim().length < 4 || description.trim().length < 15) {
      setFormError(
        'Please enter your name/nickname, a clear prediction title, and at least 15 characters for your theory.'
      );
      return;
    }

    const newTheory: DoomsdayTheory = {
      id: `theory-${Date.now()}`,
      author: author.trim(),
      title: title.trim(),
      description: description.trim(),
      category,
      votes: 1,
      createdAt: new Date().toISOString().slice(0, 10)
    };

    setTheories((prev) => [newTheory, ...prev]);
    setVotedIds((prev) => [...prev, newTheory.id]);
    setAuthor('');
    setTitle('');
    setDescription('');
    setSubmitNotice('Your prediction has been archived in the local community board!');
  };

  const visibleTheories = useMemo(() => {
    const filtered =
      categoryFilter === 'All'
        ? theories
        : theories.filter((t) => t.category === categoryFilter);

    return [...filtered].sort((a, b) => {
      if (sortBy === 'votes') return b.votes - a.votes;
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [theories, categoryFilter, sortBy]);

  return (
    <div className="min-h-screen bg-black pb-28">
      {/* Cinematic Hero Header */}
      <section className="relative overflow-hidden border-b border-emerald-500/20 bg-[#030705]">
        <div
          className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full opacity-25 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #10B981 0%, transparent 70%)' }}
        />
        <div className="vercel-grid-bg pointer-events-none absolute inset-0 opacity-45" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                <Calendar className="h-3.5 w-3.5" />
                <span>Upcoming Phase 6 Event · {DOOMSDAY_CONFIRMED_INFO.usReleaseDate}</span>
              </div>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-6xl">
                THE ROAD TO <span className="text-emerald-400">DOOMSDAY</span>
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                As timelines collide across Earth-616, Earth-828, and alternate mutant realities,
                all Multiverse Saga threads converge on <em>Avengers: Doomsday</em>. Explore
                confirmed public facts, essential rewatch context, and submit your predictions.
              </p>

              <div className="flex max-w-2xl items-start gap-2.5 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <p>
                  <strong>Canon Integrity Standard:</strong> Official Marvel Studios announcements
                  are strictly separated from community speculation below. Rumors are never
                  presented as confirmed plot facts.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <PosterArtwork
                title="Avengers: Doomsday"
                posterUrl={DOOMSDAY_CONFIRMED_INFO.posterUrl}
                artwork={{
                  primaryColor: '#064E3B',
                  secondaryColor: '#070A09',
                  accentColor: '#10B981',
                  motif: 'doom-monolith',
                  catalogCode: 'ARC-039',
                  tagline: 'DECEMBER 18, 2026'
                }}
                releaseYear="2026"
                size="lg"
                minimal
                className="mx-auto max-w-[240px] shadow-[0_0_60px_rgba(16,185,129,0.22)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-16 px-4 pt-12 sm:px-6 lg:px-8">
        {/* CONFIRMED PUBLIC INFORMATION */}
        <SpotlightCard
          className="rounded-3xl border-emerald-500/20 p-6 sm:p-8"
          spotlightColor="rgba(16, 185, 129, 0.14)"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <h2 className="font-display text-2xl font-bold text-white">
                  Confirmed Public Information
                </h2>
              </div>
              <span className="font-mono-code rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300 uppercase">
                Verified Public Announcements
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/[0.08] bg-black/60 p-4">
                <p className="font-mono-code text-[10px] text-zinc-500 uppercase">Release Window</p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  {DOOMSDAY_CONFIRMED_INFO.usReleaseDate}
                </p>
                <p className="text-xs text-zinc-400">
                  India: {DOOMSDAY_CONFIRMED_INFO.indiaReleaseDate}
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-black/60 p-4">
                <p className="font-mono-code text-[10px] text-zinc-500 uppercase">Directors</p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  {DOOMSDAY_CONFIRMED_INFO.directors}
                </p>
                <p className="text-xs text-zinc-400">Returning from Infinity War & Endgame</p>
              </div>
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 sm:col-span-2">
                <p className="font-mono-code text-[10px] text-emerald-300 uppercase">
                  Primary Antagonist
                </p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  {DOOMSDAY_CONFIRMED_INFO.primaryAntagonist}
                </p>
                <p className="mt-1 text-xs text-zinc-300">{DOOMSDAY_CONFIRMED_INFO.statusNote}</p>
              </div>
            </div>

            {/* Confirmed Ensemble Factions */}
            <div>
              <h3 className="font-mono-code mb-3 flex items-center gap-2 text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
                <Users className="h-3.5 w-3.5 text-emerald-400" />
                Confirmed Ensemble Factions & Cast Highlights
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {DOOMSDAY_CONFIRMED_INFO.confirmedFactions.map((item) => (
                  <div
                    key={item.faction}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
                  >
                    <p className="font-display text-sm font-bold text-emerald-300">
                      {item.faction}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">{item.members}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* ESSENTIAL MCU CONTEXT */}
        <div className="space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono-code flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#E11D48] uppercase">
                <Film className="h-3.5 w-3.5" />
                Essential Archive Watchlist ({DOOMSDAY_CONTEXT_MOVIES.length} Titles)
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
                Must-Watch Movies & Series Before Doomsday
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'MCU Films', 'Disney+ Series', 'X-Men Legacy'] as const).map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setWatchGroup(group)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    watchGroup === group
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                      : 'border-white/[0.1] bg-zinc-950 text-zinc-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {group}
                </button>
              ))}
              <Link
                to="/timeline?scope=doomsday-prep"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black transition hover:bg-zinc-200"
              >
                <span>View All in Timeline</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DOOMSDAY_CONTEXT_MOVIES.filter(
              (ctx) => watchGroup === 'All' || ctx.group === watchGroup
            ).map((ctx) => {
              const movie = getMovieById(ctx.movieId);
              if (!movie) return null;
              return (
                <SpotlightCard key={movie.id} className="rounded-2xl">
                  <Link
                    to={`/timeline?scope=doomsday-prep&movie=${movie.id}`}
                    className="flex h-full items-start gap-4 p-4"
                  >
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="h-24 w-16 shrink-0 rounded-lg object-cover border border-white/10"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-mono-code text-[10px] text-zinc-500 uppercase">
                            {movie.phase ? `Phase ${movie.phase}` : movie.universeLabel.split('·')[0].trim()} · {movie.releaseYear}
                          </span>
                          <span
                            className={`font-mono-code rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase ${
                              ctx.group === 'Disney+ Series'
                                ? 'bg-violet-500/20 text-violet-200'
                                : ctx.group === 'X-Men Legacy'
                                  ? 'bg-amber-500/20 text-amber-200'
                                  : 'bg-white/10 text-zinc-200'
                            }`}
                          >
                            {ctx.group}
                          </span>
                        </div>
                        <h3 className="font-display mt-1 text-base font-bold text-white">
                          {movie.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {ctx.whyItMatters}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
                        Inspect in Timeline <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              );
            })}
          </div>
        </div>

        {/* WHAT HAPPENS NEXT? THEORY LAB */}
        <div className="grid gap-8 lg:grid-cols-12" id="what-happens-next">
          {/* Submission Form */}
          <SpotlightCard className="h-fit rounded-3xl p-6 lg:col-span-5">
            <div className="space-y-2 border-b border-white/[0.08] pb-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Fan Speculation · Theory Lab</span>
              </div>
              <h2 className="font-display text-2xl font-extrabold text-white">
                What Happens Next?
              </h2>
              <p className="text-xs leading-relaxed text-zinc-400">
                Submit your theory for <em>Avengers: Doomsday</em>. Entries are saved locally in
                your browser so you can present and vote live during demos.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Name or Nickname
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g., Tony_IPS_616"
                  maxLength={40}
                  className="w-full rounded-xl border border-white/[0.1] bg-black px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Prediction Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., How Earth-828 & 616 Collide"
                  maxLength={90}
                  className="w-full rounded-xl border border-white/[0.1] bg-black px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TheoryCategory)}
                  className="w-full rounded-xl border border-white/[0.1] bg-black px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                >
                  {THEORY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Theory Description
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Connect canon events from previous films to your prediction..."
                  maxLength={500}
                  className="w-full rounded-xl border border-white/[0.1] bg-black px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
              </div>

              {formError && (
                <p className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-2.5 text-xs text-rose-300">
                  {formError}
                </p>
              )}

              {submitNotice && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-2.5 text-xs text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{submitNotice}</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-400 px-5 py-3 text-xs font-bold text-black transition hover:bg-emerald-300"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Submit Prediction</span>
              </button>
            </form>
          </SpotlightCard>

          {/* Community Theory Feed */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display flex items-center gap-2 text-xl font-bold text-white">
                  <Flame className="h-5 w-5 text-amber-400" />
                  Audience Theories ({visibleTheories.length})
                </h3>
                <p className="text-xs text-zinc-400">
                  Speculative fan theories, distinct from confirmed canon.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as 'All' | TheoryCategory)}
                  aria-label="Filter theories by category"
                  className="rounded-full border border-white/[0.1] bg-zinc-950 px-3.5 py-1.5 text-xs text-white focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  {THEORY_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'votes' | 'newest')}
                  aria-label="Sort theories"
                  className="rounded-full border border-white/[0.1] bg-zinc-950 px-3.5 py-1.5 text-xs text-white focus:outline-none"
                >
                  <option value="votes">Top Voted</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              {visibleTheories.map((theory) => {
                const hasVoted = votedIds.includes(theory.id);
                return (
                  <SpotlightCard key={theory.id} className="rounded-2xl p-5">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-[10px]">
                            <span className="font-mono-code rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-semibold text-amber-300 uppercase">
                              Fan Theory
                            </span>
                            <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-zinc-300">
                              {theory.category}
                            </span>
                          </div>
                          <h4 className="font-display text-base font-bold text-white sm:text-lg">
                            {theory.title}
                          </h4>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleVote(theory.id)}
                          aria-pressed={hasVoted}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                            hasVoted
                              ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                              : 'border-white/[0.1] bg-white/[0.04] text-zinc-300 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          <ThumbsUp className="h-3.5 w-3.5" />
                          <span>{theory.votes}</span>
                        </button>
                      </div>

                      <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                        {theory.description}
                      </p>

                      <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-[11px] text-zinc-500">
                        <span>Submitted by {theory.author}</span>
                        <span className="font-mono-code">{theory.createdAt}</span>
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
