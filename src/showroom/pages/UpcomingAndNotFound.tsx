import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SHOWROOM_CATEGORIES } from '../../data/categories';

const CATEGORY_COUNT = SHOWROOM_CATEGORIES.length;
const SITE_COUNT = CATEGORY_COUNT * 5;

export const NotFoundPage: React.FC = () => (
  <section className="sr-page-hero">
    <div className="sr-wrap sr-page-hero-inner flex min-h-[68vh] flex-col items-center justify-center py-16 text-center">
      <span className="sr-eyebrow sr-eyebrow-plain justify-center">Error 404 · Off the map</span>
      <p
        className="sr-display mt-5 text-[7rem] leading-none text-[var(--sr-accent-text)] sm:text-[11rem]"
        aria-hidden="true"
      >
        404
      </p>
      <h1 className="sr-page-title" style={{ maxWidth: '18ch' }}>
        This page has left the <span className="sr-italic">gallery.</span>
      </h1>
      <p className="sr-empty-text">
        The address you followed doesn’t exist in KH Digital Showroom. Head back to the cover or
        browse all {CATEGORY_COUNT} industry worlds and {SITE_COUNT} live websites.
      </p>
      <div className="mt-8 flex w-full flex-wrap justify-center gap-3">
        <Link to="/" className="sr-btn">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return home
        </Link>
        <Link to="/categories" className="sr-btn sr-btn-outline">
          Browse {SITE_COUNT} websites
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="sr-cat-chips justify-center">
        {['clothing', 'restaurant', 'industrial', 'agency'].map((id) => {
          const cat = SHOWROOM_CATEGORIES.find((c) => c.id === id);
          if (!cat) return null;
          return (
            <Link key={id} to={`/collections/${id}`} className="sr-chip">
              {cat.number} · {cat.brandName}
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);
