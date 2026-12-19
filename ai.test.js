import test from 'node:test'; import assert from 'node:assert/strict'; import {chooseDirection} from './ai.js'; import {validateEvent} from './tiktok-bridge.js';
test('AI chooses a safe direction toward apple',()=>{const d=chooseDirection({snake:[{x:2,y:2},{x:1,y:2}],apple:{x:5,y:2},obstacles:[],cols:8,rows:8,previousDirection:null});assert.equal(d.name,'right')});
test('AI avoids blocked cell',()=>{const d=chooseDirection({snake:[{x:2,y:2},{x:1,y:2}],apple:{x:5,y:2},obstacles:[{x:3,y:2}],cols:8,rows:8,previousDirection:null});assert.notEqual(d.name,'right')});
test('duplicate event is rejected',()=>{const id=`test-${Date.now()}`;assert.ok(validateEvent({type:'like',id}));assert.equal(validateEvent({type:'like',id}),null)});
test('invalid event is rejected',()=>assert.equal(validateEvent({type:'unknown',id:String(Date.now())}),null));
