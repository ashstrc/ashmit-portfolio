import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {handle,SITE,DAILY_LIMIT} from './index.mjs';
import {analyticsEndpoint} from '../src/analytics-config.js';

const now=new Date('2026-12-09T12:00:00Z');
const dbFixture=()=>{
 const db=new DatabaseSync(':memory:');
 db.exec(readFileSync(new URL('./migrations/0001_daily_views.sql',import.meta.url),'utf8'));
 const env={DB:{prepare(sql){const statement=db.prepare(sql);const wrap=(args=[])=>({bind(...params){return wrap(params)},async run(){return {meta:{changes:Number(statement.run(...args).changes)}}},async all(){return {results:statement.all(...args)}}});return wrap()},async batch(statements){return Promise.all(statements.map(s=>s.all()))}}};
 return {db,env};
};
const request=(method='GET',body,origin=SITE,query='')=>new Request('https://analytics.example.workers.dev/api/visits'+query,{method,headers:{Origin:origin,...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})});
test('hosted endpoint accepts only an explicit HTTPS worker origin',()=>{
 assert.equal(analyticsEndpoint(false,'https://x.y.workers.dev'),'/api/visits');
 assert.equal(analyticsEndpoint(true,''),null);
 assert.equal(analyticsEndpoint(true,'https://midnight-aurora-analytics.ashstrc.workers.dev'),'https://midnight-aurora-analytics.ashstrc.workers.dev/api/visits');
 for(const bad of ['http://x.y.workers.dev','https://x.y.workers.dev.evil.test','https://x.y.workers.dev/a','https://user@x.y.workers.dev'])assert.equal(analyticsEndpoint(true,bad),null);
});
test('empty, current, previous and all-time counts use real SQL aggregation',async()=>{
 const {db,env}=dbFixture();try{
  let report=await (await handle(request('GET',undefined,SITE,'?range=7'),env,now)).json();assert.equal(report.total,0);assert.equal(report.days.length,7);
  db.prepare('INSERT INTO daily_views VALUES (?,?,?)').run('2026-11-01','Home',4);
  db.prepare('INSERT INTO daily_views VALUES (?,?,?)').run('2026-12-01','Home',3);
  for(const path of ['/','/projects/traceforce/','/projects/traceforce'])assert.equal((await handle(request('POST',{path}),env,now)).status,200);
  report=await (await handle(request('GET',undefined,SITE,'?range=7'),env,now)).json();
  assert.equal(report.total,3);assert.equal(report.previousTotal,3);assert.equal(report.allTime,10);assert.equal(report.attributed,3);assert.deepEqual(report.pages,[{page:'TraceForce',count:2},{page:'Home',count:1}]);
 }finally{db.close()}
});
test('origin, preflight, paths, payload and range are validated',async()=>{
 const {db,env}=dbFixture();try{
  assert.equal((await handle(request('POST',{path:'/'},'https://evil.example'),env,now)).status,403);
  const preflight=await handle(new Request('https://analytics.example.workers.dev/api/visits',{method:'OPTIONS',headers:{Origin:SITE,'Access-Control-Request-Method':'POST'}}),env,now);assert.equal(preflight.status,204);assert.equal(preflight.headers.get('Access-Control-Allow-Origin'),SITE);
  for(const body of [{path:'/contact?email=secret'},{path:'/sanctuary'},{path:'/projects/unknown'},{path:'/',extra:'secret'},{path:'x'.repeat(1100)}])assert.equal((await handle(request('POST',body),env,now)).status,400);
  assert.equal((await handle(request('GET',undefined,SITE,'?range=8'),env,now)).status,400);
  assert.equal((await handle(request('PUT'),env,now)).status,405);
  assert.equal((await handle(request(),{},now)).status,503);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM daily_views').get().n,0);
 }finally{db.close()}
});
test('daily cap is global across pages and next UTC day starts a new count',async()=>{
 const {db,env}=dbFixture();try{
  db.prepare('INSERT INTO daily_views VALUES (?,?,?)').run('2026-12-09','Home',DAILY_LIMIT-1);
  assert.equal((await handle(request('POST',{path:'/projects'}),env,now)).status,200);
  assert.equal((await handle(request('POST',{path:'/resume'}),env,now)).status,429);
  assert.equal(db.prepare('SELECT SUM(count) AS n FROM daily_views').get().n,DAILY_LIMIT);
  assert.equal((await handle(request('POST',{path:'/resume'}),env,new Date('2026-12-10T00:00:00Z'))).status,200);
 }finally{db.close()}
});
