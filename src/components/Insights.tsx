import { Linkedin } from 'lucide-react';
import { verifiedInsights } from '../data/experience';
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
            <a href={post.url} className="line-link" aria-label={t.read + ' · ' + post[lang].title}>
              <Linkedin aria-hidden="true" size={17} />
              {t.read}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
