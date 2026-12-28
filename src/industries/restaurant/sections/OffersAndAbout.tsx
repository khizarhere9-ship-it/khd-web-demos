import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Tag } from 'lucide-react';
import { OFFERS, STORY_PILLARS } from '../data/content';
import { MenuCategory } from '../types';

interface OffersSectionProps {
  onJumpToCategory: (cat: MenuCategory) => void;
}

export const OffersSection: React.FC<OffersSectionProps> = ({
  onJumpToCategory,
}) => {
  return (
    <section
      id="offers"
      className="relative border-t border-kh-border bg-kh-charcoal py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kh-yellow">
              Limited Kitchen Drops
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase text-kh-cream sm:text-5xl">
              Offers & Deals
            </h2>
          </div>
          <p className="max-w-md text-xs text-kh-muted">
            Sample promotional offers configured for this frontend demonstration. Automatic free delivery threshold is calculated live inside the cart.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {OFFERS.map((offer, idx) => (
            <motion.article
              key={offer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col overflow-hidden rounded-lg border border-kh-border bg-kh-black"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-kh-black via-kh-black/40 to-transparent" />
                <span className="absolute left-3 top-3 rounded-sm bg-kh-yellow px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-kh-black">
                  {offer.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-2xl font-bold uppercase text-kh-cream">
                  {offer.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-kh-muted">
                  {offer.description}
                </p>

                <div className="mt-4 flex items-center justify-between rounded-sm border border-dashed border-kh-borderStrong bg-kh-charcoal px-3 py-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-kh-muted">
                    <Tag className="h-3.5 w-3.5 text-kh-red" aria-hidden="true" />
                    Code
                  </span>
                  <span className="font-mono font-bold tracking-wider text-kh-yellow">
                    {offer.code}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-kh-border pt-3 text-xs text-kh-muted">
                  <span>{offer.validUntil}</span>
                  <button
                    type="button"
                    onClick={() => onJumpToCategory(offer.relatedCategory)}
                    className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-kh-cream hover:text-kh-yellow"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative border-t border-kh-border bg-kh-black py-10 sm:py-16 lg:py-20 kh-grain"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-lg border border-kh-border bg-kh-charcoal">
            <img
              src="/assets/food/combo-feast.jpg"
              alt="k_H fire-crafted culinary spread on dark wood"
              loading="lazy"
              className="h-[240px] w-full object-cover sm:h-[380px] lg:h-[440px]"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-sm border border-kh-borderStrong bg-kh-black/90 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-kh-yellow">
                <Flame className="h-3.5 w-3.5 text-kh-red" aria-hidden="true" />
                <span>The k_H Standard</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-kh-cream/90">
                Built around discipline over spectacle: blistering cast iron, slow-fermented dough, and scratch sauces made every morning.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kh-red">
            Our Craft & Story
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase leading-tight text-kh-cream sm:text-5xl">
            Born From High Heat & Precision
          </h2>
          <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-kh-muted">
            k_H began with a single conviction: comfort food deserves the same obsession with temperature, fermentation, and seasoning as fine dining. We strip away filler and focus on bold contrast — crisp charred edges against molten richness, bright pickled heat against warm spice.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {STORY_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="rounded-md border border-kh-border bg-kh-charcoal p-4"
              >
                <span className="font-display text-3xl font-bold text-kh-yellow tabular-nums">
                  {pillar.metric}
                </span>
                <h3 className="mt-1 text-xs font-bold uppercase tracking-wider text-kh-cream">
                  {pillar.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-kh-muted">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
