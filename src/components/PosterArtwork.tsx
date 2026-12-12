import { useState } from 'react';
import type { MovieArtwork } from '../data/types';

interface PosterArtworkProps {
  title: string;
  posterUrl: string;
  artwork: MovieArtwork;
  releaseYear: number | string;
  phaseLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  minimal?: boolean;
  className?: string;
}

export function PosterArtwork({
  title,
  posterUrl,
  artwork,
  releaseYear,
  phaseLabel,
  size = 'md',
  minimal = false,
  className = ''
}: PosterArtworkProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`group relative aspect-[2/3] overflow-hidden rounded-xl border border-white/[0.1] bg-[#09090b] shadow-[0_24px_60px_rgba(0,0,0,0.85)] select-none ${className}`}
      style={{
        boxShadow: `0 24px 60px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.12)`
      }}
    >
      {!imgError ? (
        <img
          src={posterUrl}
          alt={`${title} (${releaseYear}) official theatrical poster`}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      ) : (
        <div
          className="flex h-full w-full flex-col justify-between p-4"
          style={{
            background: `radial-gradient(circle at 50% 30%, ${artwork.primaryColor}, ${artwork.secondaryColor})`
          }}
        >
          <span className="font-mono-code text-[10px] text-white/70">{artwork.catalogCode}</span>
          <span className="font-display text-sm font-bold text-white">{title}</span>
        </div>
      )}

      {/* Subtle Apple-style glass rim & bottom gradient */}
      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10" />

      {!minimal && (
        <>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent px-3 pt-10 pb-2.5 opacity-95 transition-opacity duration-300">
            {phaseLabel && (
              <p className="font-mono-code text-[9px] font-medium tracking-[0.16em] text-zinc-300 uppercase">
                {phaseLabel}
              </p>
            )}
            <p
              className={`font-display truncate leading-tight font-semibold text-white ${
                size === 'sm' ? 'text-[11px]' : size === 'lg' ? 'text-base' : 'text-xs'
              }`}
            >
              {title}
            </p>
          </div>
          <div className="pointer-events-none absolute top-2.5 right-2.5 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 backdrop-blur-md">
            <span className="font-mono-code text-[9px] font-medium text-zinc-200">
              {releaseYear}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
