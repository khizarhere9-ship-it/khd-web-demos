import React from 'react';

export function money(n: number): string {
  return `Rs ${n.toLocaleString('en-US')}`;
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Inline rich-text parser for headings:
 *   *word*  → italic accent (em)
 *   _word_  → outline stroke text
 */
export function parseRich(text: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\*[^*]+\*|_[^_]+_)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const token = m[0];
    if (token.startsWith('*')) {
      out.push(
        <em key={`em-${k++}`} className="ks-em">
          {token.slice(1, -1)}
        </em>
      );
    } else {
      out.push(
        <span key={`ol-${k++}`} className="ks-outline">
          {token.slice(1, -1)}
        </span>
      );
    }
    last = m.index + token.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function stripRich(text: string): string {
  return text.replace(/[*_]/g, '');
}

/** Auto monogram from a brand name (e.g. "Maison Éclat" → "MÉ"). */
export function autoMark(brand: string): string {
  const words = brand.replace(/[^A-Za-zÀ-ÿ0-9\s]/g, '').split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'KH';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/** Resolve an external / anchor / internal href. */
export function isExternal(href: string): boolean {
  return /^https?:|^mailto:|^tel:/.test(href);
}
