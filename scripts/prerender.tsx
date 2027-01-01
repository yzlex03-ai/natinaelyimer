import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from '../src/App';
import { NotFound } from '../src/components/NotFound';
import { languages, copy, profileData as me, type Language } from '../src/data/profile';
import { personal, company } from '../src/data/socialLinks';
import { yzlex } from '../src/data/projects';

const shell = readFileSync('dist/index.html', 'utf8');
const url = (lang: Language) => me.canonicalUrl + (lang === 'am' ? 'am/' : '');
const absolute = (path: string) => new URL(path, me.canonicalUrl).href;
function Head({ lang }: { lang: Language }) {
  const t = copy[lang];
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
  return (
    <>
      <title>{t.title}</title>
      <meta name="description" content={t.description} />
      <meta name="author" content={me.name} />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href={url(lang)} />
      {languages.map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={url(code)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={url('en')} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={me.name} />
      <meta property="og:url" content={url(lang)} />
      <meta property="og:title" content={t.title} />
      <meta property="og:description" content={t.description} />
      <meta property="og:locale" content={lang === 'am' ? 'am_ET' : 'en_US'} />
      <meta property="og:image" content={absolute(me.shareImage)} />
      <meta property="og:image:alt" content={t.shareAlt} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t.title} />
      <meta name="twitter:description" content={t.description} />
      <meta name="twitter:image" content={absolute(me.shareImage)} />
      <meta name="twitter:image:alt" content={t.shareAlt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replaceAll('<', '\\u003c') }}
      />
    </>
  );
}

for (const lang of languages) {
  const folder = lang === 'en' ? 'dist' : 'dist/am';
  const html = renderToString(<App lang={lang} />);
  if (!shell.includes('<div id="root"></div>') || !html.includes('<h1'))
    throw Error('Missing render target');
  mkdirSync(folder, { recursive: true });
  const page = shell
    .replace('lang="en"', 'lang="' + lang + '"')
    .replace(/<title>.*?<\/title>/, () => renderToStaticMarkup(<Head lang={lang} />))
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>');
  writeFileSync(folder + '/index.html', page);
  console.log('Rendered ' + url(lang));
}

// Static hosts return this file, with a 404 status, for any address that has no page.
const missing = shell
  .replace(/<title>.*?<\/title>/, () =>
    renderToStaticMarkup(
      <>
        <title>{copy.en.missing + ' · ' + copy.am.missing + ' | ' + me.name}</title>
        <meta name="robots" content="noindex" />
      </>,
    ),
  )
  .replace(
    '<div id="root"></div>',
    () => '<div id="root">' + renderToString(<NotFound />) + '</div>',
  );
writeFileSync('dist/404.html', missing);
console.log('Rendered 404.html');
