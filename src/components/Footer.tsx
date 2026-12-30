import type { Insight } from '../data/articles';
import { copy, profileData, type LocalProps } from '../data/profile';

export function Footer({ lang, article }: LocalProps & { article?: Insight }) {
  return (
    <footer>
      <div className="wrap flex flex-wrap gap-x-5 items-center justify-between">
        <span>© {profileData.name}</span>
        <a className="line-link" href={article ? '#main-content' : '#home'}>
          {copy[lang].back}
        </a>
      </div>
    </footer>
  );
}
