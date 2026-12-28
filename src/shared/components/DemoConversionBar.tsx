import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageSquare, X } from 'lucide-react';
import { buildDemoInquiryUrl } from '../../config/business-contact';

import { ThemePreference } from '../theme/useBrandTheme';
import { ThemeSwitcher } from '../theme/ThemeSwitcher';

interface DemoConversionBarProps {
  brandName: string;
  categoryName: string;
  position?: 'bottom-left' | 'top';
  themePreference?: ThemePreference;
  onThemeChange?: (next: ThemePreference) => void;
}

/**
 * Slim, dismissible KH Digital Showroom conversion bar.
 * Placed at bottom-left on /restaurant so it never overlaps k_H Navbar, Cart Drawer,
 * Product Modal, or the bottom-right Chef Junior launcher.
 * Zero gradients, zero emojis.
 */
export const DemoConversionBar: React.FC<DemoConversionBarProps> = ({
  brandName,
  categoryName,
  position = 'bottom-left',
  themePreference,
  onThemeChange,
}) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const waUrl = buildDemoInquiryUrl(brandName, categoryName);

  if (position === 'bottom-left') {
    return (
      <aside
        aria-label="KH Digital Showroom Demo Bar"
        className="fixed bottom-4 left-4 z-30 flex max-w-[calc(100vw-6.5rem)] items-center gap-2 rounded-md border border-[#34312B] bg-[#0B0B0B] px-2.5 py-2 text-xs text-[#F5F2EA] shadow-lg sm:max-w-none sm:gap-3 sm:px-3"
      >
        <img
          src="/assets/showroom/kh-monogram.jpg"
          alt="KH Digital Showroom"
          className="hidden h-6 w-6 rounded-sm border border-[#34312B] object-cover sm:block"
        />
        <span className="hidden text-[#AAA69D] md:inline">
          Demo by <strong className="font-semibold text-[#C9A45C]">KH Digital Showroom</strong>
        </span>
        <Link
          to="/categories"
          className="inline-flex min-h-[32px] items-center gap-1 rounded-sm border border-[#34312B] bg-[#151515] px-2.5 py-1 text-xs font-medium text-[#F5F2EA] transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Showroom</span>
        </Link>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-sm bg-[#C9A45C] px-2.5 py-1 text-xs font-semibold text-[#0B0B0B] transition-colors hover:bg-[#E0C58A]"
        >
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Get this site</span>
        </a>
        {themePreference && onThemeChange && (
          <ThemeSwitcher preference={themePreference} onChange={onThemeChange} variant="dark" compact />
        )}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss showroom bar"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-[#AAA69D] transition-colors hover:bg-[#202020] hover:text-[#F5F2EA]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="KH Digital Showroom Demo Bar"
      className="flex flex-wrap items-center justify-between gap-2 border-b border-[#34312B] bg-[#0B0B0B] px-4 py-2 text-xs text-[#F5F2EA]"
    >
      <div className="flex items-center gap-2">
        <img
          src="/assets/showroom/kh-monogram.jpg"
          alt="KH Digital Showroom"
          className="h-5 w-5 rounded-sm border border-[#34312B] object-cover"
        />
        <span className="text-[#AAA69D]">
          Demo by <strong className="font-semibold text-[#C9A45C]">KH Digital Showroom</strong>
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Link
          to="/categories"
          className="inline-flex items-center gap-1 rounded-sm border border-[#34312B] bg-[#151515] px-2.5 py-1 font-medium text-[#F5F2EA] hover:border-[#C9A45C]"
        >
          <ArrowLeft className="h-3 w-3" aria-hidden="true" />
          <span>Back to showroom</span>
        </Link>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-sm bg-[#C9A45C] px-2.5 py-1 font-semibold text-[#0B0B0B] hover:bg-[#E0C58A]"
        >
          <MessageSquare className="h-3 w-3" aria-hidden="true" />
          <span>Get this website</span>
        </a>
        {themePreference && onThemeChange && (
          <ThemeSwitcher preference={themePreference} onChange={onThemeChange} variant="dark" compact />
        )}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss showroom bar"
          className="inline-flex h-6 w-6 items-center justify-center rounded-sm text-[#AAA69D] hover:bg-[#202020] hover:text-[#F5F2EA]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
};
