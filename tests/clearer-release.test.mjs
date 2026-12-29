import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync,readdirSync } from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import React from 'react';import{renderToStaticMarkup}from'react-dom/server';
import{moduleLoader}from'./helpers/load-rendered-module.mjs';
const root=path.resolve(import.meta.dirname,'..'),href='/learn/arcade/clearer-than-when/index.html';
const expected='3560ffdc1306b4c7dd94492096254ada5f74ededb7f392596752f09f6ff5db58';
const bytes=readFileSync(path.join(root,'public/arcade/clearer-than-when/index.html'));
const sha=b=>createHash('sha256').update(b).digest('hex');
const adapters=moduleLoader(root),Link=adapters('pages/next-link.tsx').default,selection=adapters('app/public-window-selection.mjs');
function render(route){const load=moduleLoader(root,{'next/image':({priority,fill,unoptimized,...props})=>React.createElement('img',props),'next/link':Link,'./public-window-selection.mjs':{...selection,vancouverDateKey:()=> '2026-12-29'}});return renderToStaticMarkup(React.createElement(load('app/classroom-portal.tsx').default,{route}));}
test('Students and Learning offer one optional Graph Story link and keep existing trails',()=>{for(const route of ['students','learning']){const h=render(route);assert.equal(h.split(`href="${href}"`).length-1,1);assert.match(h,/Optional investigation: compare two graphs/);assert.match(h,/These links are not new assignments/);for(const kept of['/learn/arcade/four-shores/index.html','view=Math+Thinking+Routines&amp;mode=student','subject=English+Language+Arts&amp;mode=student','teacher-hub/activities/better-world-journey.html'])assert.ok(h.includes(kept),kept)}});
test('only reviewed student bytes enter the public folder, without private teacher/source payload',()=>{assert.equal(sha(bytes),expected);assert.deepEqual(readdirSync(path.join(root,'public/arcade/clearer-than-when')),['index.html']);const h=bytes.toString();assert.doesNotMatch(h,/libfile_|file_000|Teacher source and scope note|Teacher sequence and review notes|separate private companion|teacher board file|private review|honolulu\.gov|georgehbalazs|hawaii\.edu/);assert.doesNotMatch(h,/<(?:script|link|img|iframe|audio|video)[^>]+(?:src|href)\s*=\s*["'](?:https?:|\/\/)/i);assert.doesNotMatch(h,/\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB)\b/);assert.match(h,/href="\/learn\/#\/students"/);assert.match(h,/href="\/learn\/#\/learning"/)});
test('production output preserves exact standalone bytes and deployment-prefixed optional doors',()=>{assert.deepEqual(readFileSync(path.join(root,'pages-dist/arcade/clearer-than-when/index.html')),bytes);const js=readdirSync(path.join(root,'pages-dist/assets')).filter(n=>n.endsWith('.js')).map(n=>readFileSync(path.join(root,'pages-dist/assets',n),'utf8')).join('\n');assert.ok(js.includes(href));assert.ok(js.includes('Try Graph Story: Clearer than when?'));assert.ok(!js.includes('/learn/learn/arcade/clearer-than-when'));assert.equal(sha(readFileSync(path.join(root,'public/arcade/four-shores/index.html'))),'bfa0b2871e8486ea05829375945b1bd0d3bbba51250a2c75ec113b8427ca2539')});
