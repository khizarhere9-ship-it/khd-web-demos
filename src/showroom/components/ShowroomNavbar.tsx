import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ThemePreference } from '../../shared/theme/useBrandTheme';
import { ThemeSwitcher } from '../../shared/theme/ThemeSwitcher';

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Experiences', to: '/categories' },
  { label: 'Studio', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

interface ShowroomNavbarProps {
  themePreference?: ThemePreference;
  resolvedTheme?: 'light' | 'dark';
  onThemeChange?: (next: ThemePreference) => void;
}

export const ShowroomNavbar: React.FC<ShowroomNavbarProps> = ({
  themePreference = 'light',
  resolvedTheme = 'light',
  onThemeChange,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sr-header">
      <div className="sr-wrap flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" aria-label="KH Digital Showroom home" onClick={() => setOpen(false)}>
          <img
            src="/assets/showroom/kh-monogram.jpg"
            alt="KH Digital Showroom monogram"
            className="h-10 w-10 rounded-[10px] border border-[var(--sr-line)] object-cover"
          />
          <span className="leading-none">
            <span className="sr-display block text-[22px] tracking-[-0.01em] text-[var(--sr-ink)]">KH Digital</span>
            <span className="mt-0.5 block text-[9.5px] font-bold uppercase tracking-[0.24em] text-[var(--sr-muted)]">
              Industry Showroom
            </span>
          </span>
        </Link>

        <nav aria-label="Showroom navigation" className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `sr-nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {onThemeChange && (
            <div className="hidden sm:block">
              <ThemeSwitcher preference={themePreference} onChange={onThemeChange} variant={resolvedTheme} compact />
            </div>
          )}
          <Link to="/contact" className="sr-btn sr-btn-sm hidden sm:inline-flex">
            <span>Start a project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--sr-line)] text-[var(--sr-ink)] lg:hidden"
          >
            {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-[var(--sr-line)] bg-[var(--sr-bg)] lg:hidden">
          <div className="sr-wrap flex flex-col py-4">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-[var(--sr-line)] py-4 text-sm font-bold uppercase tracking-[0.12em] ${
                    isActive ? 'text-[var(--sr-accent-text)]' : 'text-[var(--sr-ink)]'
                  }`
                }
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-50" />
              </NavLink>
            ))}
            <div className="mt-5 flex items-center justify-between gap-3">
              {onThemeChange && (
                <ThemeSwitcher preference={themePreference} onChange={onThemeChange} variant={resolvedTheme} />
              )}
              <Link to="/contact" onClick={() => setOpen(false)} className="sr-btn sr-btn-sm flex-1">
                Start a project
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
