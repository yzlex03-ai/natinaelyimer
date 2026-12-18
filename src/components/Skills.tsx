import { Code2, Database, Scale, Clapperboard, Users, Download } from 'lucide-react';
import { skills } from '../data/skills';
import { copy, type LocalProps, profileData } from '../data/profile';
import { Training } from './Training';

const symbols = [Code2, Database, Scale, Clapperboard, Users];
export function Skills({ lang }: LocalProps) {
  const t = copy[lang];
  return (
    <section id="skills" className="wrap page-section" aria-labelledby="skills-heading">
      <div className="skills-title">
        <h2 className="section-heading" id="skills-heading">
          {lang === 'en' ? 'Skills & training' : 'ክህሎቶችና ሥልጠና'}
        </h2>
        <a className="cv" href={profileData.cv} hrefLang="en" download>
          {t.cv} <small>PDF · EN</small>
          <Download size={16} />
        </a>
      </div>
      <div className="skills-list">
        {skills.map((s, i) => {
          const Icon = symbols[i];
          return (
            <article key={s.en[0]}>
              <div>
                <Icon size={25} strokeWidth={1.45} />
                <h3>{s[lang][0]}</h3>
              </div>
              <div>
                <p>{s[lang][1]}</p>
                <ul>
                  {(lang === 'am' && s.local ? s.local : s.tools).map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      <Training lang={lang} />
    </section>
  );
}
