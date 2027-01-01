// Reproducible checks for the static build, including metadata and private asset boundaries.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
for (const file of ['index.html', 'am/index.html']) {
  const page = readFileSync(join(root, file), 'utf8');
  const ids = Array.from(page.matchAll(/\bid="([^"]+)"/g), (m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, 'Duplicate id');
  assert.equal((page.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((page.match(/class="course"/g) ?? []).length, 6);
  assert.doesNotMatch(
    page,
    /<video\b|<script[^>]*src="http/i,
    'No automatic video downloads or remote scripts',
  );
  assert.ok(
    page.includes(
      'rel="canonical" href="https://natinaelyimer.com/' +
        (file.startsWith('am/') ? 'am/' : '') +
        '"',
    ),
  );
  assert.ok(
    page.includes(
      'property="og:image" content="https://natinaelyimer.com/media/photo/natinael-yimer-share.jpg"',
    ),
  );
  const meta = JSON.parse(
    page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1] ?? '{}',
  );
  assert.equal(meta.sameAs.length, 2);
  assert.equal(meta.worksFor.name, 'YZlex');
  assert.equal(meta.alumniOf, undefined);
  for (const id of [
    'experience',
    'current-focus',
    'journey',
    'expertise',
    'projects',
    'insights',
    'contact',
    'main-content',
    'home',
    'about',
  ]) {
    assert.ok(ids.includes(id), 'Missing link destination ' + id);
  }
  for (const [, href] of page.matchAll(/\b(?:href|src|srcSet)="([^"]+)"/gi)) {
    if (href.startsWith('#')) assert.ok(ids.includes(href.slice(1)), href);
    else if (href.startsWith('/')) assert.ok(existsSync(join(root, href)), href);
    else assert.match(href, /^(https:\/\/|mailto:)/);
  }
  console.log('Verified ' + file + ' with ' + ids.length + ' unique IDs');
}
const missing = readFileSync(join(root, '404.html'), 'utf8');
assert.equal((missing.match(/<h1\b/g) ?? []).length, 1);
assert.match(missing, /name="robots" content="noindex"/);
assert.doesNotMatch(missing, /rel="canonical"/);
assert.ok(missing.includes('href="/"') && missing.includes('href="/am/"'));
for (const [, href] of missing.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
  if (href.startsWith('#')) assert.ok(missing.includes('id="' + href.slice(1) + '"'), href);
  // Relative paths would break on nested unknown addresses.
  else assert.ok(href.startsWith('/') && existsSync(join(root, href)), href);
}
console.log('Verified 404.html');
for (const file of readdirSync(root, { recursive: true })) {
  const path = file.replaceAll('\\', '/');
  assert.doesNotMatch(
    path,
    /private-certificates|(^|\/)\.env|\.map$|qa-|\.aistudio|\.zip$|\.docx$|originals/i,
  );
  if (path.endsWith('.pdf'))
    assert.ok(
      ['media/training/natinael-yimer-training.pdf', 'media/Natinael-Yimer-CV.pdf'].includes(path),
    );
  if (/\.(?:html|txt|js|css|json|svg|xml|vtt)$/.test(path)) {
    const source = readFileSync(join(root, path), 'utf8');
    assert.doesNotMatch(
      source,
      /drive\.google\.com|docs\.google\.com|libfile_|\/workspace\/|THM-[a-z\d]{6,}|CC-[a-f\d]{8}-|UC-[a-f\d]{8}-|GEMINI_API_KEY|\.tempmediaStorage/i,
    );
  }
}
console.log('Checked media paths and public file boundaries');
