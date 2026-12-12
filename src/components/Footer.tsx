import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { ArchiveLogo } from './ArchiveLogo';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-black">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <ArchiveLogo />
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              Explore the Universe. Connect the Stories. An interactive digital archive indexing the
              Marvel Cinematic Universe theatrical timeline, Avengers milestones, character
              networks, and the road to Avengers: Doomsday.
            </p>
            <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-zinc-950/90 p-3.5 text-xs leading-relaxed text-zinc-400">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <p>
                <strong className="text-zinc-200">Unofficial Fan-Made Project:</strong> Created for
                demonstration during an online event by{' '}
                <span className="text-zinc-200">GDG On Campus, IPS Academy</span>. Not affiliated
                with, endorsed by, or officially connected to Marvel Studios, The Walt Disney
                Company, or any related organization.
              </p>
            </div>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="font-mono-code text-[11px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
              Archive Sections
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link to="/timeline" className="transition hover:text-white">
                  Timeline Explorer
                </Link>
              </li>
              <li>
                <Link to="/avengers" className="transition hover:text-white">
                  Evolution of the Avengers
                </Link>
              </li>
              <li>
                <Link to="/characters" className="transition hover:text-white">
                  Character Universe
                </Link>
              </li>
              <li>
                <Link to="/sagas" className="transition hover:text-white">
                  Saga Explorer
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="font-mono-code text-[11px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
              Interactive Labs
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link to="/doomsday" className="transition hover:text-emerald-400">
                  The Road to Doomsday & Theory Lab
                </Link>
              </li>
              <li>
                <Link to="/quiz" className="transition hover:text-white">
                  MCU Trivia Challenge
                </Link>
              </li>
            </ul>
            <p className="font-mono-code pt-3 text-[11px] text-zinc-600">
              Dataset Scope: 38 Theatrical MCU Films (2008–2026) · Schema ready for future
              Disney+ series expansion.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>The Avengers Archive · Unofficial MCU Exploration Platform</p>
          <p className="font-mono-code">GDG On Campus · IPS Academy Showcase</p>
        </div>
      </div>
    </footer>
  );
}
