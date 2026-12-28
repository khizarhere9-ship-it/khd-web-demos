import React from 'react';

interface BrandMarkProps {
  variant:
    | 'clothing'
    | 'jewellery'
    | 'salon'
    | 'perfume'
    | 'gym'
    | 'real-estate'
    | 'architecture'
    | 'clinic'
    | 'education'
    | 'hotel'
    | 'travel'
    | 'automobile'
    | 'events'
    | 'agency';
  className?: string;
}

/**
 * Distinct geometric SVG monogram marks for each of the 14 fictional businesses.
 * Zero KH monogram reuse, zero gradients, zero emojis.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant,
  className = 'h-7 w-7',
}) => {
  const stroke = 'currentColor';
  switch (variant) {
    case 'clothing':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" stroke={stroke} strokeWidth="1.4" />
          <path d="M9 23L16 8L23 23M11.5 18H20.5" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'jewellery':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="16,3 28,16 16,29 4,16" stroke={stroke} strokeWidth="1.4" />
          <polygon points="16,9 22,16 16,23 10,16" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case 'salon':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke={stroke} strokeWidth="1.3" />
          <path d="M16 6V26M9 12L16 19L23 12" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case 'perfume':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="5" width="8" height="4" stroke={stroke} strokeWidth="1.3" />
          <rect x="9" y="11" width="14" height="16" rx="2" stroke={stroke} strokeWidth="1.3" />
          <circle cx="16" cy="19" r="3" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case 'gym':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="10" width="4" height="12" fill={stroke} />
          <rect x="24" y="10" width="4" height="12" fill={stroke} />
          <rect x="8" y="14.5" width="16" height="3" fill={stroke} />
        </svg>
      );
    case 'real-estate':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 27V13L16 5L27 13V27H5Z" stroke={stroke} strokeWidth="1.5" />
          <path d="M13 27V18H19V27" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'architecture':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M6 26V6H22" stroke={stroke} strokeWidth="1.8" />
          <path d="M12 26V14H26" stroke={stroke} strokeWidth="1.4" />
        </svg>
      );
    case 'clinic':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" stroke={stroke} strokeWidth="1.6" />
          <path d="M16 10V22M10 16H22" stroke={stroke} strokeWidth="2.2" />
        </svg>
      );
    case 'education':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 6L28 12L16 18L4 12L16 6Z" stroke={stroke} strokeWidth="1.5" />
          <path d="M8 15V22C8 22 12 25 16 25C20 25 24 22 24 22V15" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'hotel':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M6 26H26M9 26V11C9 7.5 12.1 5 16 5C19.9 5 23 7.5 23 11V26" stroke={stroke} strokeWidth="1.4" />
          <circle cx="16" cy="14" r="2.5" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case 'travel':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke={stroke} strokeWidth="1.4" />
          <polygon points="16,7 19,16 16,25 13,16" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case 'automobile':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="6,8 16,26 26,8" stroke={stroke} strokeWidth="1.8" />
          <line x1="11" y1="8" x2="21" y2="8" stroke={stroke} strokeWidth="1.8" />
        </svg>
      );
    case 'events':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="12.5" cy="16" r="7.5" stroke={stroke} strokeWidth="1.3" />
          <circle cx="19.5" cy="16" r="7.5" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case 'agency':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M7 25V7L25 25V7" stroke={stroke} strokeWidth="2.2" />
        </svg>
      );
  }
};
