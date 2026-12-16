import { useState } from 'react';
import { Sun } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  hideFallbackLabel?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  hideFallbackLabel = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClass} ${className} flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF8DE] via-[#FEF0B8] to-[#F7E396] p-6 text-center border border-[#E8DFC5]`}
        role="img"
        aria-label={alt}
      >
        {!hideFallbackLabel && (
          <>
            <Sun className="w-6 h-6 text-[#1B1915]/70 mb-2" />
            <p className="font-display text-sm text-[#1B1915] max-w-xs">{alt}</p>
          </>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${aspectClass} ${className} w-full object-cover`}
    />
  );
}
