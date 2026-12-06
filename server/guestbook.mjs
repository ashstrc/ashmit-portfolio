import fs from 'node:fs/promises';
import path from 'node:path';
import {randomUUID,timingSafeEqual} from 'node:crypto';
const directory=path.resolve(process.env.GUESTBOOK_DATA_DIR||'server/data');
const file=path.join(directory,'guestbook.json');
let queue=Promise.resolve();
const limits=new Map();
const adminLimits=new Map();
const moods=new Set(['thunder','water','neutral']);
async function read(){try{const data=JSON.parse(await fs.readFile(file,'utf8'));if(!Array.isArray(data))throw Error('Invalid guestbook');return data;}catch(e){if(e.code==='ENOENT')return [];throw e;}}
async function mutate(fn){const task=queue.catch(()=>{}).then(async()=>{const entries=await read();const result=fn(entries);await fs.mkdir(directory,{recursive:true,mode:0o700});const tmp=file+'.tmp';await fs.writeFile(tmp,JSON.stringify(entries),{mode:0o600});await fs.rename(tmp,file);return result;});queue=task;return task;}
function reply(res,status,data){res.statusCode=status;res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.end(JSON.stringify(data));}
async function body(req){if(!String(req.headers['content-type']).startsWith('application/json'))throw Object.assign(Error('JSON required'),{status:415});let bytes=0,parts=[];for await(const chunk of req){bytes+=chunk.length;if(bytes>4096)throw Object.assign(Error('Message too large'),{status:413});parts.push(chunk);}try{return JSON.parse(Buffer.concat(parts).toString('utf8'));}catch{throw Object.assign(Error('Invalid JSON'),{status:400});}}
function admin(req){const token=process.env.GUESTBOOK_ADMIN_TOKEN;if(!token||token.length<24)return false;const actual=Buffer.from(req.headers.authorization||'');const expected=Buffer.from('Bearer '+token);return actual.length===expected.length&&timingSafeEqual(actual,expected);}
function rate(req,bucket=limits,max=4){const now=Date.now();for(const [k,v] of bucket)if(now-v.since>600000)bucket.delete(k);const key=req.socket.remoteAddress||'unknown';const entry=bucket.get(key)||{since:now,count:0};if(entry.count>=max)return false;entry.count++;bucket.set(key,entry);return true;}
export async function guestbook(req,res,url){
if(!['/api/guestbook','/api/guestbook/admin'].includes(url.pathname))return false;
try{
if(url.pathname.endsWith('/admin')){
if(!admin(req)){if(!rate(req,adminLimits,15)){reply(res,429,{error:'Too many authentication attempts.'});return true;}reply(res,401,{error:'Administrator authentication required.'});return true;}
if(req.method==='GET'){reply(res,200,{entries:await read()});return true;}
if(req.method==='POST'){const b=await body(req);if(!b||!['approve','reject','delete'].includes(b.action)||typeof b.id!=='string'){reply(res,400,{error:'Invalid moderation action.'});return true;}const found=await mutate(entries=>{const i=entries.findIndex(e=>e.id===b.id);if(i<0)return false;if(b.action==='delete')entries.splice(i,1);else entries[i].status=b.action==='approve'?'approved':'rejected';return true;});reply(res,found?200:404,{ok:found});return true;}
}else{
if(req.method==='GET'){const entries=(await read()).filter(e=>e.status==='approved').reverse().slice(0,100).map(({id,name,message,mood,date})=>({id,name,message,mood,date}));reply(res,200,{entries});return true;}
if(req.method==='POST'){
if(req.headers.origin){let origin;try{origin=new URL(req.headers.origin);}catch{reply(res,403,{error:'Origin not allowed.'});return true;}if(!['http:','https:'].includes(origin.protocol)){reply(res,403,{error:'Origin not allowed.'});return true;}if(origin.host!==req.headers.host&&origin.host!==process.env.GUESTBOOK_PUBLIC_HOST&&origin.host!==process.env.GUESTBOOK_DEV_HOST){reply(res,403,{error:'Origin not allowed.'});return true;}}
if(!rate(req)){reply(res,429,{error:'Too many messages. Try again in ten minutes.'});return true;}
const b=await body(req);const name=typeof b?.name==='string'?b.name.trim():'',message=typeof b?.message==='string'?b.message.trim():'';
if(name.length<1||name.length>40||message.length<3||message.length>400||!moods.has(b?.mood)||b?.website){reply(res,400,{error:'Enter a name (1–40 characters), message (3–400 characters) and a valid mood.'});return true;}
await mutate(entries=>{if(entries.length>=2000)throw Object.assign(Error('Guestbook is temporarily full.'),{status:503});entries.push({id:randomUUID(),name,message,mood:b.mood,date:new Date().toISOString(),status:'pending'});});reply(res,201,{ok:true,status:'pending'});return true;
}}
reply(res,405,{error:'Method not allowed.'});
}catch(e){reply(res,e.status||500,{error:e.status?e.message:'Guestbook storage is unavailable.'});}
return true;
}
