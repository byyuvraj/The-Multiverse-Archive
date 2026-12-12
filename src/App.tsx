import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const TimelinePage = lazy(() =>
  import('./pages/TimelinePage').then((m) => ({ default: m.TimelinePage }))
);
const AvengersPage = lazy(() =>
  import('./pages/AvengersPage').then((m) => ({ default: m.AvengersPage }))
);
const CharactersPage = lazy(() =>
  import('./pages/CharactersPage').then((m) => ({ default: m.CharactersPage }))
);
const SagasPage = lazy(() =>
  import('./pages/SagasPage').then((m) => ({ default: m.SagasPage }))
);
const DoomsdayPage = lazy(() =>
  import('./pages/DoomsdayPage').then((m) => ({ default: m.DoomsdayPage }))
);
const QuizPage = lazy(() =>
  import('./pages/QuizPage').then((m) => ({ default: m.QuizPage }))
);

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-black">
      <div className="flex items-center gap-3 rounded-full border border-white/[0.1] bg-zinc-950 px-4 py-2 text-xs text-zinc-400">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#E11D48]" />
        <span className="font-mono-code tracking-wider uppercase">Loading Archive Module</span>
      </div>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/avengers" element={<AvengersPage />} />
            <Route path="/characters" element={<CharactersPage />} />
            <Route path="/sagas" element={<SagasPage />} />
            <Route path="/doomsday" element={<DoomsdayPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
