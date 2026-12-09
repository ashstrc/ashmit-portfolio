import fs from 'node:fs/promises';
import path from 'node:path';

import {labels,ranges,pageLabel,normalize,summarize} from '../shared/analytics.mjs';
export {pageLabel,normalize,summarize} from '../shared/analytics.mjs';

export async function openAnalytics(file){
  let state;
  try{state=normalize(JSON.parse(await fs.readFile(file,'utf8')))}catch(e){if(e.code!=='ENOENT')throw e;state={version:2,days:{}}}
  let queue=Promise.resolve();
  return {
    report:(range,now)=>summarize(state,range,now),
    record(label,now=new Date()){
      if(!labels.has(label))return Promise.reject(Error('Unknown page label'));
      const date=now.toISOString().slice(0,10);
      const job=queue.catch(()=>{}).then(async()=>{
        const previous=state.days[date]||{total:0,pages:{}};
        const next={version:2,days:{...state.days,[date]:{total:previous.total+1,pages:{...previous.pages,[label]:(previous.pages[label]||0)+1}}}};
        await fs.mkdir(path.dirname(file),{recursive:true});
        const tmp=file+'.tmp';
        try{await fs.writeFile(tmp,JSON.stringify(next),{mode:0o600});await fs.rename(tmp,file)}catch(e){await fs.unlink(tmp).catch(()=>{});throw e}
        state=next;
      });
      queue=job;return job;
    }
  };
}
async function readBody(req){
  const chunks=[];let size=0;let tooLarge=false;
  for await(const chunk of req){size+=chunk.length;if(size>1024){tooLarge=true;break}chunks.push(chunk)}
  if(tooLarge)throw Error('Payload too large');
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
export function analyticsHandler(store){
  let minute=0,attempts=0;
  return async(req,res,url)=>{
    if(url.pathname!=='/api/visits')return false;
    res.setHeader('Content-Type','application/json');
    res.setHeader('Cache-Control','no-store');
    const send=(status,data)=>{res.statusCode=status;res.end(JSON.stringify(data));return true};
    if(!store)return send(503,{error:'Analytics storage unavailable'});
    if(req.method==='GET'){
      const range=Number(url.searchParams.get('range')||30);
      if(!ranges.has(range))return send(400,{error:'Use range 7, 30 or 90'});
      return send(200,store.report(range));
    }
    if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return send(405,{error:'Method not allowed'})}
    if(req.headers['sec-fetch-site']==='cross-site'||!/^application\/json(?:;|$)/i.test(req.headers['content-type']||'')){req.resume();return send(400,{error:'Invalid tracking request'})}
    if(Number(req.headers['content-length']||0)>1024){req.resume();return send(413,{error:'Payload too large'})}
    const current=Math.floor(Date.now()/60000);if(current!==minute){minute=current;attempts=0}
    if(++attempts>240){req.resume();res.setHeader('Retry-After','60');return send(429,{error:'Tracking rate limited'})}
    let body;try{body=await readBody(req)}catch{return send(400,{error:'Invalid tracking payload'})}
    const label=pageLabel(body?.path);
    if(!label)return send(400,{error:'Unknown page'});
    try{await store.record(label);return send(200,{ok:true})}catch{return send(503,{error:'Analytics storage unavailable'})}
  };
}
