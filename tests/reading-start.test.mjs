import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {moduleLoader} from './helpers/load-rendered-module.mjs';
const root=path.resolve(import.meta.dirname,'..');
const load=moduleLoader(root,{'next/link':moduleLoader(root)('pages/next-link.tsx').default});
test('existing homework entry links directly to an open canonical reading task',()=>{
 const html=renderToStaticMarkup(React.createElement(load('app/homework-page.tsx').default));
 assert.match(html,/href="#\/homework\?anchor=practice-reading"/);
 assert.match(html,/id="practice-reading" open=""/);
 const reading=html.split('id="practice-reading"')[1].split('id="practice-fractions"')[0];
 assert.ok(reading.indexOf('Read or listen to a short part')<reading.indexOf('See an example'));
 assert.ok(reading.indexOf('Point to one detail')<reading.indexOf('See an example'));
 assert.equal((html.match(/id="practice-reading"/g)||[]).length,1);
 assert.match(reading,/A spoken answer counts/);
});
