import { ArrowRight, Linkedin } from 'lucide-react';
import { articleBody, articlePath, verifiedInsights } from '../data/articles';
import { copy, type LocalProps } from '../data/profile';

export function Insights({ lang }: LocalProps) {
  const t = copy[lang];
  return (
    <section id="insights" className="wrap page-section" aria-labelledby="insights-heading">
      <h2 className="section-heading" id="insights-heading">
        {t.writing}
      </h2>
      <div className="essays">
        {verifiedInsights.map((post) => (
          <article key={post.url}>
            <h3>{post[lang].title}</h3>
            <p>{post[lang].summary}</p>
            <div className="essay-links">
              {articleBody(post, lang) && (
                <a
                  href={articlePath(post, lang)}
                  className="line-link"
                  aria-label={t.readHere + ' · ' + post[lang].title}
                >
                  {t.readHere}
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
              )}
              <a
                href={post.url}
                className="line-link"
                aria-label={t.read + ' · ' + post[lang].title}
              >
                <Linkedin aria-hidden="true" size={17} />
                {t.read}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
