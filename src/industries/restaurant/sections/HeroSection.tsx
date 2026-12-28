import React from 'react';
import { ArrowRight, Flame, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { RESTAURANT_CONFIG } from '../config/restaurant';

interface HeroSectionProps {
  onOpenAssistant: () => void;
  onOrderSignature: () => void;
}

/**
 * Clean cinematic photographic hero section.
 * Previous 3D model and decorative orbit lines completely removed.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAssistant,
  onOrderSignature,
}) => {
  return (
    <section
      id="home"
      className="relative flex w-full items-center overflow-hidden bg-kh-black pb-10 pt-20 sm:min-h-[88vh] sm:pb-14 sm:pt-24 kh-grain"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-kh-red/[0.08] via-transparent to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Mobile: Show crisp food photo first for immediate appetite appeal; Desktop: Right column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 lg:order-2 lg:col-span-7"
        >
          {/* Tasteful layered ambient crimson & golden glows behind burger photo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-full opacity-75 blur-3xl sm:-inset-8"
            style={{
              background:
                'radial-gradient(circle at 38% 45%, rgba(215, 25, 45, 0.42) 0%, rgba(215, 25, 45, 0.14) 38%, transparent 70%), radial-gradient(circle at 70% 55%, rgba(255, 201, 40, 0.32) 0%, rgba(255, 201, 40, 0.08) 42%, transparent 72%)',
            }}
          />

          <div className="group relative overflow-hidden rounded-xl border border-kh-borderStrong bg-kh-charcoal shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[16/12] lg:aspect-[5/4]">
              <img
                src="/assets/food/hero-burger.jpg"
                alt="k_H Obsidian Wagyu Smash double beef burger with melted cheddar"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out motion-reduce:transition-none group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-kh-black/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 sm:bottom-5 sm:left-5 sm:right-5">
                <div>
                  <span className="inline-block rounded-sm bg-kh-red px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-kh-cream">
                    Signature Dish
                  </span>
                  <p className="mt-1 font-display text-lg font-bold uppercase leading-tight text-kh-cream sm:text-2xl">
                    Obsidian Wagyu Smash
                  </p>
                </div>
                <span className="shrink-0 rounded-sm border border-kh-yellow/50 bg-kh-black/85 px-2.5 py-1 font-display text-sm font-bold text-kh-yellow tabular-nums backdrop-blur-sm sm:text-lg">
                  Rs. 1,450
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Editorial Headline & CTAs */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-5">
          <div className="kh-hero-badge inline-flex items-center gap-2 rounded-sm border border-kh-yellow/35 bg-kh-yellow/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-kh-yellow">
            <Flame className="h-3.5 w-3.5 text-kh-red" aria-hidden="true" />
            <span>k_H Fire-Crafted Kitchen</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mt-4 cursor-default select-none font-display text-3xl font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-kh-cream sm:text-4xl lg:text-[2.85rem] xl:text-[3.35rem]"
          >
            Bold Fire.
            <span className="block text-kh-red">Crafted Fresh.</span>
            <span className="block text-kh-yellow">Served Hot.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-3 max-w-[44ch] text-sm leading-relaxed text-kh-cream/80 sm:mt-4 sm:text-base"
          >
            Double smashed Wagyu burgers, 48-hour sourdough wood-fired pizza, and crispy hot-honey tenders crafted to order for delivery and pickup.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-5 flex w-full flex-col gap-2.5 sm:mt-7 sm:w-auto sm:flex-row sm:items-center sm:gap-3"
          >
            <a
              href="#menu"
              className="kh-glow-red inline-flex items-center justify-center gap-2 rounded-sm bg-kh-red px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-kh-cream hover:bg-kh-redHover sm:py-3.5"
            >
              <span>Explore Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOrderSignature}
              className="kh-glow-yellow inline-flex items-center justify-center gap-2 rounded-sm border border-kh-borderStrong bg-kh-charcoal px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-kh-cream hover:border-kh-yellow hover:text-kh-yellow sm:py-3.5"
            >
              <span>Order Now</span>
            </button>
          </motion.div>

          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-kh-border pt-4 text-xs text-kh-muted sm:mt-7">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-kh-yellow" aria-hidden="true" />
              {RESTAURANT_CONFIG.address.city} · Delivery & Pickup
            </span>
            <button
              type="button"
              onClick={onOpenAssistant}
              className="inline-flex items-center gap-1.5 font-semibold text-blue-300 transition-colors motion-reduce:transition-none hover:text-blue-200"
            >
              <span>Ask Chef Junior (EN / UR)</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
