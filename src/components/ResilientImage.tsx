import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackLabel }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#070B19] px-4 py-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-5 w-5 text-sky-400/70" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-300">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
