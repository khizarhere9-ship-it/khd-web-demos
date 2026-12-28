import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  Truck,
} from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurant';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const ContactAndLocationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="relative border-t border-kh-border bg-kh-charcoal py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Location, Contact & Opening Hours */}
          <div className="space-y-8 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-kh-yellow">
                Visit Or Reach Out
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase text-kh-cream sm:text-5xl">
                Location & Hours
              </h2>
              <p className="mt-3 max-w-lg text-sm text-kh-muted">
                {RESTAURANT_CONFIG.address.mapEmbedNote}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-kh-border bg-kh-black p-4">
                <MapPin className="h-5 w-5 text-kh-red" aria-hidden="true" />
                <h3 className="mt-2.5 text-xs font-bold uppercase tracking-wider text-kh-cream">
                  Address
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-kh-muted">
                  {RESTAURANT_CONFIG.address.street}, {RESTAURANT_CONFIG.address.city},{' '}
                  {RESTAURANT_CONFIG.address.country}
                </p>
              </div>

              <div className="rounded-md border border-kh-border bg-kh-black p-4">
                <Phone className="h-5 w-5 text-kh-yellow" aria-hidden="true" />
                <h3 className="mt-2.5 text-xs font-bold uppercase tracking-wider text-kh-cream">
                  Phone, Email & WhatsApp
                </h3>
                <a
                  href={RESTAURANT_CONFIG.phoneHref}
                  className="mt-1 block text-xs font-semibold text-kh-cream underline-offset-4 hover:text-kh-yellow hover:underline tabular-nums"
                >
                  {RESTAURANT_CONFIG.phone}
                </a>
                <a
                  href={RESTAURANT_CONFIG.emailHref}
                  className="mt-1 flex items-center gap-1.5 text-xs text-kh-muted underline-offset-4 hover:text-kh-yellow hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{RESTAURANT_CONFIG.email}</span>
                </a>
                <a
                  href={buildWhatsAppInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-emerald-600 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors motion-reduce:transition-none hover:bg-emerald-700"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Contact on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="rounded-md border border-kh-border bg-kh-black p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-kh-yellow">
                <Clock className="h-4 w-4 text-kh-red" aria-hidden="true" />
                <span>Opening Hours</span>
              </div>
              <dl className="mt-4 divide-y divide-kh-border text-xs">
                {RESTAURANT_CONFIG.hours.map((slot) => (
                  <div
                    key={slot.days}
                    className="flex items-center justify-between py-2.5"
                  >
                    <dt className="text-kh-muted">{slot.days}</dt>
                    <dd className="font-semibold text-kh-cream tabular-nums">
                      {slot.open} - {slot.close}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex items-center gap-2 border-t border-kh-border pt-3 text-xs text-kh-muted">
                <Truck className="h-4 w-4 text-kh-yellow" aria-hidden="true" />
                <span>
                  Delivery: {RESTAURANT_CONFIG.delivery.estimatedMinutes} | Pickup:{' '}
                  {RESTAURANT_CONFIG.delivery.pickupMinutes}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Demo Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-kh-border bg-kh-black p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold uppercase text-kh-cream">
                Send A Message
              </h3>
              <p className="mt-1.5 text-xs text-kh-muted">
                Questions about catering, private dining, or this frontend showcase? Leave a sample message below.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-md border border-kh-yellow/40 bg-kh-yellow/10 p-5 text-center">
                  <CheckCircle2
                    className="mx-auto h-8 w-8 text-kh-yellow"
                    aria-hidden="true"
                  />
                  <h4 className="mt-2 font-display text-xl uppercase text-kh-cream">
                    Message Received (Demo)
                  </h4>
                  <p className="mt-1 text-xs text-kh-muted">
                    This frontend demonstration saved no personal data. No email was dispatched.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-sm border border-kh-borderStrong px-4 py-2 text-xs font-semibold uppercase tracking-wider text-kh-cream"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-kh-muted"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-sm border border-kh-border bg-kh-charcoal px-3 py-2.5 text-sm text-kh-cream focus:border-kh-yellow focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-kh-muted"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-sm border border-kh-border bg-kh-charcoal px-3 py-2.5 text-sm text-kh-cream focus:border-kh-yellow focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-kh-muted"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your event or inquiry..."
                      className="mt-1.5 w-full rounded-sm border border-kh-border bg-kh-charcoal px-3 py-2.5 text-sm text-kh-cream focus:border-kh-yellow focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-kh-red py-3 text-xs font-bold uppercase tracking-widest text-kh-cream transition-colors motion-reduce:transition-none hover:bg-kh-redHover"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Inquiry (Demo)</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC<{ onOpenAssistant: () => void }> = ({
  onOpenAssistant,
}) => {
  return (
    <footer className="border-t border-kh-border bg-kh-black py-10 text-kh-cream sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/brand/kh-logo.jpg"
                alt="k_H official logo"
                className="h-11 w-11 rounded-md border border-kh-borderStrong object-cover"
              />
              <div>
                <span className="font-display text-2xl font-bold tracking-tight">
                  k_H
                </span>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-kh-yellow">
                  Fire-Crafted Kitchen
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-kh-muted">
              {RESTAURANT_CONFIG.demoNotice}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={buildWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm bg-emerald-600 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors motion-reduce:transition-none hover:bg-emerald-700"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={RESTAURANT_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-sm border border-kh-borderStrong bg-kh-charcoal px-3 py-2 text-xs font-semibold text-kh-cream hover:border-kh-yellow hover:text-kh-yellow tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-kh-yellow" aria-hidden="true" />
                <span>{RESTAURANT_CONFIG.phone}</span>
              </a>
              <a
                href={RESTAURANT_CONFIG.emailHref}
                className="inline-flex items-center gap-1.5 rounded-sm border border-kh-borderStrong bg-kh-charcoal px-3 py-2 text-xs font-semibold text-kh-cream hover:border-kh-yellow hover:text-kh-yellow"
              >
                <Mail className="h-3.5 w-3.5 text-kh-red" aria-hidden="true" />
                <span>{RESTAURANT_CONFIG.email}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-kh-yellow">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-kh-muted">
              <li><a href="#home" className="hover:text-kh-cream">Home</a></li>
              <li><a href="#signature" className="hover:text-kh-cream">Signature Icons</a></li>
              <li><a href="#menu" className="hover:text-kh-cream">Full Menu</a></li>
              <li><a href="#offers" className="hover:text-kh-cream">Offers & Deals</a></li>
              <li><a href="#about" className="hover:text-kh-cream">Our Story</a></li>
              <li><a href="#gallery" className="hover:text-kh-cream">Gallery</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-kh-yellow">
              Interactive Concierge
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-kh-muted">
              Need help comparing spice levels, ingredients, or deals? Launch Chef Junior in English, Urdu, or Roman Urdu.
            </p>
            <button
              type="button"
              onClick={onOpenAssistant}
              className="mt-4 rounded-sm border border-blue-500/40 bg-kh-chefBlue/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-300 transition-colors motion-reduce:transition-none hover:bg-kh-chefBlue/25"
            >
              Open Chef Junior
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-kh-border pt-6 text-xs text-kh-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {RESTAURANT_CONFIG.legalName}.</p>
          <p>Frontend Demonstration · k_H Brand Identity</p>
        </div>
      </div>
    </footer>
  );
};
