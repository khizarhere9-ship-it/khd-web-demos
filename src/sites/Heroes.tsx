import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import type { Cta, HeroConfig, SiteConfig, Stat } from './types';
import { pad2, parseRich, stripRich } from './util';
import { SmartLink } from './SmartLink';
import { useHoldPause } from './hooks';

interface HeroProps {
  config: SiteConfig;
  categoryTitle: string;
  onAnchor: (id: string) => void;
}

const d = (ms: number): React.CSSProperties => ({ '--ks-d': `${ms}ms` }) as React.CSSProperties;

export const TitleLines: React.FC<{ lines: string[]; className?: string }> = ({ lines, className }) => (
  <>
    {lines.map((line, i) => (
      <span key={i} className={`ks-hl ${className ?? ''}`}>
        {parseRich(line)}
      </span>
    ))}
  </>
);

const CtaButtons: React.FC<{ ctas?: Cta[]; light?: boolean; onAnchor: (id: string) => void }> = ({ ctas, light, onAnchor }) => {
  if (!ctas || ctas.length === 0) return null;
  return (
    <>
      {ctas.map((c, i) => (
        <SmartLink
          key={`${c.href}-${i}`}
          href={c.href}
          onAnchor={onAnchor}
          className={`ks-btn ${i === 0 ? (light ? 'ks-btn-light' : '') : light ? 'ks-btn-ghost-light' : 'ks-btn-line'}`}
        >
          {c.label}
          {i === 0 ? <ArrowRight aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
        </SmartLink>
      ))}
    </>
  );
};

const HeroStats: React.FC<{ stats?: Stat[]; className?: string; delay?: number }> = ({ stats, className, delay = 460 }) => {
  if (!stats || stats.length === 0) return null;
  return (
    <div className={`ks-hero-stats ${className ?? ''}`} data-h style={d(delay)}>
      {stats.map((s) => (
        <div key={s.l} className="ks-hstat">
          <b>{s.v}</b>
          <span>{s.l}</span>
        </div>
      ))}
    </div>
  );
};

/** Rotating circular type badge — pure SVG, no images. */
export const SpinBadge: React.FC<{ text?: string; className?: string }> = ({ text = 'KH DIGITAL · SHOWROOM ·', className }) => {
  const id = useId().replace(/:/g, '');
  return (
    <div className={`ks-spin-badge ${className ?? ''}`} aria-hidden="true">
      <svg className="ks-spin-ring" viewBox="0 0 100 100">
        <defs>
          <path id={id} d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
        </defs>
        <text fontSize="9.2" letterSpacing="2" fill="currentColor" fontWeight="700">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <Sparkles className="ks-spin-core" strokeWidth={1.5} />
    </div>
  );
};

/* ── 01 · SPLIT ─────────────────────────────────────────────── */
const SplitHero: React.FC<HeroProps> = ({ config, categoryTitle, onAnchor }) => {
  const h = config.hero;
  return (
    <section className="ks-hero ks-hero-split">
      <div className="ks-wrap ks-hero-grid">
        <div className="ks-hero-copy">
          <div data-h style={d(60)}>
            <span className="ks-eyebrow">{h.eyebrow}</span>
          </div>
          <h1 className="ks-display ks-hero-title" data-h style={d(140)}>
            <TitleLines lines={h.title} />
          </h1>
          <p className="ks-lead ks-hero-lead" data-h style={d(240)}>
            {h.lead}
          </p>
          <div className="ks-hero-ctas" data-h style={d(320)}>
            <CtaButtons ctas={h.ctas} onAnchor={onAnchor} />
          </div>
          <HeroStats stats={h.stats} />
        </div>
        <div className="ks-hero-visual" data-h style={d(220)}>
          <div className="ks-img ks-ar-45 ks-zoom">
            <img src={h.images[0]} alt={`${config.brand} — ${categoryTitle}`} />
          </div>
          {h.images[1] ? (
            <div className="ks-hero-card">
              <div className="ks-img">
                <img src={h.images[1]} alt="" />
              </div>
              <div>
                <b>{stripRich(h.title[h.title.length - 1])}</b>
                <span>{config.brand}</span>
              </div>
            </div>
          ) : null}
          <span className="ks-hero-badge">
            <Sparkles aria-hidden="true" />
            {h.caption ?? categoryTitle}
          </span>
        </div>
      </div>
    </section>
  );
};

/* ── 02 · SLIDER ────────────────────────────────────────────── */
const SliderHero: React.FC<HeroProps> = ({ config, categoryTitle, onAnchor }) => {
  const h = config.hero;
  const slides = h.slides && h.slides.length > 0 ? h.slides : [{ tag: categoryTitle, title: stripRich(h.title.join(' ')), text: h.lead }];
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const { held, bind } = useHoldPause();
  const timer = useRef<number | null>(null);
  const count = slides.length;

  useEffect(() => {
    if (paused || held || count < 2) return;
    timer.current = window.setInterval(() => setIdx((i) => (i + 1) % count), 6200);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused, held, count]);

  const go = (n: number) => setIdx((n + count) % count);

  return (
    <section className="ks-hero ks-hero-slider">
      <div className="ks-wrap">
        <div className="ks-slider-top">
          <div>
            <div data-h style={d(60)}>
              <span className="ks-eyebrow">{h.eyebrow}</span>
            </div>
            <h1 className="ks-display ks-hero-title" data-h style={d(130)}>
              <TitleLines lines={h.title} />
            </h1>
          </div>
          <div data-h style={d(230)}>
            <p className="ks-lead ks-hero-lead">{h.lead}</p>
            <div className="ks-hero-ctas">
              <CtaButtons ctas={h.ctas} onAnchor={onAnchor} />
            </div>
          </div>
        </div>

        <div
          className="ks-slider-stage"
          data-h
          style={d(280)}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          {...bind}
          role="region"
          aria-roledescription="carousel"
          aria-label={`${config.brand} highlights`}
        >
          {slides.map((s, i) => (
            <div key={i} className={`ks-slide ${i === idx ? 'is-active' : ''}`} aria-hidden={i !== idx}>
              <img src={h.images[i % h.images.length]} alt={stripRich(s.title)} loading={i === 0 ? 'eager' : 'lazy'} />
              <div className="ks-slide-shade" />
              <div className="ks-slide-copy">
                <span className="ks-slide-tag">{s.tag}</span>
                <h2>{parseRich(s.title)}</h2>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
          <div className="ks-slider-nav">
            <button type="button" onClick={() => go(idx - 1)} aria-label="Previous slide">
              <ArrowLeft aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(idx + 1)} aria-label="Next slide">
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
          <div className="ks-slider-dots">
            {slides.map((_, i) => (
              <button key={i} type="button" className={i === idx ? 'is-on' : ''} onClick={() => go(i)} aria-label={`Go to slide ${i + 1}`}>
                <i />
                <span>{pad2(i + 1)}</span>
              </button>
            ))}
          </div>
          <div className="ks-slider-count" aria-live="polite">
            {pad2(idx + 1)} <small>/ {pad2(count)}</small>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── 03 · TYPE ──────────────────────────────────────────────── */
const TypeHero: React.FC<HeroProps> = ({ config, categoryTitle, onAnchor }) => {
  const h = config.hero;
  return (
    <section className="ks-hero ks-hero-type">
      <div className="ks-wrap">
        <div data-h style={d(60)}>
          <span className="ks-eyebrow">{h.eyebrow}</span>
        </div>
        <h1 className="ks-display ks-type-title" data-h style={d(120)}>
          <TitleLines lines={h.title} />
        </h1>
        <div className="ks-type-row">
          <div data-h style={d(240)}>
            <p className="ks-lead ks-hero-lead">{h.lead}</p>
            <div className="ks-hero-ctas">
              <CtaButtons ctas={h.ctas} onAnchor={onAnchor} />
            </div>
          </div>
          <HeroStats stats={h.stats} delay={300} />
        </div>
        <div className="ks-type-strip" data-h style={d(360)}>
          {h.images.slice(0, 3).map((src, i) => (
            <div key={i} className="ks-img ks-zoom">
              <img src={src} alt={`${config.brand} visual ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'} />
            </div>
          ))}
        </div>
        <div className="ks-type-caption">
          <span>{h.caption ?? `${categoryTitle} · Concept ${pad2(config.variant)}`}</span>
          <span>{config.brand}</span>
        </div>
      </div>
    </section>
  );
};

/* ── 04 · COLLAGE ───────────────────────────────────────────── */
const CollageHero: React.FC<HeroProps> = ({ config, categoryTitle, onAnchor }) => {
  const h = config.hero;
  const tags = ['Signature', 'Detail', 'Atmosphere'];
  return (
    <section className="ks-hero ks-hero-collage">
      <div className="ks-wrap ks-collage-stage">
        <div className="ks-collage-copy">
          <div data-h style={d(60)}>
            <span className="ks-eyebrow">{h.eyebrow}</span>
          </div>
          <h1 className="ks-display ks-hero-title" data-h style={d(130)}>
            <TitleLines lines={h.title} />
          </h1>
          <p className="ks-lead ks-hero-lead" data-h style={d(230)}>
            {h.lead}
          </p>
          <div className="ks-hero-ctas" data-h style={d(300)}>
            <CtaButtons ctas={h.ctas} onAnchor={onAnchor} />
          </div>
          <div className="ks-collage-note" data-h style={d(380)}>
            <Sparkles aria-hidden="true" />
            {h.caption ?? `${categoryTitle} · Est. concept`}
          </div>
          {h.stats && h.stats.length > 0 ? (
            <div className="ks-hero-stats" data-h style={d(430)}>
              {h.stats.slice(0, 3).map((s) => (
                <div key={s.l} className="ks-hstat">
                  <b>{s.v}</b>
                  <span>{s.l}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div className="ks-collage-grid-m">
          {h.images.slice(0, 3).map((src, i) => (
            <div key={i} className={`ks-collage-item ks-collage-${'abc'[i]}`} data-h style={d(260 + i * 120)}>
              <div className="ks-img ks-zoom">
                <img src={src} alt={`${config.brand} ${tags[i]}`} loading={i === 0 ? 'eager' : 'lazy'} />
              </div>
              <span className="ks-collage-tag">
                {pad2(i + 1)} — {tags[i]}
              </span>
            </div>
          ))}
        </div>
        <SpinBadge />
      </div>
    </section>
  );
};

/* ── 05 · FRAME ─────────────────────────────────────────────── */
const FrameHero: React.FC<HeroProps> = ({ config, categoryTitle, onAnchor }) => {
  const h = config.hero;
  return (
    <section className="ks-hero ks-hero-frame">
      <div className="ks-frame-wrap">
        <img className="ks-frame-img" src={h.images[0]} alt={`${config.brand} — ${categoryTitle}`} />
        <div className="ks-frame-shade" />
        <div className="ks-frame-top" data-h style={d(80)}>
          <span className="ks-eyebrow">{h.eyebrow}</span>
          <span className="ks-chip">{h.caption ?? `${categoryTitle} · ${config.brand}`}</span>
        </div>
        <div className="ks-frame-copy">
          <h1 className="ks-display ks-hero-title" data-h style={d(160)}>
            <TitleLines lines={h.title} />
          </h1>
          <p className="ks-lead ks-hero-lead" data-h style={d(270)}>
            {h.lead}
          </p>
          <div className="ks-hero-ctas" data-h style={d(340)}>
            <CtaButtons ctas={h.ctas} light onAnchor={onAnchor} />
          </div>
          <HeroStats stats={h.stats} delay={420} />
        </div>
      </div>
    </section>
  );
};

/* ── 06 · ARCH ──────────────────────────────────────────────── */
const ArchHero: React.FC<HeroProps> = ({ config, categoryTitle, onAnchor }) => {
  const h = config.hero;
  return (
    <section className="ks-hero ks-hero-arch">
      <div className="ks-wrap">
        <div className="ks-arch-head">
          <span className="ks-eyebrow" data-h style={d(60)}>
            {h.eyebrow}
          </span>
          <h1 className="ks-display ks-hero-title" data-h style={d(120)}>
            <TitleLines lines={h.title} />
          </h1>
        </div>
        <div className="ks-arch-stage">
          <div className="ks-arch-side ks-arch-left" data-h style={d(320)}>
            <div className="ks-img ks-zoom">
              <img src={h.images[1] ?? h.images[0]} alt={`${config.brand} detail`} loading="lazy" />
            </div>
            <span>{pad2(1)} — Detail</span>
          </div>
          <div className="ks-arch-main" data-h style={d(190)}>
            <div className="ks-img ks-zoom">
              <img src={h.images[0]} alt={`${config.brand} — ${categoryTitle}`} />
            </div>
            <SpinBadge />
          </div>
          <div className="ks-arch-side ks-arch-right" data-h style={d(400)}>
            <div className="ks-img ks-zoom">
              <img src={h.images[2] ?? h.images[0]} alt={`${config.brand} ${categoryTitle}`} loading="lazy" />
            </div>
            <span>{pad2(2)} — {categoryTitle}</span>
          </div>
        </div>
        <div className="ks-arch-foot">
          <p className="ks-lead ks-hero-lead" data-h style={d(260)}>
            {h.lead}
          </p>
          <div className="ks-hero-ctas" data-h style={d(320)}>
            <CtaButtons ctas={h.ctas} onAnchor={onAnchor} />
          </div>
          <HeroStats stats={h.stats} delay={380} />
        </div>
      </div>
    </section>
  );
};

/* ── 07 · DUO ───────────────────────────────────────────────── */
const DuoHero: React.FC<HeroProps> = ({ config, categoryTitle, onAnchor }) => {
  const h = config.hero;
  return (
    <section className="ks-hero ks-hero-duo">
      <div className="ks-wrap">
        <div className="ks-duo-top">
          <span className="ks-eyebrow" data-h style={d(60)}>
            {h.eyebrow}
          </span>
          <h1 className="ks-display ks-hero-title" data-h style={d(130)}>
            <TitleLines lines={h.title} />
          </h1>
          <p className="ks-lead ks-hero-lead" data-h style={d(230)}>
            {h.lead}
          </p>
          <div className="ks-hero-ctas" data-h style={d(300)}>
            <CtaButtons ctas={h.ctas} onAnchor={onAnchor} />
          </div>
        </div>
        <div className="ks-duo-grid">
          {h.images.slice(0, 2).map((src, i) => (
            <div key={i} className="ks-duo-col" data-h style={d(280 + i * 130)}>
              <div className="ks-img ks-zoom">
                <img src={src} alt={`${config.brand} — ${i === 0 ? 'Signature' : 'Atelier'}`} loading={i === 0 ? 'eager' : 'lazy'} />
              </div>
              <div className="ks-duo-cap">
                <b>{pad2(i + 1)}</b>
                <span>{i === 0 ? h.caption ?? h.eyebrow : `${config.brand} · ${categoryTitle}`}</span>
              </div>
            </div>
          ))}
        </div>
        <HeroStats stats={h.stats} className="ks-duo-stats" delay={420} />
      </div>
    </section>
  );
};

/* ── 08 · POSTER ────────────────────────────────────────────── */
const PosterHero: React.FC<HeroProps> = ({ config, categoryTitle, onAnchor }) => {
  const h = config.hero;
  return (
    <section className="ks-hero ks-hero-poster ks-band">
      <div className="ks-wrap ks-poster-top" data-h style={d(60)}>
        <span className="ks-eyebrow">{h.eyebrow}</span>
        <span className="ks-poster-meta">
          {h.caption ?? `${categoryTitle} — Concept ${pad2(config.variant)}`}
        </span>
      </div>
      <div className="ks-poster-words">
        <h1 className="ks-display ks-poster-title" data-h style={d(140)}>
          <TitleLines lines={h.title} />
        </h1>
      </div>
      <div className="ks-wrap ks-poster-bottom">
        <div data-h style={d(260)}>
          <p className="ks-lead ks-hero-lead">{h.lead}</p>
          <div className="ks-hero-ctas">
            <CtaButtons ctas={h.ctas} light onAnchor={onAnchor} />
          </div>
        </div>
        <div className="ks-poster-pics" data-h style={d(340)}>
          {h.images.slice(0, 2).map((src, i) => (
            <div key={i} className="ks-img ks-zoom">
              <img src={src} alt={`${config.brand} visual ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'} />
            </div>
          ))}
        </div>
        {h.stats && h.stats.length > 0 ? (
          <div className="ks-poster-stats" data-h style={d(420)}>
            {h.stats.slice(0, 4).map((s) => (
              <div key={s.l} className="ks-hstat">
                <b>{s.v}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
};

/* ── 09 · TICKER ────────────────────────────────────────────── */
const TickerHero: React.FC<HeroProps> = ({ config, categoryTitle, onAnchor }) => {
  const h = config.hero;
  const tokens = useMemo(() => {
    const words = h.title.map((t) => stripRich(t)).filter(Boolean);
    return words.length > 0 ? words : [config.brand];
  }, [h.title, config.brand]);
  const reps = tokens.length < 3 ? 5 : 4;
  const plainTitle = stripRich(h.title.join(' '));
  const { held, bind } = useHoldPause();

  return (
    <section className="ks-hero ks-hero-ticker">
      <h1 className="ks-sr">{plainTitle}</h1>
      <div className="ks-wrap ks-ticker-top" data-h style={d(60)}>
        <span className="ks-eyebrow">{h.eyebrow}</span>
        <span className="ks-poster-meta">{h.caption ?? `${config.brand} — ${categoryTitle}`}</span>
      </div>
      <div className={`ks-ticker-band ${held ? 'is-held' : ''}`} aria-hidden="true" {...bind}>
        <div className="ks-ticker-line">
          <div className="ks-mtrack" style={{ '--ks-mdur': '38s' } as React.CSSProperties}>
            {Array.from({ length: reps }).flatMap((_, r) =>
              tokens.map((w, i) => (
                <React.Fragment key={`${r}-${i}`}>
                  <span className={`ks-ticker-word ${i % 2 === 1 ? 'is-em' : ''}`}>{w}</span>
                  <span className="ks-ticker-star">
                    <Sparkles strokeWidth={1.4} />
                  </span>
                </React.Fragment>
              ))
            )}
          </div>
        </div>
        <div className="ks-ticker-line">
          <div className="ks-mtrack is-rev" style={{ '--ks-mdur': '46s' } as React.CSSProperties}>
            {Array.from({ length: reps }).flatMap((_, r) =>
              tokens.map((w, i) => (
                <React.Fragment key={`${r}-${i}`}>
                  <span className={`ks-ticker-word is-out ${i % 2 === 1 ? 'is-em' : ''}`}>{w}</span>
                  <span className="ks-ticker-star">
                    <Sparkles strokeWidth={1.4} />
                  </span>
                </React.Fragment>
              ))
            )}
          </div>
        </div>
      </div>
      <div className="ks-wrap ks-ticker-stage">
        <div data-h style={d(200)}>
          <p className="ks-lead ks-hero-lead">{h.lead}</p>
          <div className="ks-hero-ctas">
            <CtaButtons ctas={h.ctas} onAnchor={onAnchor} />
          </div>
        </div>
        <div className="ks-img ks-zoom" data-h style={d(260)}>
          <img src={h.images[0]} alt={`${config.brand} — ${categoryTitle}`} />
        </div>
        <div className="ks-ticker-side" data-h style={d(340)}>
          <HeroStats stats={h.stats} delay={0} />
          <span className="ks-chip">{categoryTitle}</span>
        </div>
      </div>
    </section>
  );
};

/* ── 10 · IMMERSIVE ─────────────────────────────────────────── */
const ImmersiveHero: React.FC<HeroProps> = ({ config, categoryTitle, onAnchor }) => {
  const h = config.hero;
  return (
    <section className="ks-hero ks-hero-immersive">
      <div className="ks-immersive-bg" aria-hidden="true">
        <img src={h.images[0]} alt="" />
      </div>
      <div className="ks-immersive-shade" />
      <div className="ks-immersive-inner">
        <span className="ks-eyebrow" data-h style={d(80)}>
          {h.eyebrow}
        </span>
        <h1 className="ks-display ks-hero-title" data-h style={d(160)}>
          <TitleLines lines={h.title} />
        </h1>
        <p className="ks-lead ks-hero-lead" data-h style={d(280)}>
          {h.lead}
        </p>
        <div className="ks-hero-ctas" data-h style={d(360)}>
          <CtaButtons ctas={h.ctas} light onAnchor={onAnchor} />
        </div>
      </div>
      <div className="ks-immersive-bar">
        {h.stats && h.stats.length > 0 ? (
          <div className="ks-hero-stats" data-h style={d(440)}>
            {h.stats.slice(0, 3).map((s) => (
              <div key={s.l} className="ks-hstat">
                <b>{s.v}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        ) : (
          <span />
        )}
        <span className="ks-immersive-cap" data-h style={d(500)}>
          <Sparkles aria-hidden="true" />
          {h.caption ?? `${config.brand} · ${categoryTitle}`}
        </span>
      </div>
    </section>
  );
};

const HERO_MAP: Record<HeroConfig['kind'], React.FC<HeroProps>> = {
  split: SplitHero,
  slider: SliderHero,
  type: TypeHero,
  collage: CollageHero,
  frame: FrameHero,
  arch: ArchHero,
  duo: DuoHero,
  poster: PosterHero,
  ticker: TickerHero,
  immersive: ImmersiveHero,
};

export const Hero: React.FC<HeroProps> = (props) => {
  const Cmp = HERO_MAP[props.config.hero.kind] ?? SplitHero;
  return <Cmp {...props} />;
};
