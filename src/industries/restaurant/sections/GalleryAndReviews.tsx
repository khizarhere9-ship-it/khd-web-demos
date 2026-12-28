import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, X } from 'lucide-react';
import { GALLERY_ITEMS, REVIEWS } from '../data/content';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section
      id="gallery"
      className="relative border-t border-kh-border bg-kh-charcoal py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kh-yellow">
              Inside The Flame Room
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase text-kh-cream sm:text-5xl">
              Gallery
            </h2>
          </div>
          <p className="max-w-md text-sm text-kh-muted">
            Click any photograph to view full detail from the k_H kitchen studio.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className={`group relative overflow-hidden rounded-lg border border-kh-border bg-kh-black text-left focus-visible:ring-2 focus-visible:ring-kh-yellow ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-44 w-full object-cover transition-transform motion-reduce:transition-none duration-500 group-hover:scale-105 sm:h-64 lg:h-72"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kh-black/90 via-kh-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-kh-yellow">
                  {item.category}
                </span>
                <h3 className="mt-0.5 font-display text-xl font-bold uppercase text-kh-cream">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-kh-cream/75">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl overflow-hidden rounded-lg border border-kh-borderStrong bg-kh-charcoal"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close gallery preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-sm bg-kh-black/90 text-kh-cream"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[70vh] w-full object-cover"
            />
            <div className="p-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-kh-yellow">
                {selected.category}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase text-kh-cream">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm text-kh-muted">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      className="relative border-t border-kh-border bg-kh-black py-10 sm:py-16 lg:py-20 kh-grain"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kh-red">
              Guest Voices
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase text-kh-cream sm:text-5xl">
              Reviews
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-sm border border-kh-border bg-kh-charcoal px-4 py-2 text-xs">
            <Star className="h-4 w-4 fill-kh-yellow text-kh-yellow" aria-hidden="true" />
            <span className="font-bold text-kh-cream tabular-nums">4.9 / 5.0</span>
            <span className="text-kh-muted">Sample diner ratings</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {REVIEWS.map((review, idx) => (
            <motion.blockquote
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-lg border border-kh-border bg-kh-charcoal p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1" aria-label={`Rated ${review.rating} out of 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-kh-yellow text-kh-yellow"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-kh-red/60" aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-kh-cream/90">
                  "{review.comment}"
                </p>
              </div>
              <footer className="mt-5 flex items-center justify-between border-t border-kh-border pt-4 text-xs">
                <div>
                  <span className="block font-bold text-kh-cream">{review.author}</span>
                  <span className="text-kh-muted">
                    {review.role} · {review.date}
                  </span>
                </div>
                <span className="rounded-sm border border-kh-borderStrong bg-kh-black px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-kh-yellow">
                  {review.dishOrdered}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
