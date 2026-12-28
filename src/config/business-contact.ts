/**
 * Central Business Contact Configuration for KH Digital Showroom
 * Single source of truth used across the showroom and all 14 new industry websites.
 */
export const BUSINESS_CONTACT = {
  brandName: 'KH DIGITAL SHOWROOM',
  phoneRaw: '03252176269',
  phoneDisplay: '0325 2176269',
  phoneHref: 'tel:+923252176269',
  whatsappNumber: '923252176269',
  whatsappBaseUrl: 'https://wa.me/923252176269',
  email: 'khizarhere9@email.com',
  emailHref: 'mailto:khizarhere9@email.com',
  city: 'Karachi, Pakistan',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildDemoInquiryUrl(businessName: string, categoryName: string): string {
  return buildWhatsAppUrl(
    `Assalam o Alaikum, I viewed the ${businessName} demo (${categoryName}) and want a similar website for my business.`
  );
}

export function buildShowroomInquiryUrl(subject?: string): string {
  const msg = subject
    ? `Assalam o Alaikum KH Digital Showroom, I would like to discuss: ${subject}.`
    : 'Assalam o Alaikum KH Digital Showroom, I would like to request a custom website for my business.';
  return buildWhatsAppUrl(msg);
}

export function isValidPakistaniPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^(03\d{9}|\+923\d{9})$/.test(cleaned);
}
