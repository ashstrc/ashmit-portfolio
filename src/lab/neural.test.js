import test from 'node:test';import assert from 'node:assert/strict';import {Network,dataset} from './neural.js';
test('seeded samples and weights are reproducible',()=>{assert.deepEqual(dataset('xor',100,.1,7),dataset('xor',100,.1,7));assert.equal(new Network().predict(.3,.5),new Network().predict(.3,.5));});
test('linear training reduces loss and generalizes',()=>{const n=new Network(),train=dataset('linear',160,.1,3),val=dataset('linear',80,.1,8),before=n.evaluate(train).loss;for(let i=0;i<50;i++)n.train(train,.04);assert.ok(n.evaluate(train).loss<before);assert.ok(n.evaluate(val).accuracy>.85);});
test('XOR learns a nonlinear boundary',()=>{const n=new Network({width:8,depth:2}),train=dataset('xor',240,.12,42);for(let i=0;i<100;i++)n.train(train,.04);assert.ok(n.evaluate(dataset('xor',120,.12,43)).accuracy>.9);});
test('parameter count and finite prediction',()=>{const n=new Network({width:4,depth:1});assert.equal(n.parameters,17);assert.ok(Number.isFinite(n.predict(.1,.2)));});
