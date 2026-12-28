import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageSquare } from 'lucide-react';
import { ShowroomCategory } from '../../data/categories';
import { buildDemoInquiryUrl } from '../../config/business-contact';

export const UpcomingIndustryPage: React.FC<{ category: ShowroomCategory }> = ({ category }) => (
  <section className="sr-page-hero">
    <div className="sr-wrap py-16 md:py-24">
      <div className="mx-auto max-w-3xl rounded-[26px] border border-[var(--sr-line)] bg-[var(--sr-surface)] p-7 sm:p-10">
        <span className="sr-eyebrow">Category {category.number} of 15 · In the studio</span>
        <h1 className="sr-display mt-4 text-5xl leading-[0.95] sm:text-6xl">{category.brandName}</h1>
        <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-[var(--sr-accent-text)]">{category.categoryName}</p>
        <p className="mt-5 text-base leading-relaxed text-[var(--sr-muted)]">{category.shortDescription}</p>
        <p className="mt-3 text-sm text-[var(--sr-muted)]">
          This world is currently being composed. Every other experience in the gallery is live and ready to explore.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/categories" className="sr-btn sr-btn-outline"><ArrowLeft className="h-4 w-4" /> Back to gallery</Link>
          <a href={buildDemoInquiryUrl(category.brandName, category.categoryName)} target="_blank" rel="noopener noreferrer" className="sr-btn">
            <MessageSquare className="h-4 w-4" /> Request early preview
          </a>
        </div>
      </div>
    </div>
  </section>
);

export const NotFoundPage: React.FC = () => (
  <section className="sr-page-hero">
    <div className="sr-wrap flex min-h-[68vh] flex-col items-center justify-center py-16 text-center">
      <span className="sr-eyebrow">Error 404 · Off the map</span>
      <p className="sr-display mt-5 text-[7rem] leading-none text-[var(--sr-accent-text)] sm:text-[11rem]">404</p>
      <h1 className="sr-display mt-2 text-4xl sm:text-5xl">This page has left the gallery.</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--sr-muted)]">
        The address you followed doesn’t exist in KH Digital Showroom. Head back home or browse all fifteen industry worlds.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="sr-btn"><ArrowLeft className="h-4 w-4" /> Return home</Link>
        <Link to="/categories" className="sr-btn sr-btn-outline">Browse experiences <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </div>
  </section>
);
