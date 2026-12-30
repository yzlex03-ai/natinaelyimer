import { ArrowUpRight, Github, Plus } from 'lucide-react';
import { copy, type LocalProps } from '../data/profile';
import { company } from '../data/socialLinks';
import { gofa, yzlex } from '../data/projects';
import { Tour } from './Tour';

function Terraces() {
  return (
    <svg
      viewBox="0 0 390 190"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className="terraces"
    >
      <circle cx="263" cy="65" r="45" fill="currentColor" stroke="none" />
      {Array.from({ length: 26 }, (_, k) => (
        <path
          key={k}
          d={
            'M0 ' +
            (98 + k * 4) +
            ' Q67 ' +
            (-26 + k * 7) +
            ' 128 ' +
            (71 + k * 4) +
            ' T245 ' +
            (100 + k * 2.7) +
            ' Q303 ' +
            (61 + k * 4.9) +
            ' 390 ' +
            (113 + k * 2.4)
          }
        />
      ))}
    </svg>
  );
}
export function Projects({ lang }: LocalProps) {
  const t = copy[lang],
    project = yzlex[lang],
    guide = gofa[lang];
  return (
    <section id="projects" className="wrap page-section" aria-labelledby="projects-heading">
      <h2 className="section-heading" id="projects-heading">
        {t.selected}
      </h2>
      <article id="yzlex">
        <div className="project-grid">
          <div>
            <p className="eyebrow">{project.role}</p>
            <h3>
              <a href={yzlex.url[lang]}>
                {yzlex.name}
                <ArrowUpRight size={39} />
              </a>
            </h3>
          </div>
          <div className="project-body">
            <p>{project.text[0]}</p>
            <p>{project.text[1]}</p>
            <div className="jump-links">
              <a href={yzlex.url[lang]} className="line-link">
                {project.primary}
                <ArrowUpRight size={15} />
              </a>
              <a href={yzlex.library[lang]} className="line-link">
                {project.secondary}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
        <Tour lang={lang} />
        <details className="channels">
          <summary>
            <Plus size={17} aria-hidden="true" />
            {t.follow}
          </summary>
          <ul className="flex flex-wrap gap-x-5" aria-label={t.follow}>
            {company.map((s) => (
              <li key={s.name}>
                <a href={s.href} aria-label={'YZlex · ' + s.name}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </article>
      <article id="visitgofa">
        <div className="gofa">
          <Terraces />
          <div>
            <p className="eyebrow">{guide.role}</p>
            <h3>{gofa.name}</h3>
            {guide.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a href={gofa.url} className="line-link">
              <Github size={17} />
              {guide.action}
            </a>
          </div>
        </div>
        <div className="gofa-build">
          <figure>
            <img
              src={gofa.map[lang]}
              alt={guide.mapAlt}
              width={1300}
              height={732}
              loading="lazy"
            />
            <figcaption>{guide.caption}</figcaption>
          </figure>
          <div>
            <h4 className="eyebrow">{guide.featuresTitle}</h4>
            <dl>
              {guide.features.map(([name, detail]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </article>
    </section>
  );
}
