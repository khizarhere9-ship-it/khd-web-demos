export const RESTAURANT_CONFIG = {
  brandName: 'k_H',
  legalName: 'k_H Fire-Crafted Kitchen (Demo)',
  tagline: 'Fire. Craft. Bold Flavor.',
  subtagline: 'Open-flame smashed Wagyu, wood-fired pies, and late-night culinary theatre.',
  currency: 'PKR',
  currencySymbol: 'Rs.',
  phone: '03252176269',
  phoneHref: 'tel:03252176269',
  whatsappNumber: '923252176269',
  whatsappGreeting: 'Hello k_H! I would like to know more about your menu and services.',
  email: 'khizarhere9@email.com',
  emailHref: 'mailto:khizarhere9@email.com',
  address: {
    street: 'Plot 14-C, Clifton Block 4, Flame Boulevard',
    city: 'Karachi',
    region: 'Sindh',
    country: 'Pakistan',
    landmark: 'Near Boat Basin Courtyard',
    mapEmbedNote: 'Sample Karachi location details for demonstration. Use the official email, phone, or WhatsApp buttons to contact k_H directly.',
  },
  coordinates: {
    lat: 24.8138,
    lng: 67.03,
  },
  delivery: {
    fee: 250,
    freeThreshold: 3500,
    estimatedMinutes: '30 - 45 min',
    pickupMinutes: '15 - 20 min',
    radiusKm: 12,
  },
  hours: [
    { days: 'Monday - Thursday', open: '12:00 PM', close: '12:30 AM' },
    { days: 'Friday - Saturday', open: '1:00 PM', close: '2:00 AM' },
    { days: 'Sunday', open: '12:00 PM', close: '1:00 AM' },
  ],
  socials: [
    { label: 'WhatsApp', handle: '03252176269' },
    { label: 'Email', handle: 'khizarhere9@email.com' },
  ],
  demoNotice:
    'This is an interactive frontend demonstration for k_H. Sample pricing and checkout simulation are provided for preview purposes. Online payment coordinates manually via WhatsApp click-to-chat; no card or banking credentials are ever collected.',
} as const;
