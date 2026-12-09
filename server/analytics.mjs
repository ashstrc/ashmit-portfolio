import fs from 'node:fs/promises';
import path from 'node:path';

const fixedPages=new Map([['/','Home'],['/about','About'],['/projects','Projects'],['/skills','Skills'],['/experience','Experience'],['/contact','Contact'],['/resume','Resume'],['/certifications','Certifications'],['/analytics','Analytics'],['/lab','Engineering laboratory'],['/journal','Developer journal'],['/evolution','Portfolio evolution'],['/guestbook','Guestbook'],['/discoveries','Discoveries']]);
const projectPages=new Map([['traceforce','TraceForce'],['applied-ai-collection','Applied AI Collection'],['dukaanos','DukaanOS'],['amrutam','Amrutam'],['midnight-aurora','Midnight Aurora'],['documind-ai','DocuMind-AI'],['kardo','KarDO'],['poxy','POXY'],['medical-qa-chatbot','Medical QA chatbot'],['aegis','Aegis'],['rakshak','Rakshak'],['rakshak-iff','Rakshak']]);
const labels=new Set([...fixedPages.values(),...projectPages.values(),'Project detail','Lab experiment','Journal entry']);
const ranges=new Set([7,30,90]);
const validDay=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const validCount=n=>Number.isSafeInteger(n)&&n>=0;
export function pageLabel(route){
  if(typeof route!=='string'||route.length>160||route.includes('?')||route.includes('#'))return null;
  if(['/projects/silentsos-aegis','/projects/aegis'].includes(route))return null;
  if(fixedPages.has(route))return fixedPages.get(route);
  if(/^\/projects\/[a-z0-9-]+$/.test(route))return projectPages.get(route.split('/')[2])||'Project detail';
  if(/^\/lab\/[a-z0-9-]+$/.test(route))return 'Lab experiment';
  if(/^\/journal\/[a-z0-9-]+$/.test(route))return 'Journal entry';
  return null;
}
export function normalize(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid analytics file');
  const days={};
  if(raw.version===2){
    if(!raw.days||typeof raw.days!=='object'||Array.isArray(raw.days))throw Error('Invalid analytics days');
    for(const [date,row] of Object.entries(raw.days)){
      if(!validDay(date)||!row||!validCount(row.total)||!row.pages||typeof row.pages!=='object'||Array.isArray(row.pages))throw Error('Invalid analytics row');
      const pages={};let sum=0;
      for(const [label,count] of Object.entries(row.pages)){if(!labels.has(label)||!validCount(count))throw Error('Invalid analytics page');pages[label]=count;sum+=count}
      if(sum>row.total)throw Error('Page counts exceed total');
      days[date]={total:row.total,pages};
    }
  }else{
    for(const [date,total] of Object.entries(raw)){if(!validDay(date)||!validCount(total))throw Error('Invalid legacy analytics file');days[date]={total,pages:{}}}
  }
  return {version:2,days};
}
export function summarize(state,range=30,now=new Date()){
  if(!ranges.has(range))throw Error('Unsupported analytics range');
  const end=new Date(now);end.setUTCHours(0,0,0,0);
  const dates=Array.from({length:range*2},(_,i)=>new Date(+end-(range*2-1-i)*86400000).toISOString().slice(0,10));
  const previousTotal=dates.slice(0,range).reduce((sum,date)=>sum+(state.days[date]?.total||0),0);
  const pages={};let attributed=0;
  const days=dates.slice(range).map(date=>{
    const row=state.days[date];if(row)for(const [label,count] of Object.entries(row.pages)){pages[label]=(pages[label]||0)+count;attributed+=count}
    return {date,count:row?.total||0};
  });
  const total=days.reduce((sum,d)=>sum+d.count,0);
  return {range,days,total,previousTotal,attributed,unattributed:total-attributed,activeDays:days.filter(d=>d.count>0).length,allTime:Object.values(state.days).reduce((sum,row)=>sum+row.total,0),pages:Object.entries(pages).map(([page,count])=>({page,count})).filter(x=>x.count>0).sort((a,b)=>b.count-a.count||a.page.localeCompare(b.page))};
}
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
