import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ThemePreference } from '../../shared/theme/useBrandTheme';
import { ThemeSwitcher } from '../../shared/theme/ThemeSwitcher';

const LINKS = [
  { label: 'Home', to: '/', hint: 'Cover' },
  { label: 'Experiences', to: '/categories', hint: '16 worlds' },
  { label: 'Studio', to: '/about', hint: 'Approach' },
  { label: 'Contact', to: '/contact', hint: 'Start a project' },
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
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
      setScrolled((prev) => {
        const next = window.scrollY > 10;
        return prev === next ? prev : next;
      });
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`sr-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="sr-wrap sr-header-inner">
        <Link to="/" className="sr-brand" aria-label="KH Digital Showroom home" onClick={() => setOpen(false)}>
          <span className="sr-brand-mark">
            <img src="/assets/showroom/kh-monogram.jpg" alt="" />
          </span>
          <span>
            <span className="sr-brand-name">KH Digital</span>
            <span className="sr-brand-sub">The Showroom · 16 Worlds</span>
          </span>
        </Link>

        <nav aria-label="Showroom navigation" className="sr-nav">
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

        <div className="sr-header-actions">
          {onThemeChange && (
            <div className="sr-header-theme">
              <ThemeSwitcher
                preference={themePreference}
                onChange={onThemeChange}
                variant={resolvedTheme}
                compact
                surface="showroom"
              />
            </div>
          )}
          <Link to="/contact" className="sr-btn sr-btn-sm sr-header-cta">
            <span>Start a project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="showroom-mobile-nav"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="sr-menu-btn"
          >
            {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </div>

      <span ref={progressRef} className="sr-progress" aria-hidden="true" />

      {open && (
        <nav id="showroom-mobile-nav" aria-label="Mobile navigation" className="sr-mobile">
          <div className="sr-wrap sr-mobile-inner">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `sr-mobile-link ${isActive ? 'active' : ''}`}
              >
                <span>{link.label}</span>
                <small>{link.hint}</small>
              </NavLink>
            ))}
            <div className="sr-mobile-foot">
              {onThemeChange && (
                <ThemeSwitcher
                  preference={themePreference}
                  onChange={onThemeChange}
                  variant={resolvedTheme}
                  surface="showroom"
                />
              )}
              <Link to="/contact" onClick={() => setOpen(false)} className="sr-btn sr-btn-sm">
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
