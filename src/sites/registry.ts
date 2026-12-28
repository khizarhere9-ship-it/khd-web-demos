import type { SiteConfig } from './types';
import { RESTAURANT_SITES } from './data/restaurant';
import { CLOTHING_SITES } from './data/clothing';
import { JEWELLERY_SITES } from './data/jewellery';
import { SALON_SITES } from './data/salon';
import { PERFUME_SITES } from './data/perfume';
import { GYM_SITES } from './data/gym';
import { REAL_ESTATE_SITES } from './data/real-estate';
import { ARCHITECTURE_SITES } from './data/architecture';
import { CLINIC_SITES } from './data/clinic';
import { EDUCATION_SITES } from './data/education';
import { HOTEL_SITES } from './data/hotel';
import { TRAVEL_SITES } from './data/travel';
import { AUTOMOBILE_SITES } from './data/automobile';
import { EVENTS_SITES } from './data/events';
import { AGENCY_SITES } from './data/agency';

/** Canonical category order (matches SHOWROOM_CATEGORIES numbers 01–15). */
export const CATEGORY_IDS = [
  'restaurant',
  'clothing',
  'jewellery',
  'salon',
  'perfume',
  'gym',
  'real-estate',
  'architecture',
  'clinic',
  'education',
  'hotel',
  'travel',
  'automobile',
  'events',
  'agency',
] as const;

/** All 60 concept sites — 4 new directions per category. */
export const ALL_SITES: SiteConfig[] = [
  ...RESTAURANT_SITES,
  ...CLOTHING_SITES,
  ...JEWELLERY_SITES,
  ...SALON_SITES,
  ...PERFUME_SITES,
  ...GYM_SITES,
  ...REAL_ESTATE_SITES,
  ...ARCHITECTURE_SITES,
  ...CLINIC_SITES,
  ...EDUCATION_SITES,
  ...HOTEL_SITES,
  ...TRAVEL_SITES,
  ...AUTOMOBILE_SITES,
  ...EVENTS_SITES,
  ...AGENCY_SITES,
];

const BY_SLUG = new Map<string, SiteConfig>(ALL_SITES.map((s) => [s.slug, s]));

export const getSite = (slug: string): SiteConfig | undefined => BY_SLUG.get(slug);

export const getSitesByCategory = (category: string): SiteConfig[] =>
  ALL_SITES.filter((s) => s.category === category).sort((a, b) => a.variant - b.variant);

/** Total websites in the showroom: 15 existing flagships + new concepts. */
export const TOTAL_WEBSITES = CATEGORY_IDS.length + ALL_SITES.length;
