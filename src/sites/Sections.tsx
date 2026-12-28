import React, { useState } from 'react';
import { ArrowRight, Check, Plus, Sparkles } from 'lucide-react';
import type { SectionConfig, SiteConfig, SiteItem } from './types';
import { useCart } from './cartStore';
import { FeatureIcon } from './icons';
import { money, pad2, parseRich, stripRich } from './util';
import { SmartLink } from './SmartLink';
import { SectionHead, d, splitNote } from './sectionBits';
import { ENGINE_SITES } from './registry';
import { getSiteMotion } from './motion';
import { useHoldPause } from './hooks';

export interface SectionProps {
  section: SectionConfig;
  index: number;
  config: SiteConfig;
  categoryTitle: string;
  onAnchor: (id: string) => void;
  alt?: boolean;
}

/* ── MARQUEE ────────────────────────────────────────────────── */
export const MarqueeSection: React.FC<SectionProps> = ({ section, index, config }) => {
  const base = section.words && section.words.length > 0 ? section.words : [config.brand, 'KH Digital', 'Concept Site'];
  let seq = [...base];
  while (seq.length < 6) seq = [...seq, ...base];
  const dur = section.layout === 'fast' ? 18 : section.layout === 'slow' ? 46 : 30;
  const { held, bind } = useHoldPause();
  return (
    <div id={`s-${index + 1}`} className={`ks-mq-band ks-band ${section.layout === 'tilt' ? 'is-tilt' : ''}`}>
      <div className={`ks-marquee ${held ? 'is-held' : ''}`} aria-hidden="true" {...bind}>
        <div className="ks-mtrack" style={{ '--ks-mdur': `${dur}s` } as React.CSSProperties}>
          {Array.from({ length: 2 }).flatMap((_, rep) =>
            seq.map((w, i) => (
              <span key={`${rep}-${i}`} className="ks-mq-word">
                <span className={i % 4 === 3 ? 'ks-outline' : i % 4 === 1 ? 'ks-em' : ''}>{w}</span>
                <span className="ks-mq-star">
                  <Sparkles strokeWidth={1.5} />
                </span>
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* ── STORY ──────────────────────────────────────────────────── */
export const StorySection: React.FC<SectionProps> = ({ section, index, config, categoryTitle, onAnchor, alt }) => {
  const layout = section.layout && ['left', 'right', 'overlap', 'wide'].includes(section.layout) ? section.layout : index % 2 === 0 ? 'overlap' : 'right';
  const img = section.img ?? config.hero.images[1] ?? config.hero.images[0];
  const [noteBig, noteSmall] = splitNote(section.note);
  return (
    <section id={`s-${index + 1}`} className={`ks-sec ${alt ? 'ks-sec-alt' : ''}`}>
      <div className="ks-wrap">
        <div className={`ks-story ks-story-${layout}`}>
          <div className="ks-story-media" data-reveal={layout === 'wide' ? 'zoom' : 'clip'}>
            <div className="ks-img ks-zoom">
              <img src={img} alt={`${config.brand} — ${categoryTitle}`} loading="lazy" />
            </div>
            {noteBig ? (
              <div className="ks-story-badge">
                <b>{noteBig}</b>
                {noteSmall ? <span>{noteSmall}</span> : null}
              </div>
            ) : null}
          </div>
          <div className="ks-story-copy">
            {section.eyebrow ? (
              <span className="ks-eyebrow" data-reveal>
                {section.eyebrow}
              </span>
            ) : null}
            {section.title ? (
              <h2 className="ks-display ks-story-title" data-reveal style={d(80)}>
                {parseRich(section.title)}
              </h2>
            ) : null}
            {section.lead ? (
              <p className="ks-lead ks-story-lead" data-reveal style={d(150)}>
                {section.lead}
              </p>
            ) : null}
            {section.bullets && section.bullets.length > 0 ? (
              <ul className="ks-story-bullets" data-reveal style={d(220)}>
                {section.bullets.map((b) => (
                  <li key={b}>
                    <Check strokeWidth={1.8} aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.cta ? (
              <div data-reveal style={d(290)}>
                <SmartLink href={section.cta.href} className="ks-btn" onAnchor={onAnchor}>
                  {section.cta.label}
                  <ArrowRight aria-hidden="true" />
                </SmartLink>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── COLLECTION ─────────────────────────────────────────────── */
const ItemCard: React.FC<{ item: SiteItem; config: SiteConfig; delay: number; noReveal?: boolean }> = ({ item, config, delay, noReveal }) => {
  const cart = useCart();
  const line = cart.lines.find((l) => l.id === item.id);
  return (
    <article
      className={`ks-item ks-zoom ${line ? 'is-added' : ''}`}
      {...(noReveal ? {} : { 'data-reveal': '', style: d(delay) })}
    >
      <div className="ks-item-media ks-img">
        <img src={item.img} alt={item.name} loading="lazy" />
        {item.tag ? <span className="ks-item-tag">{item.tag}</span> : null}
      </div>
      <div className="ks-item-body">
        {item.meta ? <span className="ks-item-meta">{item.meta}</span> : null}
        <h3 className="ks-display ks-item-name">{item.name}</h3>
        <div className="ks-item-foot">
          <span className="ks-item-price">{money(item.price ?? 0)}</span>
          <button
            type="button"
            className="ks-item-add"
            aria-label={`Add ${item.name} to ${config.cart.label}`}
            onClick={() => {
              cart.add(item);
              cart.setOpen(true);
            }}
          >
            {line ? (
              <>
                <Check aria-hidden="true" /> {line.qty} added
              </>
            ) : (
              <>
                <Plus aria-hidden="true" /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export const CollectionSection: React.FC<SectionProps> = ({ section, index, config, onAnchor, alt }) => {
  const layout = section.layout && ['grid', 'rail', 'list', 'mosaic', 'feature'].includes(section.layout) ? section.layout : 'grid';
  const items = section.items ?? [];
  const motion = getSiteMotion(config, ENGINE_SITES);
  const useAutoReel = motion.kind === 'auto-slide' && items.length >= 3;
  const [reelPaused, setReelPaused] = useState(false);
  const { held, bind } = useHoldPause();
  const pausedNow = reelPaused || held;
  return (
    <section id={`s-${index + 1}`} className={`ks-sec ${alt ? 'ks-sec-alt' : ''}`}>
      <div className="ks-wrap">
        <SectionHead section={section} />
        {useAutoReel ? (
          <>
            <div className="ks-autoreel" aria-label="Auto-sliding showcase" {...bind}>
              <div
                className={`ks-autoreel-track ${motion.dir === 'right' ? 'is-rev' : ''} ${pausedNow ? 'is-paused' : ''}`}
                style={{ '--ks-reel-dur': `${motion.speed ?? 32}s` } as React.CSSProperties}
              >
                <div className="ks-autoreel-set">
                  {items.map((item, i) => (
                    <ItemCard key={`a-${item.id}-${i}`} item={item} config={config} delay={0} noReveal />
                  ))}
                </div>
                <div className="ks-autoreel-set" aria-hidden="true">
                  {items.map((item, i) => (
                    <ItemCard key={`b-${item.id}-${i}`} item={item} config={config} delay={0} noReveal />
                  ))}
                </div>
              </div>
            </div>
            <div className="ks-autoreel-controls">
              <span className="ks-autoreel-hint">
                <span className={`ks-autoreel-dot ${pausedNow ? 'is-paused' : ''}`} aria-hidden="true" />
                {reelPaused ? 'Paused' : held ? 'Hold to pause' : 'Auto-sliding'} · {motion.label}
              </span>
              <button
                type="button"
                className="ks-autoreel-toggle"
                onClick={() => setReelPaused((p) => !p)}
              >
                {reelPaused ? 'Resume slide' : 'Pause slide'}
              </button>
            </div>
          </>
        ) : (
          <div className={`ks-items ks-items-${layout}`}>
            {items.map((item, i) => (
              <ItemCard key={item.id} item={item} config={config} delay={(i % 4) * 80} />
            ))}
          </div>
        )}
        {section.note || section.cta ? (
          <div className="ks-sec-foot" data-reveal>
            {section.note ? (
              <span className="ks-sec-note">
                <Sparkles aria-hidden="true" />
                {section.note}
              </span>
            ) : (
              <span />
            )}
            {section.cta ? (
              <SmartLink href={section.cta.href} className="ks-link" onAnchor={onAnchor}>
                {section.cta.label}
                <ArrowRight aria-hidden="true" />
              </SmartLink>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
};

/* ── SHOWCASE ───────────────────────────────────────────────── */
export const ShowcaseSection: React.FC<SectionProps> = ({ section, index, config, onAnchor, alt }) => {
  const layout = section.layout && ['rows', 'flip', 'stack'].includes(section.layout) ? section.layout : 'rows';
  const rows = section.rows ?? [];
  return (
    <section id={`s-${index + 1}`} className={`ks-sec ${alt ? 'ks-sec-alt' : ''}`}>
      <div className="ks-wrap">
        <SectionHead section={section} />
        <div className={`ks-show ks-show-${layout}`}>
          {rows.map((row, i) => (
            <article key={row.title} className="ks-show-row">
              <div className="ks-show-media" data-reveal={layout === 'stack' ? 'zoom' : i % 2 === 0 ? 'left' : 'right'}>
                <div className="ks-img ks-zoom">
                  <img src={row.img} alt={row.title} loading="lazy" />
                </div>
                {row.tag ? <span className="ks-show-tag">{row.tag}</span> : null}
              </div>
              <div className="ks-show-copy" data-reveal>
                <span className="ks-show-no ks-display">{pad2(i + 1)}</span>
                <h3 className="ks-display ks-show-title">{row.title}</h3>
                <p className="ks-lead ks-show-text">{row.text}</p>
                {section.cta ? (
                  <SmartLink href={section.cta.href} className="ks-link" onAnchor={onAnchor}>
                    {section.cta.label}
                    <ArrowRight aria-hidden="true" />
                  </SmartLink>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        {section.note ? (
          <div className="ks-sec-foot" data-reveal>
            <span className="ks-sec-note">
              <Sparkles aria-hidden="true" />
              {section.note}
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
};

/* ── FEATURES ───────────────────────────────────────────────── */
export const FeaturesSection: React.FC<SectionProps> = ({ section, index, alt }) => {
  const layout = section.layout && ['cards', 'pillars', 'list', 'bento'].includes(section.layout) ? section.layout : 'cards';
  const features = section.features ?? [];
  return (
    <section id={`s-${index + 1}`} className={`ks-sec ${alt ? 'ks-sec-alt' : ''}`}>
      <div className="ks-wrap">
        <SectionHead section={section} />
        <div className={`ks-feats ks-feats-${layout}`}>
          {features.map((f, i) => (
            <article key={f.title} className="ks-card ks-feature" data-reveal style={d((i % 4) * 90)}>
              <div className="ks-feature-top">
                <span className="ks-feature-ico">
                  <FeatureIcon name={f.icon} />
                </span>
                <span className="ks-feature-no ks-display">{pad2(i + 1)}</span>
              </div>
              <h3 className="ks-display ks-feature-title">{f.title}</h3>
              <p className="ks-feature-text">{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── STATS ──────────────────────────────────────────────────── */
export const StatsSection: React.FC<SectionProps> = ({ section, index }) => {
  const stats = section.stats ?? [];
  const plain = section.layout === 'plain';
  const hasHead = Boolean(section.eyebrow || section.title);
  if (plain) {
    return (
      <section id={`s-${index + 1}`} className="ks-sec ks-sec-tight">
        <div className="ks-wrap">
          <SectionHead section={section} />
          <div className="ks-stats-plain">
            {stats.map((s, i) => (
              <div key={s.l} className="ks-stat" data-reveal style={d(i * 80)}>
                <b>{s.v}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  return (
    <div id={`s-${index + 1}`} className="ks-stats-wrap ks-band">
      <div className="ks-wrap">
        <div className={`ks-stats-in ${hasHead ? 'has-head' : ''}`}>
          {hasHead ? (
            <div className="ks-sec-head" data-reveal>
              {section.eyebrow ? <span className="ks-eyebrow">{section.eyebrow}</span> : null}
              {section.title ? <h2 className="ks-display ks-sec-title">{parseRich(section.title)}</h2> : null}
            </div>
          ) : null}
          <div className="ks-stats-grid">
            {stats.map((s, i) => (
              <div key={s.l} className="ks-stat" data-reveal style={d(i * 90)}>
                <b>{s.v}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── GALLERY ────────────────────────────────────────────────── */
export const GallerySection: React.FC<SectionProps> = ({ section, index, config, alt }) => {
  const layout = section.layout && ['masonry', 'grid2', 'strip', 'polaroid'].includes(section.layout) ? section.layout : 'masonry';
  const imgs = section.imgs && section.imgs.length > 0 ? section.imgs : config.hero.images;
  return (
    <section id={`s-${index + 1}`} className={`ks-sec ${alt ? 'ks-sec-alt' : ''}`}>
      <div className="ks-wrap">
        <SectionHead section={section} />
        <div className={`ks-gal ks-gal-${layout}`}>
          {imgs.map((src, i) => (
            <figure key={`${src}-${i}`} className="ks-gal-item ks-zoom" data-reveal={layout === 'polaroid' ? 'zoom' : 'fade'} style={d(i * 70)}>
              <img src={src} alt={`${stripRich(config.brand)} gallery ${i + 1}`} loading="lazy" />
              <figcaption>
                <span>{pad2(i + 1)}</span>
                {layout === 'polaroid' ? <span>{config.category.toUpperCase()} · KH DIGITAL</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
        {section.note ? (
          <div className="ks-sec-foot" data-reveal>
            <span className="ks-sec-note">
              <Sparkles aria-hidden="true" />
              {section.note}
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
};
