import {pageLabel,normalize,summarize,ranges} from '../shared/analytics.mjs';
import {getPage} from '../src/seo-data.js';

export const SITE='https://ashstrc.github.io';
export const DAILY_LIMIT=5000;
const MAX_BODY=1024;
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':SITE,'Vary':'Origin','X-Content-Type-Options':'nosniff'};
const reply=(status,data,extra={})=>new Response(JSON.stringify(data),{status,headers:{...headers,...extra}});
async function readBody(request){
 const reader=request.body?.getReader();
 if(!reader)throw Error('Missing body');
 const chunks=[];let bytes=0;
 try{
  for(;;){
   const {done,value}=await reader.read();if(done)break;
   bytes+=value.byteLength;
   if(bytes>MAX_BODY){await reader.cancel();throw Error('Body too large')}
   chunks.push(value);
  }
 }finally{reader.releaseLock()}
 const content=new Uint8Array(bytes);let offset=0;
 for(const chunk of chunks){content.set(chunk,offset);offset+=chunk.byteLength}
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(content));
}
export async function handle(request,env,now=new Date()){
 const url=new URL(request.url);
 if(url.pathname!=='/api/visits')return reply(404,{error:'Not found'});
 if(request.headers.get('Origin')!==SITE)return reply(403,{error:'Origin not allowed'});
 if(request.method==='OPTIONS'){
  if(!['GET','POST'].includes(request.headers.get('Access-Control-Request-Method')))return reply(400,{error:'Invalid preflight'});
  return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'}});
 }
 if(!env.DB)return reply(503,{error:'Analytics storage unavailable'});
 if(request.method==='GET'){
  const range=Number(url.searchParams.get('range')||30);
  if(!ranges.has(range))return reply(400,{error:'Use range 7, 30 or 90'});
  const end=new Date(now);end.setUTCHours(0,0,0,0);
  const since=new Date(+end-(range*2-1)*86400000).toISOString().slice(0,10);
  const today=end.toISOString().slice(0,10);
  try{
   const [recent,total]=await env.DB.batch([
    env.DB.prepare('SELECT day,page,count FROM daily_views WHERE day >= ? AND day <= ?').bind(since,today),
    env.DB.prepare('SELECT COALESCE(SUM(count),0) AS total FROM daily_views WHERE day <= ?').bind(today)
   ]);
   const days={};
   for(const {day,page,count} of recent.results){
    const row=days[day]??={total:0,pages:{}};
    row.pages[page]=count;row.total+=count;
   }
   const report=summarize(normalize({version:2,days}),range,now);
   report.allTime=total.results[0].total;
   return reply(200,report);
  }catch{return reply(503,{error:'Analytics storage unavailable'})}
 }
 if(request.method!=='POST')return reply(405,{error:'Method not allowed'},{Allow:'GET, POST, OPTIONS'});
 if(!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type')||''))return reply(415,{error:'JSON required'});
 if(Number(request.headers.get('Content-Length')||0)>MAX_BODY)return reply(413,{error:'Payload too large'});
 let body;try{body=await readBody(request)}catch{return reply(400,{error:'Invalid tracking payload'})}
 if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).length!==1||typeof body.path!=='string'||body.path.length>160)return reply(400,{error:'Invalid tracking payload'});
 const route=body.path.replace(/\/+$/,'')||'/';
 const label=getPage(route).missing?null:pageLabel(route);
 if(!label)return reply(400,{error:'Unknown page'});
 const day=now.toISOString().slice(0,10);
 try{
  // One atomic SQLite statement prevents concurrent requests exceeding the daily ceiling.
  const result=await env.DB.prepare('INSERT INTO daily_views(day,page,count) SELECT ?,?,1 WHERE (SELECT COALESCE(SUM(count),0) FROM daily_views WHERE day=?) < ? ON CONFLICT(day,page) DO UPDATE SET count=count+1').bind(day,label,day,DAILY_LIMIT).run();
  return result.meta.changes===1?reply(200,{ok:true}):reply(429,{error:'Daily tracking limit reached'});
 }catch{return reply(503,{error:'Analytics storage unavailable'})}
}
export default {fetch(request,env){return handle(request,env)}};
