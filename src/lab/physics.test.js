import test from 'node:test';import assert from 'node:assert/strict';import {World,defaults,WIDTH,MAX_PARTICLES} from './physics.js';
const ideal={...defaults,gravity:0,drag:0,restitution:1};
test('gravity updates velocity',()=>{const w=new World();w.add(100,100);w.step(.1,{...ideal,gravity:100});assert.equal(w.particles[0].vy,10);});
test('elastic collision conserves momentum and energy',()=>{const w=new World();w.add(100,100,10,0);w.add(114,100,-10,0);const before=w.metrics();w.step(.01,ideal);assert.ok(w.particles[0].vx<0);assert.ok(Math.abs(w.metrics().energy-before.energy)<1e-8);assert.ok(Math.abs(w.metrics().momentumX-before.momentumX)<1e-8);});
test('wall rebound stays inside',()=>{const w=new World();w.add(WIDTH-8,100,100,0);w.step(.1,ideal);assert.equal(w.particles[0].vx,-100);assert.equal(w.particles[0].x,WIDTH-7);});
test('drag reduces kinetic energy',()=>{const w=new World();w.add(100,100,100,0);const e=w.metrics().energy;w.step(.1,{...ideal,drag:1});assert.ok(w.metrics().energy<e);});
test('particle cap',()=>{const w=new World();for(let i=0;i<300;i++)w.add(100,100);assert.equal(w.particles.length,MAX_PARTICLES);});
