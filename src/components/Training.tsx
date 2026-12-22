import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, Maximize2 } from 'lucide-react';
import { copy, profileData as me, type LocalProps } from '../data/profile';
import { courses } from '../data/experience';
import { Dialog } from './Dialog';

function Certificate({
  lang,
  initial,
  dismiss,
}: LocalProps & { initial: number; dismiss: () => void }) {
  const t = copy[lang];
  const [index, setIndex] = useState(initial);
  const [missing, setMissing] = useState<string | null>(null);
  const course = courses[index];
  const step = (delta: number) => setIndex((i) => (i + delta + courses.length) % courses.length);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <Dialog lang={lang} dismiss={dismiss} kind="certificate">
      <div className="credential-caption" aria-live="polite" aria-atomic="true">
        <h3 id="viewer-title" lang="en">
          {course.title}
        </h3>
        <p>
          {course.issuer} · {course.detail[lang]}
        </p>
      </div>
      {missing === course.preview ? (
        <p className="image-error">{t.imageError}</p>
      ) : (
        <img
          key={course.preview}
          src={course.preview}
          width="1600"
          height="1200"
          alt={course.title + ' · ' + course.issuer}
          onError={() => setMissing(course.preview)}
        />
      )}
      <div className="pager">
        <a className="line-link" href={course.url ?? course.preview} target="_blank" rel="noreferrer">
          {course.url ? t.openCertificate : t.openExcerpt}
        </a>
        <button
          type="button"
          className="icon-button"
          aria-label={t.previous}
          onClick={() => step(-1)}
        >
          <ChevronLeft size={21} />
        </button>
        <span>
          {index + 1} / {courses.length}
        </span>
        <button type="button" className="icon-button" aria-label={t.next} onClick={() => step(1)}>
          <ChevronRight size={21} />
        </button>
      </div>
    </Dialog>
  );
}

function CourseInfo({ lang, course: c }: LocalProps & {
  course: { issuer: string; title: string; date: string };
}) {
  return (
    <>
      <span className="issuer">{c.issuer}</span>
      <span lang="en" className="course-name">
        {c.title}
      </span>
      <time dateTime={c.date}>
        {new Intl.DateTimeFormat(lang === 'am' ? 'am-ET-u-ca-gregory' : 'en-GB', {
          month: 'short',
          year: 'numeric',
          timeZone: 'UTC',
        }).format(new Date(c.date))}
      </time>
    </>
  );
}

export function Training({ lang }: LocalProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const t = copy[lang];
  if (!courses.length) return null;
  return (
    <div id="expertise" className="training">
      <div className="training-title">
        <h3>{t.training}</h3>
        <a className="line-link" href={me.training} hrefLang="en" target="_blank" rel="noreferrer">
          <FileText size={17} aria-hidden="true" />
          {t.trainingSheet} <small>PDF · EN</small>
        </a>
      </div>
      <ul>
        {courses.map((c, i) => (
          <li key={c.preview}>
            <a
              href={c.url ?? c.preview}
              className="course"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                setSelected(i);
              }}
              aria-haspopup="dialog"
            >
              <CourseInfo lang={lang} course={c} />
              <span className="sr-only">{t.viewCourse}</span>
              <Maximize2 size={17} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      {selected !== null && courses[selected] && (
        <Certificate lang={lang} initial={selected} dismiss={() => setSelected(null)} />
      )}
    </div>
  );
}
