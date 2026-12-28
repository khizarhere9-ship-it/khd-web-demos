import React, { useState } from 'react';
import { ArrowRight, Check, Clock, Mail, MapPin, MessageCircle, Phone, Plus, Quote, Send, Star } from 'lucide-react';
import type { SectionConfig } from './types';
import { buildWhatsAppUrl, BUSINESS_CONTACT } from '../config/business-contact';
import { initials, parseRich } from './util';
import { SmartLink } from './SmartLink';
import { SectionHead, d } from './sectionBits';
import type { SectionProps } from './Sections';

/* ── TESTIMONIALS ───────────────────────────────────────────── */
export const TestimonialsSection: React.FC<SectionProps> = ({ section, index, alt }) => {
  const layout = section.layout && ['cards', 'single', 'editorial'].includes(section.layout) ? section.layout : 'cards';
  const quotes = section.quotes ?? [];
  return (
    <section id={`s-${index + 1}`} className={`ks-sec ${alt ? 'ks-sec-alt' : ''}`}>
      <div className="ks-wrap">
        <SectionHead section={section} />
        <div className={`ks-quotes ks-quotes-${layout}`}>
          {quotes.map((q, i) => (
            <figure key={q.name} className="ks-card ks-quote" data-reveal style={d((i % 3) * 100)}>
              <div className="ks-quote-head">
                <Quote className="ks-quote-mark" strokeWidth={1.4} aria-hidden="true" />
                <span className="ks-quote-stars" aria-label="5 out of 5">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} strokeWidth={0} aria-hidden="true" />
                  ))}
                </span>
              </div>
              <blockquote>“{q.quote}”</blockquote>
              <figcaption>
                <span className="ks-quote-av" aria-hidden="true">
                  {initials(q.name)}
                </span>
                <div>
                  <cite>{q.name}</cite>
                  <span>{q.role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── PROCESS ────────────────────────────────────────────────── */
export const ProcessSection: React.FC<SectionProps> = ({ section, index, alt, onAnchor }) => {
  const layout = section.layout && ['flow', 'timeline', 'cards'].includes(section.layout) ? section.layout : 'flow';
  const steps = section.steps ?? [];
  const Tag = layout === 'timeline' ? 'ol' : 'div';
  return (
    <section id={`s-${index + 1}`} className={`ks-sec ${alt ? 'ks-sec-alt' : ''}`}>
      <div className="ks-wrap">
        <SectionHead section={section} />
        <Tag className={`ks-steps ks-steps-${layout}`}>
          {steps.map((st, i) => (
            <div key={st.title} className="ks-step" data-reveal style={d((i % 4) * 90)}>
              <span className="ks-step-no ks-display">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="ks-display ks-step-title">{st.title}</h3>
              <p>{st.text}</p>
            </div>
          ))}
        </Tag>
        {section.note || section.cta ? (
          <div className="ks-sec-foot" data-reveal>
            {section.note ? <span className="ks-sec-note">{section.note}</span> : <span />}
            {section.cta ? (
              <SmartLink href={section.cta.href} className="ks-link" onAnchor={onAnchor}>
                {section.cta.label}
                <ArrowRight aria-hidden="true" />
              </SmartLink>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
};

/* ── FAQ ────────────────────────────────────────────────────── */
export const FaqSection: React.FC<SectionProps> = ({ section, index, alt }) => {
  const layout = section.layout === 'split' || section.layout === 'cards' ? section.layout : 'list';
  const faqs = section.faqs ?? [];
  const list = (
    <div className="ks-faq-list">
      {faqs.map((f, i) => (
        <details key={f.q} className="ks-faq-item" open={i === 0} data-reveal style={d(i * 60)}>
          <summary>
            <span>{f.q}</span>
            <span className="ks-faq-ico" aria-hidden="true">
              <Plus strokeWidth={1.8} />
            </span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );

  if (layout === 'split') {
    return (
      <section id={`s-${index + 1}`} className={`ks-sec ${alt ? 'ks-sec-alt' : ''}`}>
        <div className="ks-wrap">
          <div className="ks-faq ks-faq-split">
            <SectionHead section={section} />
            {list}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id={`s-${index + 1}`} className={`ks-sec ${alt ? 'ks-sec-alt' : ''}`}>
      <div className="ks-wrap">
        <SectionHead section={section} />
        <div className={`ks-faq ks-faq-${layout}`}>{list}</div>
      </div>
    </section>
  );
};

/* ── CTA ────────────────────────────────────────────────────── */
export const CtaSection: React.FC<SectionProps> = ({ section, index, config, categoryTitle, onAnchor }) => {
  const full = section.layout === 'full';
  const center = section.align === 'center' && section.layout !== 'split';
  const cta = section.cta ?? { label: 'Start the conversation', href: buildWhatsAppUrl(`Assalam o Alaikum, I am interested in ${config.brand}.`) };
  return (
    <section id={`s-${index + 1}`} className="ks-sec ks-sec-cta" data-cta={full ? 'full' : 'inset'}>
      <div className="ks-wrap">
        <div className="ks-cta-band ks-band" data-reveal="zoom">
          <div className={`ks-cta-in ${center ? 'ks-cta-center' : ''}`}>
            <div>
              {section.eyebrow ? <span className="ks-eyebrow">{section.eyebrow}</span> : null}
              <h2 className="ks-display ks-cta-title">{parseRich(section.title ?? `Ready when you are.`)}</h2>
              {section.lead ? <p className="ks-cta-lead">{section.lead}</p> : null}
            </div>
            <div className="ks-cta-actions">
              <SmartLink href={cta.href} onAnchor={onAnchor} className="ks-btn ks-btn-light ks-btn-lg">
                {cta.label}
                <ArrowRight aria-hidden="true" />
              </SmartLink>
              {section.note ? <span className="ks-cta-note">{section.note}</span> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── CONTACT ────────────────────────────────────────────────── */
export const ContactSection: React.FC<SectionProps> = ({ section, index, config, categoryTitle, alt }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Assalam o Alaikum ${config.brand},`,
      '',
      `I found you through your website concept (${categoryTitle}).`,
      `Name: ${name.trim()}`,
      `Contact: ${contact.trim()}`,
      '',
      message.trim(),
    ].join('\n');
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const waUrl = buildWhatsAppUrl(`Assalam o Alaikum ${config.brand}, I would like to know more about your ${categoryTitle.toLowerCase()} services.`);

  return (
    <section id={`s-${index + 1}`} className={`ks-sec ${alt ? 'ks-sec-alt' : ''}`}>
      <div className="ks-wrap">
        <div className="ks-contact">
          <div className="ks-contact-info">
            <SectionHead section={section} />
            <ul className="ks-contact-list" data-reveal>
              <li>
                <Phone aria-hidden="true" />
                <a href={BUSINESS_CONTACT.phoneHref}>{BUSINESS_CONTACT.phoneDisplay}</a>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <a href={BUSINESS_CONTACT.emailHref}>{BUSINESS_CONTACT.email}</a>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <span>{section.bullets?.[0] ?? BUSINESS_CONTACT.city}</span>
              </li>
              <li>
                <Clock aria-hidden="true" />
                <span>{section.bullets?.[1] ?? 'Mon – Sat · 10:00 AM – 9:00 PM'}</span>
              </li>
            </ul>
            <div className="ks-contact-cta" data-reveal style={d(120)}>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="ks-btn">
                <MessageCircle aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
          </div>
          <form className="ks-card ks-form" onSubmit={submit} data-reveal="right">
            <div className="ks-form-row">
              <div className="ks-field">
                <label htmlFor={`ks-name-${config.slug}`}>Your name</label>
                <input id={`ks-name-${config.slug}`} value={name} onChange={(e) => setName(e.target.value)} required placeholder="Full name" autoComplete="name" />
              </div>
              <div className="ks-field">
                <label htmlFor={`ks-contact-${config.slug}`}>Phone or email</label>
                <input id={`ks-contact-${config.slug}`} value={contact} onChange={(e) => setContact(e.target.value)} required placeholder="03xx xxxxxxx" />
              </div>
            </div>
            <div className="ks-field">
              <label htmlFor={`ks-msg-${config.slug}`}>What do you need?</label>
              <textarea id={`ks-msg-${config.slug}`} value={message} onChange={(e) => setMessage(e.target.value)} required rows={4} placeholder={section.note ?? 'Tell us a little about your requirement, preferred date or budget…'} />
            </div>
            {sent ? (
              <p className="ks-form-ok" role="status">
                <Check size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} aria-hidden="true" />
                WhatsApp opened with your message — press send there and we’ll reply shortly.
              </p>
            ) : null}
            <button type="submit" className="ks-btn ks-btn-accent ks-btn-lg">
              Send inquiry
              <Send aria-hidden="true" />
            </button>
            <p className="ks-form-note">
              This form opens WhatsApp with your message pre-filled. No data is stored or charged — concept demo only.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
