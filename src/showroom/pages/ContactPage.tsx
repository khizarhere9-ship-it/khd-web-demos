import React, { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MessageSquare, Phone, Send } from 'lucide-react';
import {
  BUSINESS_CONTACT,
  buildWhatsAppUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';
import { SHOWROOM_CATEGORIES } from '../../data/categories';

const CATEGORY_COUNT = SHOWROOM_CATEGORIES.length; // 16
const SITE_COUNT = CATEGORY_COUNT * 5; // 80

const NEXT_STEPS = [
  ['01', 'We review your brief and reply with a few sharp questions.'],
  ['02', 'You get a clear scope, timeline and fixed proposal — no jargon.'],
  ['03', 'Design and build begin with a live preview link from the start.'],
];

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState(SHOWROOM_CATEGORIES[0].categoryName);
  const [features, setFeatures] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const businessRef = useRef<HTMLInputElement>(null);
  const descRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!isValidPakistaniPhone(phone))
      next.phone = 'Enter a valid Pakistani mobile number (03XXXXXXXXX or +923XXXXXXXXX).';
    if (businessName.trim().length < 2) next.businessName = 'Please enter your business name.';
    if (description.trim().length < 12)
      next.description = 'Please share a brief description of your project (12+ characters).';

    setErrors(next);
    if (Object.keys(next).length > 0) {
      if (next.name) nameRef.current?.focus();
      else if (next.phone) phoneRef.current?.focus();
      else if (next.businessName) businessRef.current?.focus();
      else if (next.description) descRef.current?.focus();
      return;
    }

    setSubmitted(true);
  };

  const whatsappMessage = buildWhatsAppUrl(
    [
      'Assalam o Alaikum KH Digital Showroom!',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Business: ${businessName}`,
      `Category: ${category}`,
      features ? `Features: ${features}` : '',
      `Project: ${description}`,
    ]
      .filter(Boolean)
      .join('\n')
  );

  const fieldError = (key: string, fieldId: string) =>
    errors[key] ? (
      <p id={`${fieldId}-error`} role="alert" className="sr-form-error">
        {errors[key]}
      </p>
    ) : null;

  const invalidProps = (key: string, fieldId: string) =>
    errors[key]
      ? { 'aria-invalid': true as const, 'aria-describedby': `${fieldId}-error` }
      : {};

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="sr-page-hero">
        <div className="sr-wrap sr-page-hero-inner">
          <div className="sr-cat-hero-grid">
            <div className="sr-reveal">
              <span className="sr-eyebrow">Start a project</span>
              <h1 className="sr-page-title">
                Tell us what you’re <span className="sr-italic">building.</span>
              </h1>
            </div>
            <div className="sr-reveal sr-reveal-2">
              <p className="sr-page-lead">
                Share a few details about your business and what you need. Your brief is prepared on
                this page and sent straight to WhatsApp when you choose — no sign-up, no back-end,
                no pressure. Pick the closest of our {CATEGORY_COUNT} industry worlds ({SITE_COUNT}{' '}
                live websites) or simply describe your own.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sr-wrap py-12 md:py-20">
        <div className="sr-contact-grid">
          {/* Left column */}
          <div>
            <div className="sr-contact-cards">
              <a href={BUSINESS_CONTACT.phoneHref} className="sr-contact-card">
                <span className="sr-contact-card-inner">
                  <span className="sr-contact-icon">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="sr-contact-label">Call or message</span>
                    <span className="sr-contact-value">{BUSINESS_CONTACT.phoneDisplay}</span>
                  </span>
                </span>
                <ArrowUpRight className="sr-contact-go h-4 w-4" aria-hidden="true" />
              </a>

              <a href={BUSINESS_CONTACT.emailHref} className="sr-contact-card">
                <span className="sr-contact-card-inner">
                  <span className="sr-contact-icon">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="sr-contact-label">Email</span>
                    <span className="sr-contact-value sr-contact-value-email">
                      {BUSINESS_CONTACT.email}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="sr-contact-go h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Assalam o Alaikum, I would like to discuss a website from KH Digital Showroom.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-contact-card sr-contact-card-accent"
              >
                <span className="sr-contact-card-inner">
                  <span className="sr-contact-icon">
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="sr-contact-label">WhatsApp direct</span>
                    <span className="sr-contact-value">{BUSINESS_CONTACT.phoneDisplay}</span>
                  </span>
                </span>
                <ArrowUpRight className="sr-contact-go h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="sr-next">
              <h2 className="sr-next-title">What happens next?</h2>
              <ul className="sr-next-list">
                {NEXT_STEPS.map(([n, t]) => (
                  <li key={n}>
                    <span className="sr-next-num">{n}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="sr-next-foot">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Typically replies within one working day · {BUSINESS_CONTACT.city}
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            <div className="sr-form-card">
              {submitted ? (
                <div className="sr-form-done" role="status">
                  <span className="sr-form-done-icon">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <span className="sr-eyebrow sr-eyebrow-plain mt-6">Brief ready</span>
                  <h2 className="sr-form-title">
                    Your inquiry is <span className="sr-italic">prepared.</span>
                  </h2>
                  <p className="sr-empty-text">
                    This is a demonstration form — nothing has been sent or stored. Review your
                    message in WhatsApp below and hit send when you’re ready.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a
                      href={whatsappMessage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sr-btn"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Open in WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="sr-btn sr-btn-outline"
                    >
                      Edit my brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="sr-eyebrow">Project brief</span>
                      <h2 className="sr-form-title">A few details to get started.</h2>
                    </div>
                    <span className="hidden shrink-0 rounded-full border border-[var(--sr-line)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--sr-muted)] sm:inline">
                      ~2 minutes
                    </span>
                  </div>

                  <div className="sr-form-grid mt-7">
                    <div className="sr-form-grid-2">
                      <div>
                        <label htmlFor="sr-name" className="sr-label">
                          Full name *
                        </label>
                        <input
                          ref={nameRef}
                          id="sr-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Ayesha Khan"
                          className="sr-input"
                          {...invalidProps('name', 'sr-name')}
                        />
                        {fieldError('name', 'sr-name')}
                      </div>
                      <div>
                        <label htmlFor="sr-phone" className="sr-label">
                          Pakistani mobile *
                        </label>
                        <input
                          ref={phoneRef}
                          id="sr-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="03XXXXXXXXX"
                          className="sr-input"
                          {...invalidProps('phone', 'sr-phone')}
                        />
                        {fieldError('phone', 'sr-phone')}
                      </div>
                    </div>

                    <div className="sr-form-grid-2">
                      <div>
                        <label htmlFor="sr-business" className="sr-label">
                          Business name *
                        </label>
                        <input
                          ref={businessRef}
                          id="sr-business"
                          type="text"
                          autoComplete="organization"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="e.g. Studio Noor"
                          className="sr-input"
                          {...invalidProps('businessName', 'sr-business')}
                        />
                        {fieldError('businessName', 'sr-business')}
                      </div>
                      <div>
                        <label htmlFor="sr-category" className="sr-label">
                          Business category *
                        </label>
                        <select
                          id="sr-category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="sr-input"
                        >
                          {SHOWROOM_CATEGORIES.map((c) => (
                            <option key={c.id} value={c.categoryName}>
                              {c.number}. {c.categoryName}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="sr-features" className="sr-label">
                        Features you have in mind (optional)
                      </label>
                      <input
                        id="sr-features"
                        type="text"
                        value={features}
                        onChange={(e) => setFeatures(e.target.value)}
                        placeholder="E.g. online cart, booking form, Urdu assistant, multi-branch listings"
                        className="sr-input"
                      />
                    </div>

                    <div>
                      <label htmlFor="sr-desc" className="sr-label">
                        Tell us about the project *
                      </label>
                      <textarea
                        ref={descRef}
                        id="sr-desc"
                        rows={5}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="What does your business do, who are your customers, and what should the website achieve?"
                        className="sr-input resize-y"
                        {...invalidProps('description', 'sr-desc')}
                      />
                      {fieldError('description', 'sr-desc')}
                    </div>
                  </div>

                  <div className="sr-form-foot">
                    <p className="sr-form-note">
                      Demo form: validated locally, nothing is transmitted. On submit you can choose
                      to forward the prepared brief via WhatsApp.
                    </p>
                    <button type="submit" className="sr-btn shrink-0">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Prepare inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
