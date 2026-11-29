import { useState } from 'react';
import { MEDIA_ASSETS } from '../data/media';
import type { MediaKey } from '../data/business';

interface PranaEmblemProps {
  className?: string;
}

export function PranaEmblem({ className = 'w-7 h-7' }: PranaEmblemProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 3.5C20.2 10.6 25.4 15.8 32.5 18C25.4 20.2 20.2 25.4 18 32.5C15.8 25.4 10.6 20.2 3.5 18C10.6 15.8 15.8 10.6 18 3.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M18 8.5L21 15L27.5 18L21 21L18 27.5L15 21L8.5 18L15 15L18 8.5Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <circle cx="18" cy="18" r="2.2" fill="currentColor" />
    </svg>
  );
}

interface SanctuaryImageProps {
  mediaKey: MediaKey;
  alt?: string;
  className?: string;
  priority?: boolean;
}

export function SanctuaryImage({
  mediaKey,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
}: SanctuaryImageProps) {
  const [failed, setFailed] = useState(false);
  const asset = MEDIA_ASSETS[mediaKey];

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE9DF] via-[#E5DDD0] to-[#D8CBB8] text-[#5C554E] p-6 text-center"
        role="img"
        aria-label={alt ?? asset.alt}
      >
        <PranaEmblem className="w-9 h-9 text-[#A8834B] mb-2 opacity-80" />
        <span className="font-serif text-lg tracking-wide text-[#1F1B18]">Prana Sanctuary</span>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={alt ?? asset.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
