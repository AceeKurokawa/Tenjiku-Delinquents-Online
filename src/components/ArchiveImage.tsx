import { useState } from 'react';

interface ArchiveImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSub?: string;
}

export function ArchiveImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Tenjiku',
  fallbackSub = 'Archival Plate',
}: ArchiveImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#191517] via-[#121216] to-[#0B0B0D] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="h-12 w-12 text-[#A61C24]/70 mb-3"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="26" stroke="currentColor" strokeWidth="1" />
          <path d="M18 32H46M32 18V46" stroke="currentColor" strokeWidth="1" />
          <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="font-display text-xl tracking-wide text-[#F2EDE6]/90">
          {fallbackTitle}
        </span>
        <span className="mt-1 text-xs text-[#A69F96]">{fallbackSub}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
