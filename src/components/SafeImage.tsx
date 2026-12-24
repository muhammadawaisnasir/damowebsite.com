import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

/**
 * Resilient hospitality image container with zero-broken-image fallback.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel = 'Royal Jasmine Hotel',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E8E3D8] text-[#4E6256] p-6 text-center ${className}`}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-70"
        >
          <path
            d="M14 4C16 7 16.4 9.5 14 12C11.6 9.5 12 7 14 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M23.5 11C21 13.5 18.8 14.4 15.8 13C17.4 10 20 9.6 23.5 11Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M19.8 22.5C17 21 15.3 19 15.2 15.6C18.5 16 19.9 18.4 19.8 22.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M8.2 22.5C8.1 18.4 9.5 16 12.8 15.6C12.7 19 11 21 8.2 22.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M4.5 11C8 9.6 10.6 10 12.2 13C9.2 14.4 7 13.5 4.5 11Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-serif text-lg text-[#182C23]">{fallbackLabel}</span>
        <span className="text-xs text-[#525650] mt-1">Photograph slot</span>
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
