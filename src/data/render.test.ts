import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from '../App';
import { languages, copy } from './profile';
import { articleBody, articleFromPath, verifiedInsights, type Insight } from './articles';
import { company, personal } from './socialLinks';

for (const lang of languages) {
  test('static ' + lang + ' page works before hydration and defers video', () => {
    const page = renderToString(createElement(App, { lang }));
    assert.equal(page.match(/<h1\b/g)?.length, 1);
    assert.equal(page.match(/<section\b/g)?.length, 6);
    assert.ok(page.includes(copy[lang].about));
    assert.ok(page.includes(copy[lang].introBefore));
    assert.doesNotMatch(page, /<video\b|<iframe\b|\.mp4/);
    for (const { href } of [...company, ...personal]) assert.ok(page.includes(href));
    for (const { url } of verifiedInsights) assert.ok(page.includes(url));
    assert.equal(page.match(/class="course"/g)?.length, 6);
    assert.ok(page.includes('href="https://www.udacity.com/certificate/lp/5a172a42-3939-4532-8562-746530c96eef"'));
    assert.ok(page.includes('href="https://www.udacity.com/certificate/e/3c3ee3f1-f255-4cc2-9dd1-653f8bf9f756"'));
    assert.ok(page.indexOf('id="projects"') < page.indexOf('id="about"'));
    assert.equal(page.match(/<img\b/g)?.length, 3);
    assert.equal(page.match(/loading="lazy"/g)?.length, 2);
    assert.ok(page.includes('href="https://www.udacity.com/certificate/lp/5a172a42-3939-4532-8562-746530c96eef"'));
    assert.ok(page.includes('href="#main-content"'));
    for (const key of [
      'Natinael-Yimer-CV.pdf',
      'id="demo"',
      'id="skills"',
      'TypeScript',
      'PostgreSQL',
      'Premiere Pro',
      'FALAS Ethiopia',
    ])
      assert.ok(page.includes(key), key);
  });
}

const sample: Insight = {
  ...verifiedInsights[0],
  body: { en: 'First line\nsecond line\n\nAnother paragraph' },
};
for (const lang of languages) {
  test('article page renders in ' + lang + ' with working navigation', () => {
    const page = renderToString(createElement(App, { lang, article: sample }));
    const home = lang === 'am' ? '/am/' : '/';
    const other = lang === 'am' ? '/' : '/am/';
    assert.equal(page.match(/<h1\b/g)?.length, 1);
    assert.ok(page.includes(sample[lang].title));
    assert.ok(page.includes('<p>First line\nsecond line</p><p>Another paragraph</p>'));
    assert.ok(page.includes('href="' + home + '#insights"'));
    assert.ok(page.includes('href="' + other + 'writing/' + sample.slug + '/"'));
    assert.ok(page.includes('class="article-text" lang="en"'));
    assert.equal(page.includes(copy[lang].originalLanguage), lang === 'am');
  });
}
test('articles resolve only when their text exists', () => {
  const path = '/writing/' + sample.slug;
  assert.equal(articleFromPath(path, [sample]), sample);
  assert.equal(articleFromPath('/am' + path + '/', [sample]), sample);
  assert.equal(articleFromPath('/', [sample]), undefined);
  assert.equal(articleFromPath(path, [{ ...sample, body: {} }]), undefined);
  assert.equal(articleBody({ ...sample, body: { en: ' ' } }, 'am'), null);
});
