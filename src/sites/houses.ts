import type { HouseKey, HeroKind, CartStyle } from './types';

export interface HouseMeta {
  key: HouseKey;
  label: string;
  note: string;
}

/** 12 design houses — every one is a distinct visual system (see css/houses.css). */
export const HOUSES: Record<HouseKey, HouseMeta> = {
  maison: { key: 'maison', label: 'Maison Editorial', note: 'Couture serif, quiet whitespace, gallery calm.' },
  noir: { key: 'noir', label: 'Cinematic Noir', note: 'Low-lit luxury, wide frames, slow reveals.' },
  brut: { key: 'brut', label: 'Neo Brut', note: 'Raw type, hard offset shadows, loud blocks.' },
  lumen: { key: 'lumen', label: 'Aurora Glass', note: 'Frosted cards, soft bloom, floating shapes.' },
  swiss: { key: 'swiss', label: 'Swiss Grid', note: 'Numbered grid, strict rules, red-pencil order.' },
  cinema: { key: 'cinema', label: 'Filmic', note: 'Wide-screen crops, vignettes, title-card motion.' },
  zine: { key: 'zine', label: 'Indie Zine', note: 'Stickers, tilts, thick outlines, playful colour.' },
  tech: { key: 'tech', label: 'Precision Tech', note: 'HUD details, mono labels, glowing accents.' },
  riviera: { key: 'riviera', label: 'Riviera', note: 'Arches, sun-warm tones, boutique-hotel ease.' },
  kinetic: { key: 'kinetic', label: 'Kinetic Sport', note: 'Slanted speed, stadium scale, non-stop tickers.' },
  deco: { key: 'deco', label: 'Art Deco', note: 'Symmetry, double frames, gold-leaf geometry.' },
  botanic: { key: 'botanic', label: 'Organic Calm', note: 'Blob crops, leaf lines, quiet natural rhythm.' },
};

export const HOUSE_KEYS = Object.keys(HOUSES) as HouseKey[];

export const HERO_LABELS: Record<HeroKind, string> = {
  split: 'Split editorial hero',
  slider: 'Cinematic slider hero',
  type: 'Typographic hero',
  collage: 'Collage hero',
  frame: 'Framed cover hero',
  arch: 'Arch gallery hero',
  duo: 'Diptych hero',
  poster: 'Poster hero',
  ticker: 'Ticker hero',
  immersive: 'Immersive hero',
};

export const CART_LABELS: Record<CartStyle, string> = {
  drawer: 'Slide-in drawer cart',
  tray: 'Bottom tray cart',
  dock: 'Floating dock cart',
  sheet: 'Top sheet cart',
  ticket: 'Ticket modal cart',
  panel: 'Split panel cart',
};
