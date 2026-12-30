import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from '../App';
import { NotFound } from '../components/NotFound';
import { languages, copy } from './profile';
import { verifiedInsights } from './experience';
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

test('not found page offers both languages without JavaScript', () => {
  const page = renderToString(createElement(NotFound));
  assert.equal(page.match(/<h1\b/g)?.length, 1);
  for (const lang of languages) {
    assert.ok(page.includes(copy[lang].missing));
    assert.ok(page.includes(copy[lang].missingText));
    assert.ok(page.includes('href="' + (lang === 'am' ? '/am/' : '/') + '"'));
  }
});
