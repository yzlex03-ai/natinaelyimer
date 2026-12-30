import { ArrowUpRight } from 'lucide-react';
import { copy, languages, profileData } from '../data/profile';
import { Monogram } from './Monogram';
import { ThemeToggle } from './ThemeToggle';

/** One page for every unknown address, so it carries both languages. */
export function NotFound() {
  return (
    <div id="not-found">
      <header className="mast">
        <div className="wrap header-bar">
          <a className="monogram" href="/" aria-label={profileData.name + ' · ' + copy.en.home}>
            <Monogram />
          </a>
          <ThemeToggle lang="en" />
        </div>
      </header>
      <main className="wrap">
        <p className="missing-code" aria-hidden="true">
          404
        </p>
        <div className="missing-grid">
          {languages.map((lang) => {
            const t = copy[lang];
            const Heading = lang === 'en' ? 'h1' : 'h2';
            return (
              <div key={lang} lang={lang}>
                <Heading>{t.missing}</Heading>
                <p>{t.missingText}</p>
                <a className="action" href={lang === 'am' ? '/am/' : '/'}>
                  {t.missingHome}
                  <ArrowUpRight size={18} />
                </a>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
