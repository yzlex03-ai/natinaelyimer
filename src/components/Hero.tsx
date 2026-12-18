import { Engraving } from './Engraving';
import { personal } from '../data/socialLinks';
import { useImage } from './useImage';
import { useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  Download,
  Play,
  Pause,
  MapPin,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { copy, profileData as me, type LocalProps } from '../data/profile';
import { yzlex } from '../data/projects';
import { Dialog } from './Dialog';

function IntroFilm({ lang, dismiss }: LocalProps & { dismiss: () => void }) {
  const t = copy[lang];
  const [error, setError] = useState(false);
  return (
    <Dialog lang={lang} kind="clip" dismiss={dismiss}>
      <video
        src={me.clip}
        poster={me.cover}
        autoPlay
        playsInline
        controls
        aria-label={t.clipTitle}
        width="720"
        height="1280"
        onError={() => setError(true)}
      >
        <track
          kind="captions"
          label="አማርኛ"
          src="/media/film/invitation.am.vtt"
          srcLang="am"
          default={lang === 'am'}
        />
        <track kind="captions" label="English" src="/media/film/invitation.en.vtt" srcLang="en" />
      </video>
      <div className="film-text">
        <h2 id="viewer-title">{t.clipTitle}</h2>
        <p>{t.clipInfo}</p>
        {error && (
          <p role="alert">
            {t.videoError}{' '}
            <a className="line-link" href={me.clip}>
              {t.download}
            </a>
          </p>
        )}
        <details>
          <summary>{t.transcript}</summary>
          <p>{t.streetNoise}</p>
          <p>
            <b>{t.firstLanguage}</b>
            <br />
            {t.firstLine}
          </p>
          <p>
            <b>{t.secondLanguage}</b>
            <br />
            {t.secondLine}
          </p>
          <p>
            <b>{t.ending}</b>
            <br />
            {t.endCard}
          </p>
        </details>
        <a className="line-link" href={yzlex.url[lang]}>
          {yzlex[lang].primary}
        </a>
      </div>
    </Dialog>
  );
}

export function Hero({ lang }: LocalProps) {
  const t = copy[lang],
    [first, last] = me.name.split(' ');
  const [show, setShow] = useState(false),
    [paused, setPaused] = useState(false);
  const { missing, imageProps } = useImage();
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="wrap stage">
        <div className="hero-copy">
          <p className="eyebrow identity">
            <span className="hairline" />
            {t.role}
          </p>
          <h1 id="hero-title" lang="en">
            <span>{first}</span> <em>{last}</em>
          </h1>
          <p className="intro">
            {t.introBefore}
            <a href="#yzlex">{yzlex.name}</a>
            {t.introAfter}
          </p>
          <div className="hero-links">
            <a className="action" href="#projects">
              {t.work}
              <ArrowDownRight size={19} />
            </a>
            <a className="cv" href={me.cv} hrefLang="en" download>
              {t.cv}
              <Download size={17} />
            </a>
          </div>
        </div>
        <div className="portrait">
          <Engraving paused={paused || show} />
          <div className="subject">
            {missing ? (
              <span className="fallback">NY</span>
            ) : (
              <picture>
                <source media="(max-width: 600px)" srcSet={me.portraitSmall} />
                <img
                  width="576"
                  height="720"
                  src={me.portrait}
                  alt={t.portraitAlt}
                  fetchPriority="high"
                  {...imageProps}
                />
              </picture>
            )}
          </div>
          <svg aria-hidden="true" className="sparkle" viewBox="0 0 40 40">
            <path
              d="M20 0C21 16 24 19 40 20C24 21 21 24 20 40C19 24 16 21 0 20C16 19 19 16 20 0Z"
              fill="currentColor"
            />
          </svg>
          <button
            type="button"
            className="play-intro"
            aria-label={t.play + ' · 0:10'}
            aria-haspopup="dialog"
            onClick={() => setShow(true)}
          >
            <span className="disc">
              <Play size={16} fill="currentColor" />
            </span>
            <span>{t.play}</span>
            <span className="duration">0:10</span>
          </button>
        </div>
        <div className="hero-meta">
          <div className="socials">
            {personal.map((s, i) => (
              <a key={s.name} href={s.href} aria-label={s.name}>
                {i === 0 ? <Linkedin size={18} /> : <Github size={19} />}
              </a>
            ))}
            <a href={'mailto:' + me.email} aria-label={me.email}>
              <Mail size={19} />
            </a>
          </div>
          <a href="#projects" className="scroll-link">
            <ArrowDown size={16} />
            {t.scroll}
          </a>
          <div className="location">
            <MapPin size={15} />
            {t.location}
            <button
              type="button"
              className="motion-toggle"
              aria-label={paused ? t.resumeArt : t.pauseArt}
              title={paused ? t.resumeArt : t.pauseArt}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          </div>
        </div>
      </div>
      {show && <IntroFilm lang={lang} dismiss={() => setShow(false)} />}
    </section>
  );
}
