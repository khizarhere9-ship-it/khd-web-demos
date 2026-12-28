import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { SiteConfig } from './types';
import { BUSINESS_CONTACT, buildWhatsAppUrl } from '../config/business-contact';
import { autoMark } from './util';
import type { NavItem } from './Header';

interface FooterProps {
  config: SiteConfig;
  categoryTitle: string;
  navItems: NavItem[];
  onNav: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ config, categoryTitle, navItems, onNav }) => {
  const mark = config.mark ?? autoMark(config.brand);
  const wa = buildWhatsAppUrl(
    `Assalam o Alaikum ${config.brand}, I visited your website concept and would like to know more.`
  );
  const wordWrapRef = useRef<HTMLDivElement>(null);
  const wordTextRef = useRef<HTMLSpanElement>(null);

  // Dynamically fit the watermark brand wordmark so it never clips on any site/font/viewport.
  useLayoutEffect(() => {
    const wrap = wordWrapRef.current;
    const text = wordTextRef.current;
    if (!wrap || !text) return;

    let rafId = 0;
    let active = true;

    const fit = () => {
      if (!active) return;
      const avail = wrap.clientWidth;
      if (avail <= 0) return;
      const basePx = 100;
      text.style.fontSize = `${basePx}px`;
      const measured = Math.max(text.scrollWidth, text.getBoundingClientRect().width);
      if (measured <= 0) return;
      // Leave slight breathing room (0.90) for display font swashes, italic overhang, and text-stroke.
      const target = Math.min(200, Math.max(24, (avail * 0.9 * basePx) / measured));
      text.style.fontSize = `${target.toFixed(1)}px`;
    };

    const scheduleFit = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(fit);
    };

    fit();
    const ro = new ResizeObserver(scheduleFit);
    ro.observe(wrap);
    document.fonts?.ready?.then(scheduleFit);
    document.fonts?.addEventListener?.('loadingdone', scheduleFit);
    const t1 = window.setTimeout(scheduleFit, 400);
    const t2 = window.setTimeout(scheduleFit, 1200);
    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      ro.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', scheduleFit);
    };
  }, [config.brand, config.display, config.house]);

  return (
    <footer className="ks-ft ks-band">
      <div className="ks-wrap">
        <div className="ks-ft-top">
          <div className="ks-ft-brand">
            <div className="ks-ft-lockup">
              <span className="ks-mark">{mark}</span>
              <div>
                <span className="ks-ft-name">{config.brand}</span>
                <span className="ks-ft-cat">
                  {categoryTitle} · {config.variant === 5 ? 'Flagship' : `Concept ${String(config.variant).padStart(2, '0')}`}
                </span>
              </div>
            </div>
            <p className="ks-ft-blurb">
              {config.footer?.blurb ?? config.tagline}
            </p>
            <div className="ks-ft-cta">
              <a className="ks-btn ks-btn-light ks-btn-sm" href={wa} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a className="ks-btn ks-btn-ghost-light ks-btn-sm" href={BUSINESS_CONTACT.phoneHref}>
                <Phone aria-hidden="true" />
                {BUSINESS_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="ks-ft-cols">
            <div>
              <h4>Explore</h4>
              <ul>
                <li>
                  <button type="button" onClick={() => onNav('top')}>
                    Home
                  </button>
                </li>
                {navItems.slice(0, 5).map((n) => (
                  <li key={n.id}>
                    <button type="button" onClick={() => onNav(n.id)}>
                      {n.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Services</h4>
              <ul>
                {(config.services ?? []).slice(0, 6).map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Studio</h4>
              <ul>
                <li>
                  <MapPin aria-hidden="true" />
                  {BUSINESS_CONTACT.city}
                </li>
                <li>
                  <Mail aria-hidden="true" />
                  <a href={BUSINESS_CONTACT.emailHref}>{BUSINESS_CONTACT.email}</a>
                </li>
                <li>
                  <button type="button" onClick={() => onNav('top')}>
                    Back to top <ArrowUp aria-hidden="true" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div ref={wordWrapRef} className="ks-ft-word" aria-hidden="true">
          <span ref={wordTextRef} className="ks-ft-word-text">
            {config.brand}
          </span>
        </div>

        <div className="ks-ft-bottom">
          <p>
            © 2026 {config.brand}. {config.footer?.note ?? 'Fictional concept website — demo content, prices in PKR.'}
          </p>
          <p className="ks-ft-credit">
            <span className="ks-ft-kh" aria-hidden="true">
              KH
            </span>
            Crafted by <b>Khizar Hayat</b> · <b>KH Digital</b>
          </p>
          <Link to={`/collections/${config.category}`} className="ks-ft-back">
            All {categoryTitle} websites
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
};
