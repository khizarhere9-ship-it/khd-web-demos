import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, MessageSquare, Phone, X } from 'lucide-react';
import { BrandMark } from '../components/BrandLogo';
import { BUSINESS_CONTACT, buildDemoInquiryUrl } from '../../config/business-contact';

type BrandVariant = React.ComponentProps<typeof BrandMark>['variant'];

export interface KitNavLink {
  label: string;
  to: string;
  end?: boolean;
}

interface SiteHeaderProps {
  brandName: string;
  categoryName: string;
  mark: BrandVariant;
  homePath: string;
  nav: KitNavLink[];
  secondaryNav?: KitNavLink[];
  center?: boolean;
  announcement?: string;
  cartPath?: string;
  cartCount?: number;
  cta?: { label: string; to: string };
  wordmarkClass?: string;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  brandName,
  categoryName,
  mark,
  homePath,
  nav,
  secondaryNav = [],
  center = false,
  announcement,
  cartPath,
  cartCount,
  cta,
  wordmarkClass = 'text-[19px]',
}) => {
  const [open, setOpen] = useState(false);
  const allLinks = [...nav, ...secondaryNav];

  const Logo = ({ centered = false }: { centered?: boolean }) => (
    <Link
      to={homePath}
      className={`inline-flex items-center gap-2.5 ${centered ? 'justify-center' : ''}`}
      aria-label={`${brandName} home`}
    >
      <BrandMark variant={mark} className="h-6 w-6 shrink-0 text-current" />
      <span className={`ik-display leading-none tracking-[0.14em] uppercase ${wordmarkClass}`}>{brandName}</span>
    </Link>
  );

  const CartLink = () =>
    cartPath ? (
      <Link to={cartPath} className="ik-link border-0 pb-0" aria-label={`Shopping bag with ${cartCount ?? 0} items`}>
        <span>Bag</span>
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--ik-accent)] px-1.5 text-[10px] font-bold text-[var(--ik-accent-ink)] tabular-nums">
          {cartCount ?? 0}
        </span>
      </Link>
    ) : null;

  return (
    <header className="ik-header">
      {announcement && <div className="ik-announce">{announcement}</div>}

      {/* Desktop — Centered layout */}
      {center ? (
        <div className="ik-wrap hidden h-[82px] grid-cols-[1fr_auto_1fr] items-center gap-6 lg:grid">
          <nav aria-label={`${brandName} navigation`} className="flex items-center gap-6">
            {nav.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `ik-nav-link ${isActive ? 'active' : ''}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <Logo centered />
          <div className="flex items-center justify-end gap-5">
            {secondaryNav.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `ik-nav-link ${isActive ? 'active' : ''}`}>
                {l.label}
              </NavLink>
            ))}
            <CartLink />
            {cta && (
              <Link to={cta.to} className="ik-btn ik-btn-sm">
                {cta.label}
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className="ik-wrap hidden h-[76px] items-center justify-between gap-6 lg:flex">
          <Logo />
          <nav aria-label={`${brandName} navigation`} className="flex items-center gap-6 xl:gap-7">
            {allLinks.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `ik-nav-link ${isActive ? 'active' : ''}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <CartLink />
            {cta && (
              <Link to={cta.to} className="ik-btn ik-btn-sm">
                {cta.label}
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Mobile / tablet bar */}
      <div className="ik-wrap flex h-[64px] items-center justify-between gap-3 lg:hidden">
        <Logo />
        <div className="flex items-center gap-3">
          {cartPath && (
            <Link to={cartPath} className="inline-flex h-10 items-center gap-1.5 border border-[var(--ik-line)] px-3 text-[11px] font-bold uppercase tracking-wider">
              Bag <span className="tabular-nums">({cartCount ?? 0})</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="ik-icon-btn"
          >
            {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label={`${brandName} mobile navigation`} className="border-t border-[var(--ik-line)] bg-[var(--ik-bg)] lg:hidden">
          <div className="ik-wrap flex flex-col py-4">
            <div className="flex flex-col">
              {allLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-[var(--ik-line)] py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] ${
                      isActive ? 'text-[var(--ik-accent-text,var(--ik-accent))]' : ''
                    }`
                  }
                >
                  <span>{l.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                </NavLink>
              ))}
            </div>
            {cta && (
              <Link to={cta.to} onClick={() => setOpen(false)} className="ik-btn mt-5 w-full">
                {cta.label}
              </Link>
            )}
            <p className="mt-4 text-[11px] uppercase tracking-[0.16em] ik-muted">
              {categoryName} · {brandName}
            </p>
          </div>
        </nav>
      )}
    </header>
  );
};

interface SiteFooterProps {
  brandName: string;
  categoryName: string;
  mark: BrandVariant;
  tagline: string;
  nav: KitNavLink[];
  secondaryNav?: KitNavLink[];
  note?: string;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({
  brandName,
  categoryName,
  mark,
  tagline,
  nav,
  secondaryNav = [],
  note,
}) => (
  <footer className="ik-footer">
    <div className="ik-wrap grid gap-10 py-14 md:py-20 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="flex items-center gap-3">
          <BrandMark variant={mark} className="h-7 w-7" />
          <span className="ik-display text-2xl uppercase tracking-[0.14em]">{brandName}</span>
        </div>
        <p className="mt-5 max-w-sm text-sm leading-relaxed opacity-75">{tagline}</p>
        <p className="mt-4 max-w-sm text-xs leading-relaxed opacity-50">
          {note || 'Fictional frontend demonstration built for KH Digital Showroom. Names, pricing, bookings and availability are sample data only.'}
        </p>
      </div>
      <div className="lg:col-span-2">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-55">Explore</h3>
        <ul className="mt-4 space-y-2.5 text-sm">
          {nav.map((l) => (
            <li key={l.to}>
              <Link to={l.to}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-2">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-55">More</h3>
        <ul className="mt-4 space-y-2.5 text-sm">
          {secondaryNav.map((l) => (
            <li key={l.to}>
              <Link to={l.to}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-3">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-55">Direct Line</h3>
        <div className="mt-4 space-y-2.5 text-sm">
          <a href={BUSINESS_CONTACT.phoneHref} className="flex items-center gap-2.5 tabular-nums">
            <Phone className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            {BUSINESS_CONTACT.phoneDisplay}
          </a>
          <a href={BUSINESS_CONTACT.emailHref} className="block break-all opacity-80">{BUSINESS_CONTACT.email}</a>
        </div>
        <a
          href={buildDemoInquiryUrl(brandName, categoryName)}
          target="_blank"
          rel="noopener noreferrer"
          className="ik-btn ik-btn-sm mt-5"
        >
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Request This Website</span>
        </a>
      </div>
    </div>
    <div className="border-t border-white/15">
      <div className="ik-wrap flex flex-col gap-2 py-5 text-[11px] uppercase tracking-[0.14em] opacity-60 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {brandName} · {categoryName}</span>
        <span>Demo Experience · KH Digital Showroom</span>
      </div>
    </div>
  </footer>
);

export const Marquee: React.FC<{ items: string[]; className?: string }> = ({ items, className = '' }) => {
  const [held, setHeld] = useState(false);
  const release = () => setHeld(false);
  return (
    <div
      className={`ik-marquee border-y border-[var(--ik-line)] py-4 ${held ? 'is-held' : ''} ${className}`}
      aria-hidden="true"
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') setHeld(true);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
      onTouchStart={() => setHeld(true)}
      onTouchEnd={release}
      onTouchCancel={release}
    >
      <div className="ik-marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={`${item}-${i}`} className="ik-display mx-6 inline-flex items-center gap-6 text-xl uppercase tracking-[0.08em] sm:text-2xl">
            {item}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--ik-accent)]" />
          </span>
        ))}
      </div>
    </div>
  );
};

export const DemoNotice: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`rounded-[max(2px,calc(var(--ik-radius)-4px))] border border-[var(--ik-line)] bg-[var(--ik-surface)] px-4 py-3 text-xs leading-relaxed ik-muted ${className}`}>
    {children}
  </p>
);

export const SubPageHeader: React.FC<{
  eyebrow: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}> = ({ eyebrow, title, lead, children }) => (
  <section className="border-b border-[var(--ik-line)] bg-[var(--ik-surface-2)] py-14 md:py-20">
    <div className="ik-wrap">
      <p className="ik-eyebrow">{eyebrow}</p>
      <h1 className="ik-display mt-3 max-w-4xl text-4xl sm:text-5xl md:text-6xl">{title}</h1>
      {lead && <p className="mt-4 max-w-2xl text-sm leading-relaxed ik-muted sm:text-base">{lead}</p>}
      {children}
    </div>
  </section>
);
