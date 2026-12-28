import { pal } from '../color';
import type { Palette } from '../types';
import { buildWhatsAppUrl } from '../../config/business-contact';
import type { Cta } from '../types';

export { pal };

/**
 * Compact palette builder:
 *   P(bg, ink, accent)                 → supporting tones auto-derived
 *   P(bg, ink, accent, accentInk)      → explicit text-on-accent
 *   P(bg, ink, accent, accentInk, band)→ explicit band colour
 */
export const P = (bg: string, ink: string, accent: string, accentInk?: string, band?: string): Palette =>
  pal({ bg, ink, accent, accentInk, band });

/** Image path helper. Restaurant uses food + gallery folders (prefix "g:" for gallery). */
export const img = (cat: string, name: string): string => {
  if (cat === 'restaurant') {
    return name.startsWith('g:') ? `/assets/gallery/${name.slice(2)}.jpg` : `/assets/food/${name}.jpg`;
  }
  return `/assets/industries/${cat}/${name}.jpg`;
};

export const wa = (msg: string): string => buildWhatsAppUrl(msg);

/** Standard enquiry CTA pointing to KH Digital's WhatsApp demo line. */
export const enquire = (label: string, brand: string, topic = 'your website concept'): Cta => ({
  label,
  href: wa(`Assalam o Alaikum ${brand}, I viewed ${topic} and would like to know more.`),
});
