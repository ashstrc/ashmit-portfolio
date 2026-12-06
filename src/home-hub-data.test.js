import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeActivity,recentActivity,building,professional,spaces} from './home-hub-data.js';
const item=(sha,date,message)=>({sha,commit:{committer:{date},message},html_url:'https://untrusted.invalid'});
test('repository activity validates entries and constructs trusted URLs',()=>{const id='a'.repeat(40);const [event]=normalizeActivity('DocuMind-AI',[item(id,'2026-12-06T01:00:00Z','First line\nBody'),item('bad','2026-12-06','invalid')]);assert.equal(event.title,'First line');assert.equal(event.url,'https://github.com/ashstrc/DocuMind-AI/commit/'+id);assert.throws(()=>normalizeActivity('private-repo',[]));});
test('recent activity sorts, deduplicates and limits the sample',()=>{const a=normalizeActivity('DocuMind-AI',[item('a'.repeat(40),'2026-12-05','older')]);const b=normalizeActivity('ashmit-portfolio',[item('b'.repeat(40),'2026-12-06','newer')]);assert.deepEqual(recentActivity([a,b,a],1),b);assert.equal(recentActivity([a,b,a]).length,2);});
test('professional and exploration links are distinct and internal',()=>{const all=[...professional,...spaces];assert.equal(new Set(all.map(p=>p.route)).size,all.length);assert.ok([...building,...all].every(p=>p.route.startsWith('/')&&!p.route.startsWith('//')));});
