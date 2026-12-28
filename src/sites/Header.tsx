import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import type { SiteConfig } from './types';
import { useCart } from './cartStore';
import { autoMark } from './util';
import { SmartLink } from './SmartLink';

export interface NavItem {
  id: string;
  label: string;
}

interface HeaderProps {
  config: SiteConfig;
  categoryTitle: string;
  navItems: NavItem[];
  onNav: (id: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  scrolled: boolean;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  categoryTitle,
  navItems,
  onNav,
  theme,
  onToggleTheme,
  scrolled,
  menuOpen,
  setMenuOpen,
}) => {
  const cart = useCart();
  const mark = config.mark ?? autoMark(config.brand);
  const links = navItems.slice(0, 5);
  const cartBtnRef = useRef<HTMLButtonElement>(null);

  // Replay the badge pulse with a class toggle instead of remounting the button
  // (remounting dropped focus and re-triggered the icon animation on every add).
  useEffect(() => {
    const el = cartBtnRef.current;
    if (!el || cart.pulse === 0) return;
    el.classList.remove('is-pulse');
    void el.offsetWidth;
    el.classList.add('is-pulse');
    const timer = window.setTimeout(() => el.classList.remove('is-pulse'), 620);
    return () => window.clearTimeout(timer);
  }, [cart.pulse]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`ks-head ${scrolled ? 'is-stuck' : ''}`}>
        <div className="ks-wrap ks-head-in">
          <a
            href="#top"
            className="ks-brand"
            aria-label={`${config.brand} — back to top`}
            onClick={(e) => {
              e.preventDefault();
              onNav('top');
            }}
          >
            <span className="ks-mark">{mark}</span>
            <span className="ks-brand-text">
              <span className="ks-head-name">{config.brand}</span>
              <span className="ks-head-sub">{categoryTitle}</span>
            </span>
          </a>

          <nav className="ks-nav" aria-label="Page sections">
            {links.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNav(n.id);
                }}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="ks-head-actions">
            <button type="button" className="ks-icon-btn ks-theme-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
              {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </button>
            <button
              ref={cartBtnRef}
              type="button"
              className="ks-icon-btn ks-cart-btn"
              onClick={() => cart.setOpen(true)}
              aria-label={`Open ${config.cart.label} — ${cart.count} items`}
            >
              <ShoppingBag aria-hidden="true" />
              <span className="ks-cart-btn-label">{config.cart.label}</span>
              <span className="ks-badge">{cart.count}</span>
            </button>
            {config.navCta ? (
              <SmartLink href={config.navCta.href} onAnchor={onNav} className="ks-btn ks-btn-sm ks-head-cta">
                {config.navCta.label}
                <ArrowUpRight aria-hidden="true" />
              </SmartLink>
            ) : null}
            <button type="button" className="ks-icon-btn ks-burger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="ks-menu" role="dialog" aria-modal="true" aria-label={`${config.brand} menu`}>
          <div className="ks-wrap ks-menu-top">
            <span className="ks-brand">
              <span className="ks-mark">{mark}</span>
              <span className="ks-head-name">{config.brand}</span>
            </span>
            <button type="button" className="ks-icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="ks-wrap ks-menu-body">
            <nav className="ks-menu-links" aria-label="Mobile navigation">
              <a
                href="#top"
                style={{ '--ks-d': '0ms' } as React.CSSProperties}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  window.setTimeout(() => onNav('top'), 40);
                }}
              >
                <span className="ks-menu-label">Home</span>
                <span>01</span>
              </a>
              {links.map((n, i) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  style={{ '--ks-d': `${(i + 1) * 55}ms` } as React.CSSProperties}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    window.setTimeout(() => onNav(n.id), 40);
                  }}
                >
                  <span className="ks-menu-label">{n.label}</span>
                  <span>{String(i + 2).padStart(2, '0')}</span>
                </a>
              ))}
            </nav>
            <div className="ks-menu-foot">
              <button type="button" className="ks-btn ks-btn-sm" onClick={onToggleTheme}>
                {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
                {theme === 'dark' ? 'Light' : 'Dark'} theme
              </button>
              <button
                type="button"
                className="ks-btn ks-btn-sm ks-btn-accent"
                onClick={() => {
                  setMenuOpen(false);
                  cart.setOpen(true);
                }}
              >
                <ShoppingBag aria-hidden="true" />
                {config.cart.label} ({cart.count})
              </button>
              {config.navCta ? (
                <SmartLink
                  href={config.navCta.href}
                  className="ks-btn ks-btn-sm ks-btn-line"
                  onAnchor={(id) => {
                    setMenuOpen(false);
                    window.setTimeout(() => onNav(id), 40);
                  }}
                >
                  {config.navCta.label}
                  <ArrowUpRight aria-hidden="true" />
                </SmartLink>
              ) : null}
            </div>
            <p className="ks-menu-credit">
              © 2026 {config.brand} · Crafted by <b>Khizar Hayat</b> — <b>KH Digital</b>
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
};
