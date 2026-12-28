import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackBg?: string;
  fallbackText?: string;
}

/**
 * Resilient local image wrapper with clean solid-color fallback (zero gradients).
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackBg = '#202020',
  fallbackText,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center p-4 text-center text-xs font-medium uppercase tracking-widest opacity-70 ${className}`}
        style={{ backgroundColor: fallbackBg }}
      >
        <span>{fallbackText ?? alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
