import React from 'react';

interface VerifiedBadgeProps {
  className?: string;
}

/**
 * Brand-only blue verification-style checkmark badge for Chef Junior.
 * Visual identity accent only — not a claim of external platform verification.
 */
export const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({ className = 'h-4 w-4' }) => (
  <span
    className={`inline-flex shrink-0 items-center justify-center rounded-full bg-kh-chefBlue text-white kh-blue-verified-glow ${className}`}
    title="Official k_H Assistant Badge"
    aria-label="k_H Assistant verified style badge"
  >
    <svg viewBox="0 0 16 16" fill="none" className="h-[68%] w-[68%]" aria-hidden="true">
      <path
        d="M3.5 8.2L6.6 11.3L12.5 4.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);
