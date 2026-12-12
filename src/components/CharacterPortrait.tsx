import { useState } from 'react';

interface CharacterPortraitProps {
  name: string;
  imageUrl: string;
  monogram: string;
  accentColor: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export function CharacterPortrait({
  name,
  imageUrl,
  monogram,
  accentColor,
  size = 'md',
  className = ''
}: CharacterPortraitProps) {
  const [imgError, setImgError] = useState(false);

  const sizeClasses =
    size === 'xs'
      ? 'h-8 w-8 rounded-full'
      : size === 'sm'
        ? 'h-12 w-12 rounded-xl'
        : size === 'lg'
          ? 'aspect-[4/5] w-full rounded-2xl'
          : 'aspect-[4/3] w-full rounded-xl';

  return (
    <div
      className={`relative overflow-hidden border border-white/[0.1] bg-[#09090b] shrink-0 ${sizeClasses} ${className}`}
    >
      {!imgError ? (
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        />
      ) : (
        <div
          className="font-mono-code flex h-full w-full items-center justify-center font-bold text-white"
          style={{
            background: `linear-gradient(135deg, ${accentColor}55, #09090b)`
          }}
        >
          {monogram}
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
    </div>
  );
}
