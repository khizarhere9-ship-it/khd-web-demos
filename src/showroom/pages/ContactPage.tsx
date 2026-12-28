import React, { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MessageSquare, Phone, Send } from 'lucide-react';
import {
  BUSINESS_CONTACT,
  buildWhatsAppUrl,
  isValidPakistaniPhone,
} from '../../config/business-contact';
import { SHOWROOM_CATEGORIES } from '../../data/categories';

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

  const fieldError = (key: string) =>
    errors[key] ? <p className="mt-1.5 text-xs font-semibold text-[var(--sr-accent-text)]">{errors[key]}</p> : null;

  return (
    <div>
      <section className="sr-page-hero">
        <div className="sr-wrap py-14 md:py-20">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="sr-reveal lg:col-span-8">
              <span className="sr-eyebrow">Start a project</span>
              <h1 className="sr-display mt-4 text-[3.3rem] leading-[0.9] sm:text-7xl lg:text-[5.8rem]">
                Tell us what you’re <span className="sr-italic text-[var(--sr-accent-text)]">building.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[15px] leading-relaxed text-[var(--sr-muted)]">
                Share a few details about your business and what you need. Your brief is prepared on this page and sent straight to WhatsApp when you choose — no sign-up, no back-end, no pressure.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sr-wrap py-12 md:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="space-y-4 lg:col-span-5">
            <a href={BUSINESS_CONTACT.phoneHref} className="group flex items-center justify-between gap-4 rounded-[20px] border border-[var(--sr-line)] bg-[var(--sr-surface)] p-5 transition-colors hover:border-[var(--sr-accent)] sm:p-6">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--sr-bg-2)]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
                <div>
                  <span className="block text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--sr-muted)]">Call or message</span>
                  <span className="mt-0.5 block text-lg font-extrabold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[var(--sr-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <a href={BUSINESS_CONTACT.emailHref} className="group flex items-center justify-between gap-4 rounded-[20px] border border-[var(--sr-line)] bg-[var(--sr-surface)] p-5 transition-colors hover:border-[var(--sr-accent)] sm:p-6">
              <div className="flex min-w-0 items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--sr-bg-2)]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
                <div className="min-w-0">
                  <span className="block text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--sr-muted)]">Email</span>
                  <span className="mt-0.5 block break-all text-[15px] font-bold">{BUSINESS_CONTACT.email}</span>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--sr-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <a
              href={buildWhatsAppUrl('Assalam o Alaikum, I would like to discuss a website from KH Digital Showroom.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[20px] bg-[var(--sr-accent)] p-5 text-[var(--sr-accent-ink)] transition-transform hover:-translate-y-0.5 sm:p-6"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/15"><MessageSquare className="h-5 w-5" aria-hidden="true" /></span>
                <div>
                  <span className="block text-[10.5px] font-bold uppercase tracking-[0.18em] opacity-75">WhatsApp direct</span>
                  <span className="mt-0.5 block text-lg font-extrabold tabular-nums">{BUSINESS_CONTACT.phoneDisplay}</span>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <div className="rounded-[20px] border border-[var(--sr-line)] bg-[var(--sr-bg-2)] p-6">
              <h2 className="sr-display text-[28px] leading-tight">What happens next?</h2>
              <ul className="mt-4 space-y-3.5 text-sm">
                {[
                  ['01', 'We review your brief and reply with a few sharp questions.'],
                  ['02', 'You get a clear scope, timeline and fixed proposal — no jargon.'],
                  ['03', 'Design and build begin with a live preview link from the start.'],
                ].map(([n, t]) => (
                  <li key={n} className="flex gap-3">
                    <span className="sr-display text-lg leading-none text-[var(--sr-accent-text)] tabular-nums">{n}</span>
                    <span className="leading-relaxed text-[var(--sr-muted)]">{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-center gap-2 border-t border-[var(--sr-line)] pt-4 text-xs text-[var(--sr-muted)]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Typically replies within one working day · {BUSINESS_CONTACT.city}
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[var(--sr-line)] bg-[var(--sr-surface)] p-6 shadow-[0_30px_70px_-48px_var(--sr-shadow)] sm:p-8 md:p-10">
              {submitted ? (
                <div className="flex min-h-[520px] flex-col items-center justify-center py-10 text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--sr-bg-2)] text-[var(--sr-accent-text)]">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <p className="sr-eyebrow mt-6">Brief ready</p>
                  <h2 className="sr-display mt-3 text-4xl sm:text-5xl">Your inquiry is <span className="sr-italic">prepared.</span></h2>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--sr-muted)]">
                    This is a demonstration form — nothing has been sent or stored. Review your message in WhatsApp below and hit send when you’re ready.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a href={whatsappMessage} target="_blank" rel="noopener noreferrer" className="sr-btn">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Open in WhatsApp
                    </a>
                    <button type="button" onClick={() => setSubmitted(false)} className="sr-btn sr-btn-outline">
                      Edit my brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="sr-eyebrow">Project brief</span>
                      <h2 className="sr-display mt-2 text-3xl sm:text-4xl">A few details to get started.</h2>
                    </div>
                    <span className="hidden rounded-full border border-[var(--sr-line)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--sr-muted)] sm:inline">~2 minutes</span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sr-name" className="sr-label">Full name *</label>
                      <input ref={nameRef} id="sr-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ayesha Khan" className="sr-input" aria-invalid={Boolean(errors.name)} />
                      {fieldError('name')}
                    </div>
                    <div>
                      <label htmlFor="sr-phone" className="sr-label">Pakistani mobile *</label>
                      <input ref={phoneRef} id="sr-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XXXXXXXXX" className="sr-input" aria-invalid={Boolean(errors.phone)} />
                      {fieldError('phone')}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sr-business" className="sr-label">Business name *</label>
                      <input ref={businessRef} id="sr-business" type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="e.g. Studio Noor" className="sr-input" aria-invalid={Boolean(errors.businessName)} />
                      {fieldError('businessName')}
                    </div>
                    <div>
                      <label htmlFor="sr-category" className="sr-label">Business category *</label>
                      <select id="sr-category" value={category} onChange={(e) => setCategory(e.target.value)} className="sr-input">
                        {SHOWROOM_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.categoryName}>{c.number}. {c.categoryName}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="sr-features" className="sr-label">Features you have in mind (optional)</label>
                    <input id="sr-features" type="text" value={features} onChange={(e) => setFeatures(e.target.value)} placeholder="E.g. online cart, booking form, Urdu assistant, multi-branch listings" className="sr-input" />
                  </div>

                  <div>
                    <label htmlFor="sr-desc" className="sr-label">Tell us about the project *</label>
                    <textarea ref={descRef} id="sr-desc" rows={5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What does your business do, who are your customers, and what should the website achieve?" className="sr-input resize-y" aria-invalid={Boolean(errors.description)} />
                    {fieldError('description')}
                  </div>

                  <div className="flex flex-col gap-4 border-t border-[var(--sr-line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-sm text-xs leading-relaxed text-[var(--sr-muted)]">
                      Demo form: validated locally, nothing is transmitted. On submit you can choose to forward the prepared brief via WhatsApp.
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
