import { useEffect, useState } from 'react';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredPreference(storageKey: string, defaultTheme: ThemePreference): ThemePreference {
  try {
    const val = window.localStorage.getItem(storageKey);
    if (val === 'light' || val === 'dark' || val === 'system') return val;
  } catch {
    // Ignore storage access errors
  }
  return defaultTheme;
}

/**
 * Per-brand isolated dual-theme hook (Light / Dark / System) with localStorage persistence.
 * Never touches k_H cart storage (`kh-restaurant-cart-v1`) or other brands' preferences.
 */
export function useBrandTheme(brandId: string, defaultTheme: ThemePreference = 'system') {
  const storageKey = `theme:${brandId}`;
  const [preference, setPreferenceState] = useState<ThemePreference>(() =>
    typeof window !== 'undefined' ? readStoredPreference(storageKey, defaultTheme) : defaultTheme
  );
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => getSystemTheme());

  useEffect(() => {
    setPreferenceState(readStoredPreference(storageKey, defaultTheme));
  }, [storageKey, defaultTheme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const resolved: ResolvedTheme = preference === 'system' ? systemTheme : preference;

  const setPreference = (next: ThemePreference) => {
    setPreferenceState(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // Ignore storage access errors
    }
  };

  return { preference, resolved, setPreference };
}
