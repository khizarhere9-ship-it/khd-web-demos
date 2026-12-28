import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Flame, Star } from 'lucide-react';
import { getSignatureItems } from '../data/menu';
import { MenuItem } from '../types';
import { formatPrice } from '../utils/format';

interface SignatureShowcaseProps {
  onSelectProduct: (product: MenuItem) => void;
}

export const SignatureShowcase: React.FC<SignatureShowcaseProps> = ({
  onSelectProduct,
}) => {
  const signatures = getSignatureItems().slice(0, 3);
  const lead = signatures[0];
  const secondary = signatures.slice(1);

  if (!lead) return null;

  return (
    <section
      id="signature"
      className="relative border-t border-kh-border bg-kh-charcoal py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kh-yellow">
              Crafted Over Live Fire
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase text-kh-cream sm:text-5xl">
              Signature Icons
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-kh-muted">
            Three dishes that define the k_H kitchen. Each built from scratch daily with long-fermented dough, aged beef, and house spice blends.
          </p>
        </div>

        {/* Asymmetric Editorial 7 / 5 Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Lead Feature */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="kh-card-hover group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-lg border border-kh-border bg-kh-black sm:min-h-[380px] lg:col-span-7"
          >
            <img
              src={lead.image}
              alt={lead.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform motion-reduce:transition-none duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-kh-black via-kh-black/55 to-transparent" />
            <div className="relative z-10 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-sm bg-kh-red px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-kh-cream">
                  #1 Bestseller
                </span>
                <span className="inline-flex items-center gap-1 rounded-sm border border-kh-borderStrong bg-kh-black/80 px-2.5 py-1 text-xs font-semibold text-kh-yellow tabular-nums">
                  <Star className="h-3 w-3 fill-kh-yellow" aria-hidden="true" />
                  {lead.rating.toFixed(1)}
                </span>
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold uppercase text-kh-cream sm:text-4xl">
                {lead.name}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-kh-cream/85">
                {lead.shortDescription}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-kh-border pt-4">
                <span className="font-display text-2xl font-bold text-kh-yellow tabular-nums">
                  {formatPrice(lead.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProduct(lead)}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-kh-yellow px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-kh-black transition-colors motion-reduce:transition-none hover:bg-kh-yellowHover"
                >
                  <span>Customize & Order</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* Two Stacked Secondary Signatures */}
          <div className="grid grid-cols-1 gap-6 lg:col-span-5">
            {secondary.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="kh-card-hover group relative flex min-h-[175px] flex-col justify-end overflow-hidden rounded-lg border border-kh-border bg-kh-black sm:min-h-[200px]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform motion-reduce:transition-none duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-kh-black via-kh-black/65 to-transparent" />
                <div className="relative z-10 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-kh-yellow">
                    <Flame className="h-3 w-3 text-kh-red" aria-hidden="true" />
                    <span>{item.category}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-kh-cream">
                    {item.name}
                  </h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-xl font-bold text-kh-yellow tabular-nums">
                      {formatPrice(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="inline-flex items-center gap-1 rounded-sm border border-kh-borderStrong bg-kh-black/85 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-kh-cream transition-colors motion-reduce:transition-none hover:border-kh-yellow hover:text-kh-yellow"
                    >
                      <span>View & Order</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
