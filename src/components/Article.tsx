import { ArrowLeft, Linkedin } from 'lucide-react';
import { articleBody, homePath, type Insight } from '../data/articles';
import { copy, profileData, type LocalProps } from '../data/profile';

export function Article({ lang, post }: LocalProps & { post: Insight }) {
  const t = copy[lang];
  const body = articleBody(post, lang);
  if (!body) return null;
  return (
    <article className="wrap page-section article" aria-labelledby="article-heading">
      <a href={homePath(lang) + '#insights'} className="line-link">
        <ArrowLeft aria-hidden="true" size={16} />
        {t.writing}
      </a>
      <h1 id="article-heading">{post[lang].title}</h1>
      <p className="byline">{profileData.name}</p>
      {body.lang !== lang && <p className="article-note">{t.originalLanguage}</p>}
      <div className="article-text" lang={body.lang}>
        {body.paragraphs.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </div>
      <a href={post.url} className="line-link">
        <Linkedin aria-hidden="true" size={17} />
        {t.read}
      </a>
    </article>
  );
}
