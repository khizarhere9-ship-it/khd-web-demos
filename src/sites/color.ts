import type { Palette } from './types';

function clamp(n: number, min = 0, max = 255): number {
  return Math.min(max, Math.max(min, n));
}

export function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '').trim();
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16);
  if (Number.isNaN(n)) return [0, 0, 0];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const to = (v: number) => clamp(Math.round(v)).toString(16).padStart(2, '0');
  return `#${to(r)}${to(g)}${to(b)}`;
}

/** Mix hex a → b by t (0 = a, 1 = b) */
export function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

export function alpha(hex: string, a: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/** Relative luminance 0..1 */
export function lum(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function isDark(hex: string): boolean {
  return lum(hex) < 0.28;
}

export interface PalInput {
  bg: string;
  ink: string;
  accent: string;
  accentInk?: string;
  bg2?: string;
  surface?: string;
  muted?: string;
  line?: string;
  band?: string;
  bandInk?: string;
}

/**
 * Compact palette builder. Only bg / ink / accent are mandatory — supporting
 * tones are derived tonally so every palette stays harmonious.
 */
export function pal(c: PalInput): Palette {
  const dark = isDark(c.bg);
  const bg2 = c.bg2 ?? mix(c.bg, c.ink, dark ? 0.07 : 0.055);
  const surface = c.surface ?? mix(c.bg, c.ink, dark ? 0.05 : 0.03);
  const muted = c.muted ?? mix(c.ink, c.bg, dark ? 0.42 : 0.4);
  const line = c.line ?? mix(c.bg, c.ink, dark ? 0.2 : 0.17);
  const accentInk = c.accentInk ?? (lum(c.accent) > 0.46 ? '#111111' : '#ffffff');
  const band = c.band ?? (dark ? mix(c.bg, '#000000', 0.4) : mix(c.ink, c.bg, 0.02));
  const bandInk = c.bandInk ?? (lum(band) > 0.45 ? '#121212' : mix(c.bg, '#ffffff', dark ? 0.78 : 0.62));
  return {
    bg: c.bg,
    bg2,
    surface,
    ink: c.ink,
    muted,
    line,
    accent: c.accent,
    accentInk,
    band,
    bandInk,
  };
}

/** Colour that pops on top of the dark band (accent if contrast allows, else band ink). */
export function bandPop(p: Palette): string {
  const band = p.band ?? p.ink;
  const bandInk = p.bandInk ?? p.bg;
  const diff = Math.abs(lum(p.accent) - lum(band));
  return diff > 0.17 ? p.accent : bandInk;
}

export function paletteVars(p: Palette): Record<string, string> {
  const band = p.band ?? p.ink;
  const bandInk = p.bandInk ?? p.bg;
  return {
    '--ks-pop': bandPop(p),
    '--ks-band-line': alpha(bandInk, 0.2),
    '--ks-band-muted': alpha(bandInk, 0.7),
    '--ks-bg': p.bg,
    '--ks-bg-2': p.bg2 ?? p.bg,
    '--ks-surface': p.surface ?? p.bg,
    '--ks-ink': p.ink,
    '--ks-muted': p.muted,
    '--ks-line': p.line,
    '--ks-accent': p.accent,
    '--ks-accent-ink': p.accentInk ?? '#ffffff',
    '--ks-band': p.band ?? p.ink,
    '--ks-band-ink': p.bandInk ?? p.bg,
    '--ks-ink-soft': alpha(p.ink, 0.06),
    '--ks-accent-soft': alpha(p.accent, 0.14),
    '--ks-accent-mid': alpha(p.accent, 0.42),
    '--ks-shot': alpha(isDark(p.bg) ? '#000000' : p.ink, isDark(p.bg) ? 0.5 : 0.18),
    '--ks-grid': alpha(p.line, 0.42),
    '--ks-bg-glass': alpha(p.bg, 0.8),
    '--ks-surface-glass': alpha(p.surface ?? p.bg, 0.72),
    '--ks-line-soft': alpha(p.line, 0.6),
  };
}
