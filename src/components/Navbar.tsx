import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { activeSection, sectionIds, type SectionId } from '../data/portfolioLogic';
import { articlePath, homePath, type Insight } from '../data/articles';
import { copy, profileData, type LocalProps } from '../data/profile';
import { ThemeToggle } from './ThemeToggle';

export function Navbar({ lang, article }: LocalProps & { article?: Insight }) {
  const t = copy[lang];
  const home = article ? homePath(lang) : '';
  const [menu, setMenu] = useState(false);
  const [hash, setHash] = useState('');
  const [active, setActive] = useState<SectionId>(article ? 'insights' : 'home');
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id));
    let frame = 0;
    function measure() {
      frame = 0;
      if (article) return;
      const offset = (header.current?.offsetHeight ?? 70) + 76;
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      setActive(
        activeSection(
          sections.map((el) => el?.getBoundingClientRect().top ?? Infinity),
          offset,
          atEnd,
        ),
      );
    }
    const update = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    function trackHash() {
      setHash(location.hash);
      setMenu(false);
      update();
    }
    const narrow = matchMedia('(max-width: 900px)');
    const resetMenu = () => setMenu(false);
    narrow.addEventListener('change', resetMenu);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', trackHash);
    trackHash();
    // The development shell mounts after the initial fragment lookup.
    const target = document.getElementById(location.hash.slice(1));
    if (target && scrollY === 0) target.scrollIntoView({ behavior: 'instant' });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', trackHash);
      narrow.removeEventListener('change', resetMenu);
    };
  }, [article]);

  useEffect(() => {
    if (!menu) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenu(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenu(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [menu]);

  const next = lang === 'en' ? 'am' : 'en';
  return (
    <header className="mast" ref={header}>
      <div className="wrap header-bar">
        <a
          className="monogram"
          href={home + '#home'}
          aria-label={profileData.name + ' · ' + t.home}
          aria-current={active === 'home' ? 'location' : undefined}
          onClick={() => setMenu(false)}
        >
          <svg aria-hidden="true" viewBox="0 0 70 54" width="63" height="49">
            <path
              fill="currentColor"
              d="M1 6h14l23 33V17l-5-8h-5V6h19v3h-4l9 14 9-14h-5V6h14v3h-4L54 28v17h6v3H38L12 13v32h6v3H1v-3h6V9H1zm41 17v22h4V29z"
            />
          </svg>
        </a>
        <button
          ref={toggle}
          type="button"
          className="mobile-menu icon-button"
          aria-label={menu ? t.close : t.menu}
          aria-expanded={menu}
          aria-controls="navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X size={23} /> : <Menu size={24} />}
        </button>
        <nav id="navigation" aria-label={t.nav} className={menu ? 'opened' : ''}>
          {sectionIds.map(
            (id) =>
              id !== 'home' &&
              id !== 'contact' && (
                <a
                  key={id}
                  href={home + '#' + id}
                  aria-current={active === id ? 'location' : undefined}
                  onClick={() => setMenu(false)}
                >
                  {t.sections[id]}
                </a>
              ),
          )}
        </nav>
        <div className="settings">
          <a
            className="language"
            lang={next}
            hrefLang={next}
            href={(article ? articlePath(article, next) : homePath(next)) + hash}
          >
            {next === 'am' ? 'አማርኛ' : 'English'}
          </a>
          <ThemeToggle lang={lang} />
          <a
            href={home + '#contact'}
            className="contact-link"
            aria-current={active === 'contact' ? 'location' : undefined}
            onClick={() => setMenu(false)}
          >
            {t.contact}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
