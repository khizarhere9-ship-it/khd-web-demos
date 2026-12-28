import React, { useEffect, useState } from 'react';
import { Bot, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { useCartStore } from '../cart/useCartStore';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  onOpenAssistant: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Offers', href: '#offers' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenAssistant }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const itemCount = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-colors motion-reduce:transition-none duration-300 ${
        scrolled
          ? 'border-b border-kh-border bg-kh-black/95 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-kh-black/90 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Official k_H Logo — Never distorted */}
        <a
          href="#home"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kh-yellow"
          aria-label="k_H Home"
        >
          <img
            src="/assets/brand/kh-logo.jpg"
            alt="k_H official logo"
            className="h-10 w-10 rounded-md object-cover border border-kh-borderStrong"
          />
          <div className="leading-none">
            <span className="font-display text-2xl font-bold tracking-tight text-kh-cream">
              k_H
            </span>
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-kh-yellow">
              Fire Kitchen
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="kh-nav-link text-xs font-semibold uppercase tracking-[0.14em] text-kh-cream/85 transition-colors motion-reduce:transition-none hover:text-kh-yellow"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-sm border border-emerald-500/40 bg-emerald-600/15 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 transition-colors motion-reduce:transition-none hover:bg-emerald-600/25 md:inline-flex"
            aria-label="Contact k_H on WhatsApp"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onOpenAssistant}
            className="inline-flex items-center gap-1.5 rounded-sm border border-blue-500/40 bg-kh-chefBlue/15 px-2.5 py-2 text-xs font-semibold uppercase tracking-wider text-blue-300 transition-colors motion-reduce:transition-none hover:bg-kh-chefBlue/25"
            aria-label="Open Chef Junior Assistant"
          >
            <Bot className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Chef Junior</span>
          </button>

          <button
            type="button"
            id="kh-cart-trigger"
            onClick={openDrawer}
            className="kh-glow-red relative inline-flex items-center gap-2 rounded-sm bg-kh-red px-3 py-2 text-xs font-semibold uppercase tracking-wider text-kh-cream hover:bg-kh-redHover sm:px-3.5"
            aria-label={`Open shopping cart with ${itemCount} items`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-sm bg-kh-black px-1 text-xs font-bold text-kh-yellow tabular-nums">
              {itemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-kh-border text-kh-cream lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Nav */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-kh-border bg-kh-black px-4 pb-5 pt-2 lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-3 py-2.5 text-sm font-semibold uppercase tracking-wider text-kh-cream/90 transition-colors motion-reduce:transition-none hover:bg-kh-charcoal hover:text-kh-yellow"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm border border-emerald-500/40 bg-emerald-600/15 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-emerald-300"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Contact on WhatsApp</span>
            </a>
            <a
              href={RESTAURANT_CONFIG.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-kh-border bg-kh-charcoal px-4 py-2.5 text-xs font-semibold tracking-wider text-kh-cream tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-kh-yellow" aria-hidden="true" />
              <span>Call {RESTAURANT_CONFIG.phone}</span>
            </a>
            <a
              href="#menu"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-sm bg-kh-yellow px-4 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-kh-black"
            >
              Explore Full Menu
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
