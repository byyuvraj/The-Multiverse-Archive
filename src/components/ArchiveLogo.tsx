interface ArchiveLogoProps {
  compact?: boolean;
  className?: string;
}

export function ArchiveLogo({ compact = false, className = '' }: ArchiveLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Bespoke geometric chevron-prism monogram (distinct from any official studio emblem) */}
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 bg-[#0D1018] shadow-[0_0_20px_rgba(225,29,72,0.22)]">
        <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M20 5L33 32H27.2L20 16.5L12.8 32H7L20 5Z" fill="#F8FAFC" />
          <path d="M12.5 25.5H27.5L25.4 29H14.6L12.5 25.5Z" fill="#E11D48" />
          <circle cx="20" cy="5.5" r="2" fill="#E11D48" />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm font-extrabold tracking-[0.16em] text-white uppercase sm:text-base">
            The Avengers <span className="text-[#E11D48]">Archive</span>
          </span>
          <span className="font-mono-code mt-0.5 text-[10px] tracking-[0.22em] text-slate-400 uppercase">
            Earth-616 · Unofficial Index
          </span>
        </div>
      )}
    </div>
  );
}
