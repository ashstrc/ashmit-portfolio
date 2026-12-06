import test from 'node:test';
import assert from 'node:assert/strict';
import {domains,skills,evidence,relatedPairs,filterSkills,related} from './skill-data.js';
import {createGraph,tick,W,H} from './graph.js';
test('skill identifiers, domains and evidence references are valid',()=>{assert.equal(new Set(skills.map(s=>s.id)).size,skills.length);for(const s of skills){assert.ok(domains.some(d=>d.id===s.domain));for(const ref of s.refs)assert.ok(evidence[ref]);}for(const pair of relatedPairs)for(const id of pair)assert.ok(skills.some(s=>s.id===id));});
test('graph settles with finite bounded positions and preserves root',()=>{const g=createGraph(domains,skills,relatedPairs);for(let i=0;i<200;i++)tick(g);assert.equal(g.map.get('ak').x,W/2);assert.equal(g.map.get('ak').y,H/2);for(const n of g.nodes){assert.ok(Number.isFinite(n.x)&&Number.isFinite(n.y));assert.ok(n.x>=0&&n.x<=W&&n.y>=0&&n.y<=H);}});
test('dragged node stays fixed during integration',()=>{const g=createGraph(domains,skills,relatedPairs),n=g.map.get('python'),x=n.x,y=n.y;tick(g,'python');assert.equal(n.x,x);assert.equal(n.y,y);});
test('filter and related links',()=>{assert.ok(filterSkills('DocuMind').some(s=>s.id==='python'));assert.ok(filterSkills('','graphics').every(s=>s.domain==='graphics'));assert.ok(related('glsl').some(s=>s.id==='webgl'));});

test('retired project evidence is absent',()=>{assert.ok(!Object.hasOwn(evidence,'sos'));assert.ok(skills.every(s=>!s.refs.includes('sos')))});
