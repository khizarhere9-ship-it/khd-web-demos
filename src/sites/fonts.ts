import { useEffect } from 'react';

/**
 * Google Fonts axis map for every typeface used by the 64 concept sites and the
 * engine-built Qila Industries flagship.
 * Empty string = single upright 400 style (just `family=Name`).
 */
export const FONT_AXES: Record<string, string> = {
  // ── Display faces ──────────────────────────────────────────────
  'Playfair Display': 'ital,wght@0,400..900;1,400..900',
  'Bowlby One': '',
  'Young Serif': '',
  'Rajdhani': 'wght@400;500;600;700',
  'Cinzel': 'wght@400..900',
  'Bebas Neue': '',
  'Tenor Sans': '',
  'Archivo': 'wght@400..700',
  'Marcellus SC': '',
  'Cormorant Infant': 'ital,wght@0,400..700;1,400..700',
  'Orbitron': 'wght@400..900',
  'Poiret One': '',
  'Titan One': '',
  'Josefin Sans': 'wght@300..700',
  'Gilda Display': '',
  'Rozha One': '',
  'Amiri': 'ital,wght@0,400;0,700;1,400;1,700',
  'Unbounded': 'wght@400..800',
  'Bellefair': '',
  'Prata': '',
  'Oswald': 'wght@400..700',
  'Faster One': '',
  'Zilla Slab': 'ital,wght@0,400;0,600;0,700;1,400;1,600',
  'Oxanium': 'wght@400..700',
  'Cinzel Decorative': 'wght@400;700;900',
  'Michroma': '',
  'Forum': '',
  'Big Shoulders Display': 'wght@400..800',
  'Fjalla One': '',
  'Yeseva One': '',
  'Squada One': '',
  'Caveat': 'wght@400..700',
  'Sora': 'wght@400..700',
  'Saira Condensed': 'wght@500;600;700',
  'Gloock': '',
  'DM Serif Display': 'ital@0;1',
  'EB Garamond': 'ital,wght@0,400..700;1,400..700',
  'JetBrains Mono': 'wght@400..700',
  'Reem Kufi': 'wght@400..700',
  'Libre Caslon Display': '',
  'Libre Baskerville': 'ital,wght@0,400;0,700;1,400',
  'Abril Fatface': '',
  'Cormorant SC': 'wght@500;600;700',
  'Outfit': 'wght@400..700',
  'Special Elite': '',
  'Volkhov': 'ital,wght@0,400;0,700;1,400;1,700',
  'Quicksand': 'wght@400..700',
  'Alfa Slab One': '',
  'Russo One': '',
  'DM Serif Text': 'ital@0;1',
  'Audiowide': '',
  'Teko': 'wght@400..700',
  'Pacifico': '',
  'Monoton': '',
  'Cardo': 'ital,wght@0,400;0,700;1,400',
  'Parisienne': '',
  'Luckiest Guy': '',
  'Black Ops One': '',
  'Staatliches': '',
  'Zen Dots': '',
  // ── 16th category (Industrial, Electrical & Solar) + Qila flagship ──
  'Archivo Black': '',
  'Instrument Serif': 'ital@0;1',
  'Tomorrow': 'wght@400;500;600;700;800',
  'Epilogue': 'wght@400..800',
  'Limelight': '',

  // ── Body faces ─────────────────────────────────────────────────
  'Manrope': 'wght@400..700',
  'Inter': 'wght@400..700',
  'Work Sans': 'wght@400..700',
  'Karla': 'wght@400;500;600;700',
  'Plus Jakarta Sans': 'wght@400..700',
  'Public Sans': 'wght@400..700',
  'Rubik': 'wght@400..700',
  'Mulish': 'wght@400..700',
  'Nunito Sans': 'wght@400..700',
  'Source Sans 3': 'wght@400..700',
  'IBM Plex Sans': 'wght@400;500;600;700',
  'Barlow': 'wght@400;500;600;700',
  'Heebo': 'wght@400..700',
  'Hind': 'wght@400;500;600;700',
  'Mukta': 'wght@400;500;600;700',
  'Assistant': 'wght@400..700',
  'Figtree': 'wght@400..700',
  'Albert Sans': 'wght@400..700',
  'Urbanist': 'wght@400..700',
  'Onest': 'wght@400..700',
  'Red Hat Text': 'wght@400..700',
  'Instrument Sans': 'wght@400..700',
  'Schibsted Grotesk': 'wght@400..700',
  'Be Vietnam Pro': 'wght@400;500;600;700',
  'Gabarito': 'wght@400..700',
  'Lexend': 'wght@400..700',
  'Readex Pro': 'wght@400..700',
  'Noto Sans': 'wght@400..700',
  'Open Sans': 'wght@400..700',
  'Lato': 'wght@400;700',
  'Roboto': 'wght@400..700',
  'Poppins': 'wght@400;500;600;700',
  'Montserrat': 'wght@400..700',
  'Raleway': 'wght@400..700',
  'Comfortaa': 'wght@400..700',
  'Overpass': 'wght@400..700',
  'Exo 2': 'wght@400..700',
  'Chivo': 'wght@400..700',
  'Kumbh Sans': 'wght@400..700',
  'Jost': 'wght@400..700',
  'DM Sans': 'wght@400..700',
  'Tajawal': 'wght@400;500;700',
  'Almarai': 'wght@400;700',
  'Cairo': 'wght@400..700',
  'Vazirmatn': 'wght@400..700',
};

const loaded = new Set<string>();

export function fontQuery(family: string): string {
  const axis = FONT_AXES[family] ?? '';
  const name = family.trim().replace(/\s+/g, '+');
  return axis ? `family=${name}:${axis}` : `family=${name}`;
}

export function fontUrl(family: string): string {
  return `https://fonts.googleapis.com/css2?${fontQuery(family)}&display=swap`;
}

export function loadFont(family: string): void {
  if (typeof document === 'undefined' || !family) return;
  const clean = family.trim();
  if (loaded.has(clean)) return;
  loaded.add(clean);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = fontUrl(clean);
  link.dataset.kfont = clean;
  document.head.appendChild(link);
}

export function useSiteFonts(...families: Array<string | undefined>): void {
  const key = families.filter(Boolean).join('|');
  useEffect(() => {
    families.forEach((f) => {
      if (f) loadFont(f);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
