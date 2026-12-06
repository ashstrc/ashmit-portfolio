import test from 'node:test';import assert from 'node:assert/strict';import {milestones,compareChanges} from './evolution-data.js';
test('milestones have unique ids, valid commit references and routes',()=>{assert.equal(new Set(milestones.map(m=>m.id)).size,milestones.length);for(const m of milestones){assert.match(m.ref,/^[a-f0-9]{40}$/);assert.ok(m.route.startsWith('/'));assert.ok(m.changes.length);}});
test('comparison separates shared and distinct highlights',()=>{assert.deepEqual(compareChanges({changes:['a','b']},{changes:['b','c']}),{shared:['b'],earlier:['a'],later:['c']});});
