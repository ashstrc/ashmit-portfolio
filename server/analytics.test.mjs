import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {normalize,summarize,pageLabel,openAnalytics} from './analytics.mjs';
const now=new Date('2026-12-07T12:00:00Z');
test('legacy counts are retained without inventing page attribution',()=>{
  const report=summarize(normalize({'2026-12-06':5,'2026-11-30':2}),7,now);
  assert.equal(report.total,5);assert.equal(report.previousTotal,2);assert.equal(report.allTime,7);assert.equal(report.unattributed,5);assert.deepEqual(report.pages,[]);
});
test('only bounded route labels are collected, without queries or hidden paths',()=>{
  assert.equal(pageLabel('/'),'Home');assert.equal(pageLabel('/projects/documind-ai'),'DocuMind-AI');assert.equal(pageLabel('/projects/traceforce'),'TraceForce');assert.equal(pageLabel('/journal/custom-slug'),'Journal entry');assert.equal(pageLabel('/sanctuary'),null);assert.equal(pageLabel('/contact?email=secret'),null);assert.equal(pageLabel('/arbitrary-personal-data'),null);
});
test('concurrent writes persist totals and attribution across restart',async()=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'aurora-analytics-'));const file=path.join(dir,'visits.json');
  try{await fs.writeFile(file,JSON.stringify({'2026-12-07':2}));const store=await openAnalytics(file);await Promise.all([store.record('Home',now),store.record('Home',now),store.record('Resume',now)]);const reloaded=await openAnalytics(file);const r=reloaded.report(7,now);assert.equal(r.total,5);assert.equal(r.attributed,3);assert.equal(r.unattributed,2);assert.deepEqual(r.pages,[{page:'Home',count:2},{page:'Resume',count:1}]);}finally{await fs.rm(dir,{recursive:true,force:true})}
});
test('malformed storage and invalid ranges fail instead of resetting history',()=>{assert.throws(()=>normalize({'bad':5}));assert.throws(()=>normalize({version:2,days:{'2026-12-07':{total:1,pages:{Home:2}}}}));assert.throws(()=>summarize(normalize({}),8,now));});

test('retired project routes are not collected but historical counts remain readable',()=>{assert.equal(pageLabel('/projects/silentsos-aegis'),null);assert.equal(pageLabel('/projects/aegis'),null);assert.equal(summarize(normalize({version:2,days:{'2026-12-07':{total:1,pages:{Aegis:1}}}}),7,now).total,1)});
