import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from '../src/App';
import {
  articleBody,
  articlePath,
  homePath,
  verifiedInsights,
  type Insight,
} from '../src/data/articles';
import { languages, copy, profileData as me, type Language } from '../src/data/profile';
import { personal, company } from '../src/data/socialLinks';
import { yzlex } from '../src/data/projects';

const shell = readFileSync('dist/index.html', 'utf8');
const absolute = (path: string) => new URL(path, me.canonicalUrl).href;
const url = (lang: Language, article?: Insight) =>
  absolute(article ? articlePath(article, lang) : homePath(lang));
/** Languages an article was written in. Other editions point search engines to the original. */
const written = (article: Insight) =>
  languages.filter((lang) => articleBody(article, lang)?.lang === lang);

function Head({ lang, article }: { lang: Language; article?: Insight }) {
  const t = copy[lang];
  const title = article ? article[lang].title + ' | ' + me.name : t.title;
  const description = article ? article[lang].summary : t.description;
  const editions = article ? written(article) : languages;
  const original = editions.includes(lang) ? lang : editions[0];
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: me.name,
    url: me.canonicalUrl,
    email: 'mailto:' + me.email,
    image: absolute(me.squareImage),
    jobTitle: 'Founder & CEO of YZlex',
    description: t.description,
    knowsLanguage: ['am', 'en'],
    knowsAbout: [
      'Ethiopian legal research',
      'Legal technology',
      'TypeScript',
      'Next.js',
      'PostgreSQL',
      'Video editing',
    ],
    affiliation: [
      { '@type': 'CollegeOrUniversity', name: 'Wolaita Sodo University' },
      { '@type': 'Organization', name: 'FALAS Ethiopia' },
    ],
    worksFor: {
      '@type': 'Organization',
      name: yzlex.name,
      url: yzlex.url.en,
      sameAs: company.map((i) => i.href),
    },
    sameAs: personal.map((i) => i.href),
  };
  const data = article
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article[lang].title,
        description,
        inLanguage: original,
        url: url(original, article),
        image: absolute(me.shareImage),
        author: { '@type': 'Person', name: me.name, url: me.canonicalUrl },
        sameAs: article.url,
      }
    : person;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={me.name} />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href={url(original, article)} />
      {editions.map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={url(code, article)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={url(editions[0], article)} />
      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta property="og:site_name" content={me.name} />
      <meta property="og:url" content={url(lang, article)} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content={lang === 'am' ? 'am_ET' : 'en_US'} />
      <meta property="og:image" content={absolute(me.shareImage)} />
      <meta property="og:image:alt" content={t.shareAlt} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absolute(me.shareImage)} />
      <meta name="twitter:image:alt" content={t.shareAlt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }}
      />
    </>
  );
}

const articles = verifiedInsights.filter((post) => articleBody(post, 'en'));
for (const lang of languages) {
  for (const article of [undefined, ...articles]) {
    const folder = 'dist' + (article ? articlePath(article, lang) : homePath(lang));
    const html = renderToString(<App lang={lang} article={article} />);
    if (!shell.includes('<div id="root"></div>') || !html.includes('<h1'))
      throw Error('Missing render target');
    mkdirSync(folder, { recursive: true });
    const page = shell
      .replace('lang="en"', 'lang="' + lang + '"')
      .replace(/<title>.*?<\/title>/, () =>
        renderToStaticMarkup(<Head lang={lang} article={article} />),
      )
      .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>');
    writeFileSync(folder + 'index.html', page);
    console.log('Rendered ' + url(lang, article));
  }
}

const entries = articles.flatMap((article) =>
  written(article).map((lang) => '  <url><loc>' + url(lang, article) + '</loc></url>\n'),
);
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
writeFileSync('dist/sitemap.xml', sitemap.replace('</urlset>', entries.join('') + '</urlset>'));
