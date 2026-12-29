import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {moduleLoader} from './helpers/load-rendered-module.mjs';

const root=path.resolve(import.meta.dirname,'..');
const asset='arcade/tiny-theatre-dispatch/index.html';
const href=`/learn/${asset}`;
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const expected='c943e9c89f7b46724975df036134c51ad5d2a81cc9cc3cf62b1f5e3ba2b007df';
const bytes=readFileSync(path.join(root,'public',asset));
const adapters=moduleLoader(root);
const Link=adapters('pages/next-link.tsx').default;
const selection=adapters('app/public-window-selection.mjs');
function render(route){
 const load=moduleLoader(root,{'next/image':({priority,fill,unoptimized,...props})=>React.createElement('img',props),'next/link':Link,'./public-window-selection.mjs':{...selection,vancouverDateKey:()=> '2026-12-29'}});
 return renderToStaticMarkup(React.createElement(load('app/classroom-portal.tsx').default,{route}));
}
test('one optional launch in the existing shared learning trails preserves other destinations',()=>{
 for(const route of ['students','learning']){
  const html=render(route);
  assert.equal(html.split(`href="${href}"`).length-1,1,route);
  assert.match(html,/id="tiny-theatre-launch"/);
  assert.match(html,/Optional · Decimal arithmetic/);
  assert.match(html,/C\$18\.55 budget and test six mixes/);
  assert.match(html,/These links are not new assignments/);
  for(const link of ['/learn/arcade/clearer-than-when/index.html','/learn/arcade/four-shores/index.html','view=Math+Thinking+Routines&amp;mode=student','subject=English+Language+Arts&amp;mode=student','activities/better-world-journey.html'])assert.ok(html.includes(link),link);
 }
 for(const route of ['home','families','homework','portfolio'])assert.ok(!render(route).includes(href),route);
});
test('only learner-facing standalone bytes are exported with a stable return and quiet alternative',()=>{
 assert.equal(sha(bytes),expected);
 assert.deepEqual(readdirSync(path.join(root,'public/arcade/tiny-theatre-dispatch')),['index.html']);
 const html=bytes.toString();
 assert.match(html,/Canadian dollars \(C\$\)/);
 assert.match(html,/href="\.\.\/\.\.\/#\/students\?anchor=tiny-theatre-launch"/);
 const back=new URL('../../#/students?anchor=tiny-theatre-launch',`https://example.invalid/learn/${asset}`);
 assert.equal(back.pathname,'/learn/');assert.equal(back.hash,'#/students?anchor=tiny-theatre-launch');
 assert.match(html,/<noscript><section class="tiny-noscript">/);
 assert.match(html,/Explain, point, sketch or pass/);
 assert.doesNotMatch(html,/libfile_|file_000|teacher board route|Teacher-Board|answer.key|recovery\.zip|private review/i);
 assert.doesNotMatch(html,/<(?:script|link|img|iframe|audio|video)[^>]+(?:src|href)\s*=\s*["'](?:https?:|\/\/)/i);
 assert.doesNotMatch(html,/\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB)\b/);
});
test('Pages build keeps the canonical activity bytes and correct base prefix',()=>{
 assert.deepEqual(readFileSync(path.join(root,'pages-dist',asset)),bytes);
 const js=readdirSync(path.join(root,'pages-dist/assets')).filter(n=>n.endsWith('.js')).map(n=>readFileSync(path.join(root,'pages-dist/assets',n),'utf8')).join('\n');
 assert.ok(js.includes(href));assert.ok(js.includes('tiny-theatre-launch'));assert.ok(!js.includes('/learn/learn/arcade/tiny-theatre-dispatch'));
});
