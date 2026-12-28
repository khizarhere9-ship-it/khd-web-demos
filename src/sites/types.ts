/**
 * KH Digital — Concept Site System types
 * 64 independently designed 2D concept websites (4 new per category across 16 categories)
 * plus the engine-built Qila Industries flagship for the 16th category.
 * Every concept carries its own house, palette, typography, hero archetype, section mix and cart.
 */

export type HouseKey =
  | 'maison'
  | 'noir'
  | 'brut'
  | 'lumen'
  | 'swiss'
  | 'cinema'
  | 'zine'
  | 'tech'
  | 'riviera'
  | 'kinetic'
  | 'deco'
  | 'botanic';

export type HeroKind =
  | 'split'
  | 'slider'
  | 'type'
  | 'collage'
  | 'frame'
  | 'arch'
  | 'duo'
  | 'poster'
  | 'ticker'
  | 'immersive';

export type SectionKind =
  | 'marquee'
  | 'story'
  | 'collection'
  | 'showcase'
  | 'features'
  | 'stats'
  | 'gallery'
  | 'testimonials'
  | 'process'
  | 'faq'
  | 'cta'
  | 'contact';

export type CartStyle = 'drawer' | 'tray' | 'dock' | 'sheet' | 'ticket' | 'panel';

export type ThemeMode = 'light' | 'dark';

export interface Palette {
  bg: string;
  bg2?: string;
  surface?: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  accentInk?: string;
  band?: string;
  bandInk?: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface Stat {
  v: string;
  l: string;
}

export interface SiteItem {
  id: string;
  name: string;
  meta?: string;
  price?: number;
  img: string;
  tag?: string;
}

export interface Feature {
  title: string;
  text: string;
  icon?: string;
}

export interface ShowRow {
  title: string;
  text: string;
  img: string;
  tag?: string;
}

export interface Quote {
  quote: string;
  name: string;
  role: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface HeroConfig {
  kind: HeroKind;
  eyebrow: string;
  /** Each string is one display line. Wrap a word in *asterisks* to italicise it. */
  title: string[];
  lead: string;
  images: string[];
  caption?: string;
  ctas?: Cta[];
  stats?: Stat[];
  /** Optional per-slide captions for slider / immersive heroes */
  slides?: { tag: string; title: string; text: string }[];
}

export interface SectionConfig {
  kind: SectionKind;
  /** Optional label shown in the site navigation (links to #kind) */
  nav?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  align?: 'left' | 'right' | 'center';
  layout?: string;
  words?: string[];
  img?: string;
  imgs?: string[];
  bullets?: string[];
  stats?: Stat[];
  items?: SiteItem[];
  features?: Feature[];
  rows?: ShowRow[];
  quotes?: Quote[];
  steps?: Step[];
  faqs?: Faq[];
  cta?: Cta;
  note?: string;
}

export interface CartConfig {
  style: CartStyle;
  label: string;
  note?: string;
}

export interface SiteConfig {
  /** Unique, URL-safe global id → /site/:slug */
  slug: string;
  /** Category id (restaurant, clothing, ...) */
  category: string;
  /** Variant index among the 4 new concepts (5 = engine-built flagship, never listed in ALL_SITES) */
  variant: 1 | 2 | 3 | 4 | 5;
  brand: string;
  /** Short monogram override (auto-generated when omitted) */
  mark?: string;
  /** Selection page one-liner */
  tagline: string;
  /** Selection page description */
  about: string;
  house: HouseKey;
  defaultTheme: ThemeMode;
  light: Palette;
  dark: Palette;
  display: string;
  body: string;
  /** Custom slow-lag royal cursor (desktop fine pointers only) */
  cursor?: boolean;
  /** Lenis slow-inertia smooth scrolling */
  smooth?: boolean;
  /** Short service line shown on selection card */
  services?: string[];
  hero: HeroConfig;
  sections: SectionConfig[];
  cart: CartConfig;
  footer?: { blurb?: string; note?: string };
  /** Optional nav CTA (anchor link or route) */
  navCta?: Cta;
}

/** Category ids → display name & flagship info */
export interface CategoryMeta {
  id: string;
  title: string;
  group: string;
  flagshipBrand: string;
  flagshipRoute: string;
  flagshipPalette: { bg: string; text: string; accent: string };
  previewImage: string;
}
