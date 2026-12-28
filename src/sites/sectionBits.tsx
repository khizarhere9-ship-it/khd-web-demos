import React from 'react';
import type { SectionConfig } from './types';
import { parseRich } from './util';

export const d = (ms: number): React.CSSProperties => ({ '--ks-d': `${ms}ms` }) as React.CSSProperties;

/** Standard section heading block (eyebrow + display title + lead). */
export const SectionHead: React.FC<{ section: SectionConfig }> = ({ section }) => {
  const align = section.align ?? 'left';
  if (!section.eyebrow && !section.title && !section.lead) return null;
  return (
    <div className="ks-sec-head" data-align={align} data-reveal>
      {section.eyebrow ? <span className="ks-eyebrow">{section.eyebrow}</span> : null}
      {section.title ? <h2 className="ks-display ks-sec-title">{parseRich(section.title)}</h2> : null}
      {section.lead ? <p className="ks-lead ks-sec-lead">{section.lead}</p> : null}
    </div>
  );
};

/** Splits "15+ | Years of craft" notes into [headline, caption]. */
export function splitNote(note?: string): [string, string] {
  if (!note) return ['', ''];
  const [a, ...rest] = note.split('|');
  return [a.trim(), rest.join('|').trim()];
}

export const sectionAnchor = (index: number) => `s-${index + 1}`;
