import type { SiteConfig } from './types';

export type MotionKind = 'auto-slide' | 'choreographed';

export interface SiteMotionProfile {
  /** Unique CSS attribute value applied as data-motion on .ks-root */
  id: string;
  kind: MotionKind;
  label: string;
  /** Scroll direction for auto-slide luxury sites */
  dir?: 'left' | 'right';
  /** Duration for auto-slide loop in seconds */
  speed?: number;
}

/**
 * 21 completely distinct motion signatures — one unique profile for each of
 * the 20 luxury concept sites (maison, noir, riviera, deco) plus the
 * engine-built Qila Industries flagship (deco, 16th category).
 */
export const LUXURY_MOTION_PROFILES: readonly SiteMotionProfile[] = [
  { id: 'auto-reel-l', kind: 'auto-slide', label: 'Silk Reel Left', dir: 'left', speed: 28 },
  { id: 'veil-curtain', kind: 'choreographed', label: 'Velvet Curtain Wipe' },
  { id: 'auto-reel-r', kind: 'auto-slide', label: 'Silk Reel Right', dir: 'right', speed: 34 },
  { id: 'cinema-blur', kind: 'choreographed', label: 'Cinema Focus Pull' },
  { id: 'auto-reel-slow', kind: 'auto-slide', label: 'Atelier Slow Drift', dir: 'left', speed: 44 },
  { id: 'iris-bloom', kind: 'choreographed', label: 'Iris Aperture Reveal' },
  { id: 'auto-reel-step', kind: 'auto-slide', label: 'Gallery Reverse Drift', dir: 'right', speed: 26 },
  { id: 'deco-shimmer', kind: 'choreographed', label: 'Gilded Sheen Sweep' },
  { id: 'silk-glide-l', kind: 'auto-slide', label: 'Ribbon Glide Left', dir: 'left', speed: 32 },
  { id: 'film-pan-r', kind: 'choreographed', label: 'Slow Ken Burns Pan' },
  { id: 'auto-reel-brisk', kind: 'auto-slide', label: 'Showcase Glide Right', dir: 'right', speed: 38 },
  { id: 'atelier-float', kind: 'choreographed', label: 'Floating Editorial Drift' },
  { id: 'velvet-tilt', kind: 'choreographed', label: 'Tilted Settle Reveal' },
  { id: 'horizon-sweep', kind: 'auto-slide', label: 'Horizon Pan Left', dir: 'left', speed: 30 },
  { id: 'pendulum-soft', kind: 'choreographed', label: 'Soft Pendulum Sway' },
  { id: 'prism-scale', kind: 'choreographed', label: 'Prism Depth Scale' },
  { id: 'ribbon-drift', kind: 'auto-slide', label: 'Couture Drift Right', dir: 'right', speed: 42 },
  { id: 'ink-wipe', kind: 'choreographed', label: 'Diagonal Ink Wipe' },
  { id: 'soft-focus', kind: 'choreographed', label: 'Warm Soft Focus' },
  { id: 'mirror-reveal', kind: 'auto-slide', label: 'Mirror Glide Left', dir: 'left', speed: 36 },
  { id: 'fortress-rise', kind: 'choreographed', label: 'Fortress Monolith Rise' },
] as const;

const STANDARD_MOTION_IDS = [
  'veil-curtain',
  'cinema-blur',
  'iris-bloom',
  'film-pan-r',
  'atelier-float',
  'velvet-tilt',
  'pendulum-soft',
  'prism-scale',
  'ink-wipe',
  'soft-focus',
] as const;

/** Stable string hash for deterministic per-site assignment. */
function hashSlug(slug: string): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Returns a unique motion profile for every luxury site (maison/noir/riviera/deco)
 * based on its deterministic position in the luxury sites list (20 concepts + the
 * Qila Industries flagship = 21), and a varied profile for non-luxury concept sites.
 */
const LUXURY_HOUSES = new Set(['maison', 'noir', 'riviera', 'deco']);

export function getSiteMotion(site: SiteConfig, allSites?: readonly SiteConfig[]): SiteMotionProfile {
  if (LUXURY_HOUSES.has(site.house)) {
    const luxList = allSites
      ? allSites.filter((s) => LUXURY_HOUSES.has(s.house))
      : [];
    const idx = luxList.findIndex((s) => s.slug === site.slug);
    if (idx >= 0) {
      return LUXURY_MOTION_PROFILES[idx % LUXURY_MOTION_PROFILES.length];
    }
    return LUXURY_MOTION_PROFILES[hashSlug(site.slug) % LUXURY_MOTION_PROFILES.length];
  }
  const stdId = STANDARD_MOTION_IDS[hashSlug(site.slug) % STANDARD_MOTION_IDS.length];
  return { id: stdId, kind: 'choreographed', label: stdId };
}
