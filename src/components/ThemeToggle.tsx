import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  getNextTheme,
  resolveInitialTheme,
  themeKey,
  type PortfolioTheme,
} from '../data/portfolioLogic';
import { copy, type LocalProps } from '../data/profile';

export function ThemeToggle({ lang }: LocalProps) {
  const [theme, setTheme] = useState<PortfolioTheme>('dark');
  useEffect(() => {
    setTheme(resolveInitialTheme(document.documentElement.dataset.theme));
  }, []);
  function toggle() {
    const next = getNextTheme(theme);
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#090909' : '#ffffff');
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      /* Storage can be disabled. */
    }
    setTheme(next);
  }
  const title = copy[lang][getNextTheme(theme)];
  const Symbol = theme === 'dark' ? Sun : Moon;
  return (
    <button
      type="button"
      className="icon-button theme-button"
      onClick={toggle}
      aria-label={title}
      title={title}
    >
      <Symbol aria-hidden="true" size={21} strokeWidth={1.65} />
    </button>
  );
}
