import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { activeSection, copyAddress, resolveInitialTheme, getNextTheme } from './portfolioLogic';
import { courses, verifiedInsights } from './experience';
import { copy, languages, profileData } from './profile';
import { personal, company } from './socialLinks';
import { yzlex, gofa } from './projects';

test('theme preference is stable and defaults to dark', () => {
  for (const value of [undefined, null, 'wrong', 'dark'])
    assert.equal(resolveInitialTheme(value), 'dark');
  assert.equal(resolveInitialTheme('light'), 'light');
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});

test('active section follows a sticky header, including a short final section', () => {
  const offsets = [-380, -20, 240, 880, 1240, 1630];
  assert.equal(activeSection(offsets, 120, false), 'projects');
  assert.equal(activeSection(offsets, 270, false), 'about');
  assert.equal(activeSection(offsets, 270, true), 'contact');
  assert.equal(activeSection([], 0, false), 'home');
});

test('clipboard only signals success for a completed write', async () => {
  let actual = '';
  const address = profileData.email;
  assert.equal(
    await copyAddress(address, {
      writeText: async (v) => {
        actual = v;
      },
    }),
    'copied',
  );
  assert.equal(actual, address);
  assert.equal(
    await copyAddress(address, {
      writeText: async () => {
        throw Error('denied');
      },
    }),
    'fallback',
  );
  assert.equal(await copyAddress(address), 'fallback');
});

test('profile and company destinations stay separate', () => {
  assert.deepEqual(
    personal.map((p) => p.name),
    ['LinkedIn', 'GitHub'],
  );
  const urls = [...personal, ...company].map((d) => d.href);
  assert.equal(new Set(urls).size, 9);
  assert.equal(verifiedInsights.length, 2);
  assert.ok(
    verifiedInsights.every((p) =>
      p.url.startsWith('https://www.linkedin.com/posts/natinael-yimer-'),
    ),
  );
  assert.ok(urls.every((u) => new URL(u).protocol === 'https:'));
});

test('published assets resolve, course previews are excerpts, no project requires tabs', () => {
  assert.ok(gofa.url.endsWith('/visitgofa'));
  assert.ok(!('previewTabs' in gofa));
  assert.ok(yzlex.url.en.startsWith('https://yzlex.com'));
  for (const asset of Object.values(profileData).filter((v) => v.startsWith('/media/')))
    assert.ok(existsSync('public' + asset), asset);
  assert.equal(courses.length, 6);
  for (const course of courses) {
    assert.match(course.preview, /^\/media\/training\/[a-z0-9-]+\.webp$/);
    assert.ok(existsSync('public' + course.preview));
    assert.ok(course.detail.am && course.detail.en);
  }
});

test('English and Amharic editions contain all navigation, posts and case study content', () => {
  assert.deepEqual(Object.keys(copy.am).sort(), Object.keys(copy.en).sort());
  assert.equal(gofa.am.text.length, gofa.en.text.length);
  assert.equal(gofa.am.features.length, gofa.en.features.length);
  for (const lang of languages) {
    assert.equal(Object.keys(copy[lang].sections).length, 5);
    assert.ok(verifiedInsights.every((p) => p[lang].title && p[lang].summary));
    assert.ok(yzlex[lang].text.length && gofa[lang].text.length);
    assert.ok(existsSync('public' + gofa.map[lang]));
  }
});

import { screens, screenFile, advance, sourceUrl } from './tour';
test('the guided tour reaches both reading languages then resets', () => {
  for (const lang of languages) {
    const files = new Set<string>();
    let i = 0;
    for (const step of screens) {
      const file = screenFile(i, lang);
      files.add(file);
      assert.ok(existsSync('public' + file));
      assert.ok(step[lang].every(Boolean));
      assert.equal(new URL(sourceUrl(i, lang)).origin, 'https://yzlex.com');
      assert.ok([step.x, step.y].every((v) => v > 0 && v < 100));
      i = advance(i);
    }
    assert.equal(i, 0);
    assert.equal(files.size, 5);
    assert.ok(sourceUrl(4, lang).endsWith('/7'));
  }
});
