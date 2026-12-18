import { useImage } from './useImage';
import { useEffect, useRef, useState } from 'react';
import { Camera, Pause, Play } from 'lucide-react';
import { copy, profileData as me, type LocalProps } from '../data/profile';

function FieldPhoto({ lang }: LocalProps) {
  const t = copy[lang];
  const [film, setFilm] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const { missing, imageProps } = useImage();
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const player = video.current;
    if (!film || !player || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting) player.pause();
    });
    observer.observe(player);
    return () => observer.disconnect();
  }, [film]);
  function handlePlay() {
    if (!film) {
      setFilm(true);
      return;
    }
    if (playing) video.current?.pause();
    else video.current?.play().catch(() => setError(true));
  }
  return (
    <figure className="field">
      <div className="field-media">
        {film && !error ? (
          <video
            src={me.loop}
            ref={video}
            autoPlay
            loop
            playsInline
            muted
            poster={me.loopPoster}
            width="640"
            height="800"
            aria-label={t.film}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setError(true)}
          />
        ) : missing ? (
          <span className="fallback">{t.imageError}</span>
        ) : (
          <img
            loading="lazy"
            decoding="async"
            width="600"
            height="400"
            alt={t.eventAlt}
            src={me.eventImage}
            {...imageProps}
          />
        )}
      </div>
      <figcaption>
        {film && !error ? (
          <button
            type="button"
            onClick={() => {
              setFilm(false);
              setPlaying(false);
            }}
          >
            <Camera size={17} /> {t.showImage}
          </button>
        ) : (
          <span>{t.event}</span>
        )}
        {!error ? (
          <button type="button" className="inline-control" onClick={handlePlay}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
            {!film ? t.playLoop : playing ? t.pause : t.resume}
          </button>
        ) : (
          <a className="line-link" href={me.loop}>
            {t.download}
          </a>
        )}
      </figcaption>
    </figure>
  );
}

export function About({ lang }: LocalProps) {
  const t = copy[lang];
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="wrap page-section">
        <h2 className="section-heading" id="about-heading">
          {t.sections.about}
        </h2>
        <div className="story-grid">
          <div>
            <h3 id="journey">{t.about}</h3>
            <div className="prose">
              {t.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h4 id="experience">{t.study}</h4>
            <dl className="timeline">
              {(lang === 'en'
                ? [
                    ['YZlex', 'Founder & CEO · Product design and development'],
                    ['Wolaita Sodo University', 'LL.B. in progress · Fourth-year law student'],
                    ['FALAS Ethiopia', 'Campus ambassador · Student opportunities and outreach'],
                    ['Languages', 'Amharic and English'],
                  ]
                : [
                    ['YZlex', 'መሥራችና ዋና ሥራ አስፈጻሚ · የምርት ዲዛይንና ልማት'],
                    ['ወላይታ ሶዶ ዩኒቨርሲቲ', 'የአራተኛ ዓመት የሕግ ተማሪ (LL.B.)'],
                    ['FALAS Ethiopia', 'የካምፓስ አምባሳደር · የሙያ ዕድሎችን ለተማሪዎች ማስተዋወቅ'],
                    ['ቋንቋዎች', 'አማርኛና እንግሊዝኛ'],
                  ]
              ).map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <FieldPhoto lang={lang} />
            <div className="focus">
              <h4 id="current-focus">{t.focus}</h4>
              <p>{t.learning}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
