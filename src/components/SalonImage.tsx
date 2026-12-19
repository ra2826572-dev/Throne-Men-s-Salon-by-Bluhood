import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SalonImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'lazy',
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-gutter-sm bg-gradient-to-br from-dark-surface-container-high via-dark-surface-container to-dark-surface-container-lowest text-dark-on-surface-variant p-gutter-lg text-center"
      >
        <div className="w-11 h-11 rounded-sm border border-dark-outline-variant bg-dark-surface-container-lowest/70 flex items-center justify-center text-dark-primary">
          <Scissors className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-label text-label-md uppercase tracking-widest text-dark-on-surface-variant">
          {fallbackLabel || "Throne Men's Salon"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
