import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MessageSquare, Phone } from 'lucide-react';
import { BUSINESS_CONTACT, buildShowroomInquiryUrl } from '../../config/business-contact';
import { SHOWROOM_CATEGORIES } from '../../data/categories';
import { categoryShort } from '../../data/categoryShort';

const CATEGORY_COUNT = SHOWROOM_CATEGORIES.length; // 16
const SITE_COUNT = CATEGORY_COUNT * 5; // 80

export const ShowroomFooter: React.FC = () => (
  <footer className="sr-footer">
    <div className="sr-wrap">
      <div className="sr-footer-top">
        <div className="sr-footer-brand">
          <div className="sr-footer-brandrow">
            <span className="sr-footer-mark">
              <img src="/assets/showroom/kh-monogram.jpg" alt="KH Digital Showroom monogram" />
            </span>
            <div>
              <p className="sr-footer-name">KH Digital Showroom</p>
              <p className="sr-footer-tag">Design &amp; Frontend Studio</p>
            </div>
          </div>
          <p className="sr-footer-blurb">
            Eighty independently art-directed websites across sixteen industries — a working gallery
            of what your own brand could feel like online, from bridal ateliers and charcoal grills
            to utility-scale solar and precision hardware.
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
          <p className="sr-footer-disclosure">
            Demo disclosure: every industry brand, listing, price, schedule and form is a fictional
            frontend demonstration. Nothing is transmitted to a backend or stored on a server.
          </p>
        </div>

        <div>
          <h3 className="sr-footer-h">Navigate</h3>
          <ul className="sr-footer-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/categories">All {SITE_COUNT} websites</Link></li>
            <li><Link to="/about">The studio</Link></li>
            <li><Link to="/contact">Start a project</Link></li>
            <li><Link to="/site/qila-industries">Qila Industries flagship</Link></li>
            <li><Link to="/restaurant">k_H Restaurant (original)</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="sr-footer-h">Sixteen worlds · {SITE_COUNT} websites</h3>
          <div className="sr-footer-worlds">
            {SHOWROOM_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/collections/${cat.id}`}
                className={cat.id === 'industrial' ? 'is-new' : undefined}
              >
                <span>{cat.number}</span>
                {categoryShort(cat.id, cat.categoryName)}
                {cat.id === 'industrial' ? ' · New' : ''}
              </Link>
            ))}
          </div>
          <Link to="/categories" className="sr-footer-all">
            View all {CATEGORY_COUNT} industries
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div>
          <h3 className="sr-footer-h">Direct</h3>
          <div className="sr-footer-direct">
            <a href={BUSINESS_CONTACT.phoneHref} className="tabular-nums">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {BUSINESS_CONTACT.phoneDisplay}
            </a>
            <a href={BUSINESS_CONTACT.emailHref}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS_CONTACT.email}</span>
            </a>
            <p className="sr-footer-city">{BUSINESS_CONTACT.city}</p>
          </div>
        </div>
      </div>

      <div className="sr-footer-word-wrap" aria-hidden="true">
        <p className="sr-footer-word">KH Digital</p>
      </div>

      <div className="sr-footer-bottom">
        <span>© {new Date().getFullYear()} {BUSINESS_CONTACT.brandName} · Crafted by Khizar Hayat</span>
        <span>{SITE_COUNT} websites · {CATEGORY_COUNT} industries · {BUSINESS_CONTACT.city}</span>
      </div>
    </div>
  </footer>
);
