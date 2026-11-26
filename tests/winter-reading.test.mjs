import assert from 'node:assert/strict';
import test from 'node:test';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {moduleLoader} from './helpers/load-rendered-module.mjs';
const root=path.resolve(import.meta.dirname,'..');
test('actual family entry contains optional bingo; student entry does not',()=>{
 const load=moduleLoader(root,{'next/image':({priority,fill,unoptimized,...p})=>React.createElement('img',p),'next/link':({children,...p})=>React.createElement('a',p,children)});
 const Portal=load('app/classroom-portal.tsx').default;
 const family=renderToStaticMarkup(React.createElement(Portal,{route:'families'}));
 assert.match(family,/Winter Reading Bingo/);assert.match(family,/No homework, no deadline, no submission and no grade/);
 assert.match(family,/read together or listen—in any language/);
 assert.match(family,/id="family-reminders-title"/);
 assert.doesNotMatch(renderToStaticMarkup(React.createElement(Portal,{route:'students'})),/Winter Reading Bingo/);
});
test('nine independent choices toggle, undo and clear without storing data',()=>{
 let state=[[], ''],cursor=0;
 const load=moduleLoader(root,{'react':{...React,useState:initial=>{const i=cursor++;return [state[i],v=>{state[i]=typeof v==='function'?v(state[i]):v}];}}});
 const Component=load('app/winter-reading.tsx').default;
 function buttons(){cursor=0;const found=[];function walk(x){if(!x)return;if(Array.isArray(x))return x.forEach(walk);if(typeof x!=='object')return;if(x.type==='button')found.push(x);walk(x.props?.children);}walk(Component());return found;}
 let b=buttons();assert.equal(b.length,10);assert.equal(b.filter(x=>x.props['aria-pressed']===false).length,9);
 b[0].props.onClick();b=buttons();assert.equal(b[0].props['aria-pressed'],true);assert.equal(b[1].props['aria-pressed'],false);
 b[0].props.onClick();assert.equal(buttons()[0].props['aria-pressed'],false);
 buttons()[8].props.onClick();buttons()[9].props.onClick();assert.deepEqual(state[0],[]);assert.match(state[1],/All marks cleared/);
});
