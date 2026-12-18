import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, RotateCcw } from 'lucide-react';
import type { LocalProps } from '../data/profile';
import { screens, screenFile, sourceUrl, advance } from '../data/tour';
import { Dialog } from './Dialog';

export function Tour({ lang }: LocalProps) {
  const [i, set] = useState(0),
    [zoom, setZoom] = useState(false);
  const am = lang === 'am',
    last = i === screens.length - 1,
    step = screens[i];
  const title = am ? 'የYZlex አጠቃቀም ማሳያ' : 'Interactive demo';
  const [heading, body] = step[lang];
  const previous = am ? 'ተመለስ' : 'Previous step',
    start = am ? 'እንደገና ጀምር' : 'Start over';
  const next = i === 0 ? (am ? 'ጀምር' : 'Start demo') : last ? start : am ? 'ቀጣይ' : 'Next step';
  const enlarge = am ? 'ምስሉን አጉላ' : 'Enlarge screenshot';
  const src = screenFile(i, lang);
  const markerAction = last ? (am ? 'ወደ እንግሊዝኛ ቀይር' : 'Switch to English') : heading;
  const open = () => set(last ? i - 1 : advance(i));
  function controls() {
    return (
      <div className="tour-controls">
        <button
          type="button"
          aria-label={previous}
          className="icon-button"
          onClick={() => set(Math.max(0, i - 1))}
          disabled={i === 0}
        >
          <ArrowLeft size={18} />
        </button>
        <button type="button" className="action" onClick={() => set(advance(i))}>
          {next}
          {last ? <RotateCcw size={17} /> : <ArrowRight size={18} />}
        </button>
      </div>
    );
  }
  return (
    <div
      id="demo"
      className="tour"
      role="region"
      aria-label={title}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          set((v) =>
            e.key === 'ArrowLeft' ? Math.max(0, v - 1) : Math.min(screens.length - 1, v + 1),
          );
        }
      }}
    >
      <div className="tour-copy">
        <span className="eyebrow">
          <span className="hairline" />
          {title}
        </span>
        <div className="progress-trail">
          {screens.map((s, k) => (
            <button
              type="button"
              key={s.file}
              aria-label={k + 1 + ' · ' + s[lang][0]}
              aria-current={k === i ? 'step' : undefined}
              onClick={() => set(k)}
            />
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className="tour-note">
          <span className="counter">
            0{i + 1} / 0{screens.length}
          </span>
          <h4>{heading}</h4>
          <p>{body}</p>
        </div>
        {controls()}
        <a className="source-link" target="_blank" rel="noreferrer" href={sourceUrl(i, lang)}>
          {i >= 3
            ? am
              ? 'አንቀጽ ፯ን በYZlex ያንብቡ'
              : 'Open Article 7 on YZlex'
            : am
              ? 'ገጹን በYZlex ይክፈቱ'
              : 'View this page on YZlex'}
          <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="monitor">
        <div className="window-bar">
          <div aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span>yzlex.com{step.path.startsWith('/library') ? '/library' : ''}</span>
          <button
            type="button"
            onClick={() => setZoom(true)}
            aria-label={enlarge}
            title={enlarge}
            aria-haspopup="dialog"
          >
            <Maximize2 size={16} />
          </button>
        </div>
        <div className="screen">
          <img
            key={src}
            src={src}
            alt={'YZlex · ' + heading}
            width={1348}
            height={926}
            loading="lazy"
          />
          <button
            type="button"
            title={markerAction}
            aria-label={markerAction}
            onClick={open}
            style={{ left: (i === 0 && am ? 37.5 : step.x) + '%', top: step.y + '%' }}
            className="hotspot"
          >
            <span />
          </button>
        </div>
      </div>
      {zoom && (
        <Dialog lang={lang} kind="zoom" dismiss={() => setZoom(false)}>
          <h3 id="viewer-title" aria-live="polite">
            {i + 1} / {screens.length} · {heading}
          </h3>
          <div key={src} className="pan">
            <img src={src} alt={heading} width={1348} height={926} />
          </div>
          {controls()}
        </Dialog>
      )}
    </div>
  );
}
