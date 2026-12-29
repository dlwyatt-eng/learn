import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { moduleLoader } from './helpers/load-rendered-module.mjs';

const root = path.resolve(import.meta.dirname, '..');
const publicPath = 'arcade/four-shores/index.html';
const href = `/learn/${publicPath}`;
const expectedHash = 'bfa0b2871e8486ea05829375945b1bd0d3bbba51250a2c75ec113b8427ca2539';
const source = readFileSync(path.join(root, 'public', publicPath));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const adapters = moduleLoader(root);
const Link = adapters('pages/next-link.tsx').default;
const selection = adapters('app/public-window-selection.mjs');

function render(route) {
  const load = moduleLoader(root, {
    'next/image': ({ priority, fill, unoptimized, ...props }) => React.createElement('img', props),
    'next/link': Link,
    './public-window-selection.mjs': { ...selection, vancouverDateKey: () => '2026-12-29' },
  });
  return renderToStaticMarkup(React.createElement(load('app/classroom-portal.tsx').default, { route }));
}

test('student and learning inquiry entries offer one optional game and retain existing doors', () => {
  for (const route of ['students', 'learning']) {
    const html = render(route);
    assert.equal(html.split(`href="${href}"`).length - 1, 1, route);
    assert.match(html, /Optional game: build, trade and share across four fictional shores/);
    assert.match(html, /Four rounds; no sign-in or upload/);
    assert.match(html, /These links are not new assignments/);
    assert.match(html, /href="https:\/\/dlwyatt-eng.github.io\/teacher-hub\/activities\/better-world-journey.html"/);
    assert.match(html, /subject=English\+Language\+Arts&amp;mode=student/);
    assert.match(html, /view=Math\+Thinking\+Routines&amp;mode=student/);
  }
  const student = render('students');
  for (const game of ['water-lab', 'stopping-bench']) assert.ok(student.includes(`/learn/arcade/${game}/index.html`));
});

test('release contains only the exact reviewed standalone student file', () => {
  assert.equal(source.length, 50249);
  assert.equal(sha(source), expectedHash);
  assert.deepEqual(readdirSync(path.join(root, 'public/arcade/four-shores')), ['index.html']);
  const html = source.toString('utf8');
  assert.doesNotMatch(html, /libfile_|file_000|Board.and.Teacher|teacher-notes|recovery\.zip/i);
  assert.doesNotMatch(html, /<(?:script|link|img|iframe|audio|video)[^>]+(?:src|href)\s*=\s*["'](?:https?:|\/\/)/i);
  assert.doesNotMatch(html, /\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB)\b/);
});

test('production path preserves exact game bytes and the built entry uses the deployment prefix', () => {
  const built = readFileSync(path.join(root, 'pages-dist', publicPath));
  assert.equal(sha(built), expectedHash);
  assert.deepEqual(built, source);
  const js = readdirSync(path.join(root, 'pages-dist/assets')).filter(name => name.endsWith('.js')).map(name => readFileSync(path.join(root, 'pages-dist/assets', name), 'utf8')).join('\n');
  assert.ok(js.includes(href));
  assert.ok(js.includes('Play Four Shores: A Shared Tomorrow'));
  assert.ok(!js.includes('/learn/learn/arcade/four-shores'));
});
