import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, Search, Sparkles, X } from 'lucide-react';
import { ArchiveLogo } from './ArchiveLogo';

interface NavbarProps {
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Timeline', to: '/timeline' },
  { label: 'Avengers', to: '/avengers' },
  { label: 'Characters', to: '/characters' },
  { label: 'Sagas', to: '/sagas' },
  { label: 'Doomsday', to: '/doomsday' }
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-black/75 backdrop-blur-2xl supports-[backdrop-filter]:bg-black/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => setMobileOpen(false)} className="shrink-0">
          <ArchiveLogo />
        </Link>

        {/* Desktop Apple/Vercel Floating Pill Nav */}
        <nav
          className="hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-zinc-950/80 p-1 lg:flex"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-tight transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="absolute inset-0 rounded-full bg-white/[0.1] ring-1 ring-inset ring-white/15"
                      transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-zinc-950/90 px-3.5 py-1.5 text-xs text-zinc-400 transition hover:border-white/25 hover:text-white"
            aria-label="Open global archive search"
          >
            <Search className="h-3.5 w-3.5 text-zinc-400" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="font-mono-code hidden rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-zinc-400 md:inline">
              ⌘K
            </kbd>
          </button>

          <Link
            to="/quiz"
            className="hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-black transition hover:bg-zinc-200 sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E11D48]" />
            <span>Trivia</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-zinc-300 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-black/95 px-4 py-4 backdrop-blur-2xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/quiz"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-black"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E11D48]" />
              <span>MCU Trivia Challenge</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
