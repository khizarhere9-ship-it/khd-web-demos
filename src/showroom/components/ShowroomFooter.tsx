import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MessageSquare, Phone } from 'lucide-react';
import { BUSINESS_CONTACT, buildShowroomInquiryUrl } from '../../config/business-contact';
import { SHOWROOM_CATEGORIES } from '../../data/categories';

export const ShowroomFooter: React.FC = () => {
  return (
    <footer className="sr-footer overflow-hidden">
      <div className="sr-wrap pt-16 md:pt-20">
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/showroom/kh-monogram.jpg"
                alt="KH Digital Showroom monogram"
                className="h-11 w-11 rounded-[10px] border border-white/15 object-cover"
              />
              <div>
                <p className="sr-display text-[26px] leading-none">KH Digital Showroom</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.24em] opacity-50">Design &amp; Frontend Studio</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed opacity-70">
              Fifteen independent website experiences, built as living demonstrations of what your own brand could feel like online.
            </p>
            <a
              href={buildShowroomInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="sr-btn sr-btn-band mt-7"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Start on WhatsApp
            </a>
            <p className="mt-4 max-w-md text-xs leading-relaxed opacity-45">
              Demo disclosure: every industry brand, listing, price, schedule and form is a fictional frontend demonstration. Nothing is transmitted to a backend.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] opacity-45">Navigate</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/categories">All experiences</Link></li>
              <li><Link to="/about">The studio</Link></li>
              <li><Link to="/contact">Start a project</Link></li>
              <li><Link to="/restaurant">k_H Restaurant (original)</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] opacity-45">Experiences</h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 text-[13px] sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {SHOWROOM_CATEGORIES.slice(0, 10).map((cat) => (
                <li key={cat.id}>
                  <Link to={cat.route} className="inline-flex items-center gap-1.5 opacity-85 hover:opacity-100">
                    <span className="opacity-45 tabular-nums">{cat.number}</span>
                    {cat.categoryName.split(' / ')[0].split(' & ')[0]}
                  </Link>
                </li>
              ))}
              <li className="xl:col-span-2">
                <Link to="/categories" className="inline-flex items-center gap-1 font-semibold text-[var(--sr-band-ink)] underline underline-offset-4">
                  View all 15 <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] opacity-45">Direct</h3>
            <div className="mt-5 space-y-3 text-sm">
              <a href={BUSINESS_CONTACT.phoneHref} className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 opacity-60" aria-hidden="true" />
                {BUSINESS_CONTACT.phoneDisplay}
              </a>
              <a href={BUSINESS_CONTACT.emailHref} className="flex items-start gap-2.5 break-all opacity-85">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                {BUSINESS_CONTACT.email}
              </a>
              <p className="pt-2 text-xs opacity-50">{BUSINESS_CONTACT.city}</p>
            </div>
          </div>
        </div>

        <div className="py-10 md:py-14" aria-hidden="true">
          <p className="sr-footer-word">KH Digital</p>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-5 text-[11px] uppercase tracking-[0.14em] opacity-50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {BUSINESS_CONTACT.brandName}</span>
          <span>15 Experiences · One Curated Showroom · {BUSINESS_CONTACT.city}</span>
        </div>
      </div>
    </footer>
  );
};
