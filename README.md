# The Avengers Archive

**Explore the Universe. Connect the Stories.**

An interactive, unofficial fan-made digital archive for exploring the Marvel Cinematic Universe and adjacent Marvel live-action and animated continuities, covering 38 theatrical MCU films (2008-2026), 19 MCU Disney+ series and specials, 13 Sony Spider-Man and SSU films, and 13 Fox X-Men films. Features dual timeline ordering, the evolution of the Avengers, character relationship networks, the Infinity & Multiverse Sagas, an interactive MCU Trivia Challenge, and *The Road to Doomsday* prediction lab.

> **Disclaimer:** This is an unofficial, fan-made project created for demonstration during an online event organized by **GDG On Campus, IPS Academy**. It is not affiliated with, endorsed by, or officially connected to Marvel Studios, The Walt Disney Company, or any related organization.

---

## Key Features

- **Timeline Explorer (`/timeline`)**
  - Switch live between **Mode A: Release Order** and **Mode B: In-Universe Chronological Order**, persisted in `localStorage`.
  - Filter across **MCU Films & Series (57)**, **MCU Films (38)**, **Disney+ Series (19)**, **Sony Spider-Man & SSU (13)**, **Fox X-Men (13)**, and **All Multiverse (83)** with non-MCU continuities clearly badged.
  - Filter by Saga, Phase (1-6), Release Year, and Search by title, universe, or character.
  - Vertical architectural spine with alternating nodes, multiversal chronology labels, and rich Movie Detail dossiers with **Important Story Connections** and timeline-aware Previous/Next navigation.
- **The Evolution of the Avengers (`/avengers`)**
  - Six structured canon milestones tracing the team from Manhattan (2012) through the Civil War schism, Endgame, Sam Wilson’s Captain America, and *Thunderbolts\** / New Avengers.
- **Character Universe (`/characters`)**
  - Browse 30+ indexed character dossiers filtered by team (`Avengers`, `Guardians of the Galaxy`, `Other Teams`, `Independent`).
  - Interactive SVG **Canon Relationship Graph** allowing direct navigation between connected characters and filmographies.
- **Saga Explorer (`/sagas`)**
  - Independent exploration of the **Infinity Saga** (including all six Infinity Stones) and **Multiverse Saga**, plus a side-by-side comparison table.
- **The Road to Doomsday (`/doomsday`)**
  - Separates confirmed public announcements for *Avengers: Doomsday* (December 18, 2026) from community speculation.
  - **What Happens Next?** theory submission form and live upvoting persisted in `localStorage`.
- **MCU Trivia Challenge (`/quiz`)**
  - 12 curated questions across Movie Order, Character Appearances, Story Events, Infinity Stones, and Avengers History with live score, explanations, and rank evaluation.
- **Global Quick Search (`Ctrl+K` / `Cmd+K`)**
  - Instant search modal across both films and characters from anywhere in the app.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router (`react-router-dom`)
- **Animations & Smooth Scroll:** Framer Motion (`framer-motion`) + Lenis (`lenis`)
- **Icons:** Lucide React (`lucide-react`)
- **Artwork & Photography:** Official MCU theatrical movie posters (`public/media/posters/`) and MCU character portraits (`public/media/characters/`) sourced from Wikipedia/Wikimedia with automatic fallback cards.

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Locally (Development)

```bash
npm run dev
```

Open the local Vite URL shown in the terminal (typically `http://localhost:5173`).

### 3. Build for Production

```bash
npm run build
```

This runs TypeScript typechecking (`tsc -b`) and outputs the production bundle to `dist/`.

### 4. Preview Production Build

```bash
npm run preview
```

---

## Deployment

Because this is a static single-page React application (SPA), it deploys cleanly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**:

- **Vercel / Netlify:** Connect the repository, set build command to `npm run build`, and output directory to `dist`. Add a SPA rewrite rule (`/* -> /index.html`) so direct routes like `/timeline` resolve properly on refresh.
  - For Netlify: add a `public/_redirects` file with `/* /index.html 200`.
  - For Vercel: add `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`.

---

## Updating Movie & Character Data

All archive content lives in cleanly typed TypeScript modules inside `src/data/`:

- `src/data/types.ts`: Core schemas (`ArchiveEntry`, `CharacterProfile`, `DoomsdayTheory`, etc.) with `continuity`, `universeLabel`, `isCanonicalMcu`, `episodeCount`, and `platform` metadata.
- `src/data/movies.ts`: Complete theatrical MCU filmography (`MCU_MOVIES`).
- `src/data/seriesAndAdjacent.ts`: MCU Disney+ series & specials (`MCU_SERIES`), Sony Marvel (`SONY_MARVEL_MOVIES`), and 20th Century Fox X-Men (`FOX_XMEN_MOVIES`). To add a new movie or Disney+ series:
  1. Append a new `ArchiveEntry` object with a unique `id`, accurate `releaseDate`, `releaseOrder`, and `chronologicalPosition`.
  2. Link related `characters` and `importantConnections` IDs.
- `src/data/characters.ts`: Hero/villain profiles (`MCU_CHARACTERS`) and `CHARACTER_DISPLAY_FALLBACKS`.
- `src/data/avengersEvolution.ts`: Team evolution milestones.
- `src/data/sagas.ts`: Infinity Stones, Saga turning points, and comparison rows.
- `src/data/doomsday.ts`: Confirmed public facts, rewatch context, and seed theories.
- `src/data/quiz.ts`: Trivia questions.
