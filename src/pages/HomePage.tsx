import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Compass,
  GitBranch,
  Layers,
  Shield,
  Sparkles,
  Users
} from 'lucide-react';
import { PosterArtwork } from '../components/PosterArtwork';
import { CharacterPortrait } from '../components/CharacterPortrait';
import { SpotlightCard } from '../components/SpotlightCard';
import { MCU_CHARACTERS, MCU_MOVIES, getCharacterById, getMovieById } from '../data';

const HERO_POSTER_IDS = [
  'iron-man',
  'the-avengers',
  'captain-america-the-winter-soldier',
  'avengers-infinity-war',
  'avengers-endgame',
  'spider-man-no-way-home',
  'deadpool-and-wolverine',
  'the-fantastic-four-first-steps',
  'spider-man-brand-new-day'
];

const SHOWCASE_HERO_IDS = [
  'tony-stark',
  'steve-rogers',
  'natasha-romanoff',
  'wanda-maximoff',
  'peter-parker',
  'yelena-belova'
];

export function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const wallY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const wallOpacity = useTransform(scrollYProgress, [0, 0.9], [0.55, 0.12]);

  const heroPosters = HERO_POSTER_IDS.map((id) => getMovieById(id)).filter(Boolean);
  const showcaseHeroes = SHOWCASE_HERO_IDS.map((id) => getCharacterById(id)).filter(Boolean);
  const ironMan = getMovieById('iron-man');
  const capFirst = getMovieById('captain-america-the-first-avenger');
  const marqueeMovies = MCU_MOVIES.filter((_, i) => i % 2 === 0);

  return (
    <div className="bg-black text-zinc-50">
      {/* APPLE / AWWWARDS HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[90vh] items-center overflow-hidden border-b border-white/[0.08] bg-black"
      >
        <div className="vercel-grid-bg pointer-events-none absolute inset-0 opacity-60" />

        {/* Parallax Real Poster Backdrop Wall */}
        <motion.div
          style={{ y: wallY, opacity: wallOpacity }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="mx-auto grid max-w-7xl -rotate-6 scale-110 grid-cols-3 gap-4 px-6 pt-12 sm:grid-cols-5 lg:grid-cols-9">
            {heroPosters.map((movie) =>
              movie ? (
                <div key={movie.id} className="overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={movie.posterUrl}
                    alt=""
                    className="aspect-[2/3] w-full object-cover opacity-75"
                  />
                </div>
              ) : null
            )}
          </div>
        </motion.div>

        {/* Radial & Vertical Vignette Masks */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 65% at 50% 42%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.92) 70%, #000000 100%)'
          }}
        />
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-25 blur-[140px]"
          style={{
            background: 'radial-gradient(circle, rgba(225,29,72,0.7) 0%, transparent 70%)'
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-zinc-950/80 px-4 py-1.5 backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48] shadow-[0_0_12px_#E11D48]" />
              <span className="font-mono-code text-[11px] font-medium tracking-[0.18em] text-zinc-300 uppercase">
                The Avengers Archive · Phases 1–6
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.045em] text-white sm:text-7xl lg:text-[5.5rem]">
              Explore the Universe.
              <span className="block bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                Connect the Stories.
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-xl">
              An interconnected universe of heroes, stories, timelines, and events. Explore the
              cinematic universe, one story at a time.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                to="/timeline"
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_40px_rgba(255,255,255,0.2)] transition hover:scale-[1.02] hover:bg-zinc-200"
              >
                <Clock className="h-4 w-4 text-[#E11D48]" />
                <span>Explore the Timeline</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/avengers"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.16] bg-white/[0.05] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-white/35 hover:bg-white/[0.1]"
              >
                <Shield className="h-4 w-4 text-[#E11D48]" />
                <span>Discover the Avengers</span>
              </Link>
            </div>

            {/* Minimal Apple Metric Strip */}
            <div className="mx-auto grid max-w-xl grid-cols-3 divide-x divide-white/[0.1] rounded-2xl border border-white/[0.08] bg-zinc-950/75 py-4 backdrop-blur-xl">
              <div>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {MCU_MOVIES.length}
                </p>
                <p className="font-mono-code text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                  Theatrical Films
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {MCU_CHARACTERS.length}
                </p>
                <p className="font-mono-code text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                  Hero Dossiers
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#E11D48] sm:text-3xl">2</p>
                <p className="font-mono-code text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                  Timeline Modes
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* REAL FILMSTRIP MARQUEE */}
      <section className="overflow-hidden border-b border-white/[0.08] bg-[#050507] py-8">
        <div className="animate-marquee gap-4 px-4">
          {[...marqueeMovies, ...marqueeMovies].map((movie, idx) => (
            <Link
              key={`${movie.id}-${idx}`}
              to={`/timeline?movie=${movie.id}`}
              className="w-28 shrink-0 transition duration-300 hover:-translate-y-1.5 sm:w-32"
            >
              <PosterArtwork
                title={movie.title}
                posterUrl={movie.posterUrl}
                artwork={movie.artwork}
                releaseYear={movie.releaseYear}
                size="sm"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* VERCEL / APPLE BENTO ARCHIVE GRID */}
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-code text-[11px] font-medium tracking-[0.2em] text-zinc-400 uppercase">
              Digital Museum Architecture
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Every chapter, connected.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Navigate 18 years of theatrical storytelling across release order, in-universe
            chronology, team evolution, and character networks.
          </p>
        </div>

        {/* 1. Flagship Bento: Explore the Timeline */}
        <SpotlightCard
          className="rounded-3xl p-6 sm:p-10"
          spotlightColor="rgba(225, 29, 72, 0.14)"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E11D48]/30 bg-[#E11D48]/10 px-3 py-1 text-xs font-medium text-rose-300">
                <Clock className="h-3.5 w-3.5" />
                <span>01 · Flagship Feature</span>
              </div>
              <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Explore the Timeline
              </h3>
              <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                Toggle instantly between theatrical <strong className="text-white">Release Order</strong>{' '}
                (starting with 2008’s <em>Iron Man</em>) and in-universe{' '}
                <strong className="text-white">Chronological Order</strong> (beginning in 1942 WWII
                with <em>Captain America: The First Avenger</em>). Filter by Saga, Phase, release
                year, and inspect story connections.
              </p>
              <Link
                to="/timeline"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-black transition hover:bg-zinc-200"
              >
                <span>Open Timeline Explorer</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {ironMan && (
                <Link to={`/timeline?movie=${ironMan.id}`} className="space-y-2 group">
                  <div className="font-mono-code text-[10px] tracking-wider text-zinc-400 uppercase">
                    Mode A · Release #1
                  </div>
                  <PosterArtwork
                    title={ironMan.title}
                    posterUrl={ironMan.posterUrl}
                    artwork={ironMan.artwork}
                    releaseYear={ironMan.releaseYear}
                    size="sm"
                  />
                </Link>
              )}
              {capFirst && (
                <Link to={`/timeline?movie=${capFirst.id}`} className="space-y-2 group">
                  <div className="font-mono-code text-[10px] tracking-wider text-rose-400 uppercase">
                    Mode B · Chrono #1
                  </div>
                  <PosterArtwork
                    title={capFirst.title}
                    posterUrl={capFirst.posterUrl}
                    artwork={capFirst.artwork}
                    releaseYear={capFirst.releaseYear}
                    size="sm"
                  />
                </Link>
              )}
            </div>
          </div>
        </SpotlightCard>

        {/* 2, 3, 4 Bento Row */}
        <div className="grid gap-6 md:grid-cols-3">
          <SpotlightCard className="rounded-3xl p-6">
            <Link to="/avengers" className="group flex h-full flex-col justify-between">
              <div className="space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#E11D48]">
                  <Shield className="h-4 w-4" />
                </div>
                <p className="font-mono-code text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                  02 · Team Evolution
                </p>
                <h3 className="font-display text-2xl font-bold text-white">
                  The Evolution of Avengers
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Trace six canon milestones from Manhattan (2012) through the Civil War schism,
                  Endgame, and the emergence of the New Avengers.
                </p>
              </div>
              <div className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-white">
                <span>Explore Milestones</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </Link>
          </SpotlightCard>

          <SpotlightCard className="rounded-3xl p-6" spotlightColor="rgba(245, 158, 11, 0.12)">
            <Link to="/sagas" className="group flex h-full flex-col justify-between">
              <div className="space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-amber-400">
                  <Layers className="h-4 w-4" />
                </div>
                <p className="font-mono-code text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                  03 · Two Eras
                </p>
                <h3 className="font-display text-2xl font-bold text-white">Explore the Sagas</h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Compare the Infinity Saga (Phases 1–3, six Infinity Stones) against the Multiverse
                  Saga (Phases 4–6, Incursions & alternate Earths).
                </p>
              </div>
              <div className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-white">
                <span>Compare Sagas</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </Link>
          </SpotlightCard>

          <SpotlightCard className="rounded-3xl p-6" spotlightColor="rgba(56, 189, 248, 0.14)">
            <Link to="/characters" className="group flex h-full flex-col justify-between">
              <div className="space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-sky-400">
                  <Users className="h-4 w-4" />
                </div>
                <p className="font-mono-code text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                  04 · Hero Universe
                </p>
                <h3 className="font-display text-2xl font-bold text-white">Character Universe</h3>
                <div className="flex -space-x-2 pt-1">
                  {showcaseHeroes.map((hero) =>
                    hero ? (
                      <CharacterPortrait
                        key={hero.id}
                        name={hero.name}
                        imageUrl={hero.imageUrl}
                        monogram={hero.monogram}
                        accentColor={hero.accentColor}
                        size="xs"
                        className="h-9 w-9 ring-2 ring-black"
                      />
                    ) : null
                  )}
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Browse 37 MCU dossiers with real photography, team filters, and interactive
                  relationship graphs.
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-white">
                <span>Browse Dossiers</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </Link>
          </SpotlightCard>
        </div>

        {/* 5. The Road to Doomsday + Trivia Strip */}
        <div className="grid gap-6 lg:grid-cols-12">
          <SpotlightCard
            className="rounded-3xl border-emerald-500/20 p-6 sm:p-8 lg:col-span-8"
            spotlightColor="rgba(16, 185, 129, 0.16)"
          >
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-5">
                <img
                  src="/media/posters/avengers-doomsday.jpg"
                  alt="Avengers: Doomsday poster"
                  className="hidden h-36 w-24 shrink-0 rounded-xl border border-emerald-500/30 object-cover shadow-2xl sm:block"
                />
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>05 · December 18, 2026</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    The Road to Doomsday
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-zinc-300">
                    Explore confirmed <em>Avengers: Doomsday</em> announcements and submit your own
                    theory in the <strong>What Happens Next?</strong> prediction lab.
                  </p>
                </div>
              </div>
              <Link
                to="/doomsday"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-400 px-5 py-3 text-xs font-bold text-black transition hover:bg-emerald-300"
              >
                <span>Enter Lab</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </SpotlightCard>

          <SpotlightCard
            className="rounded-3xl p-6 lg:col-span-4"
            spotlightColor="rgba(225, 29, 72, 0.14)"
          >
            <div className="flex h-full flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-rose-300 uppercase">
                  <Sparkles className="h-4 w-4 text-[#E11D48]" />
                  <span>Live Event Challenge</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">MCU Trivia Quiz</h3>
                <p className="text-sm text-zinc-400">
                  Test your knowledge of timeline order, Infinity Stones, and Avengers history
                  across 12 curated questions.
                </p>
              </div>
              <Link
                to="/quiz"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white hover:text-black"
              >
                <Compass className="h-4 w-4" />
                <span>Start Trivia Challenge</span>
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </div>
  );
}
