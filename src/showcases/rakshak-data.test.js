import test from 'node:test';import assert from 'node:assert/strict';
import {modules,selectModule,evidence} from './rakshak-data.js';
import {catalogue} from '../project-catalogue.js';
import {getPage} from '../seo-data.js';
import {pageLabel} from '../../server/analytics.mjs';
test('module explorer has unique identifiers, evidence and limits',()=>{assert.equal(modules.length,4);assert.equal(new Set(modules.map(m=>m.id)).size,4);for(const m of modules){assert.equal(selectModule(m.id),m);assert.ok(m.evidence);assert.ok(m.limit)}assert.equal(selectModule('unknown'),modules[0])});
test('evidence distinguishes source inspection from simulated and unverified results',()=>{assert.ok(evidence.some(x=>x[0]==='Physiological readings'&&x[1]==='Simulated'));assert.ok(evidence.some(x=>x[0]==='Hardware build'&&x[1]==='Unverified'))});
test('existing research route retained without source publication or flagship promotion',()=>{const p=catalogue.find(x=>x.id==='06');assert.equal(p.path,'/projects/rakshak-iff');assert.equal(p.status,'research');assert.ok(p.showcase);assert.equal(p.link,null);assert.ok(!p.featured);assert.ok(!getPage(p.path).missing);assert.equal(pageLabel(p.path),'Rakshak');assert.equal(catalogue.filter(x=>x.showcase).length,7)});
