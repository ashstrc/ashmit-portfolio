import {getPage,normalizeRoute} from '../src/seo-data.js';
import {openAnalytics,analyticsHandler} from './analytics.mjs';
import {guestbook} from './guestbook.mjs';
import http from 'node:http';import {createReadStream} from 'node:fs';import {pipeline} from 'node:stream/promises';import {cachePolicy,fileTag,matchesTag} from './static-assets.mjs';import fs from 'node:fs/promises';import path from 'node:path';
const root=path.resolve('dist');
const analytics=analyticsHandler(await openAnalytics(path.resolve(process.env.ANALYTICS_FILE||'visits.json')).catch(error=>{console.error('Analytics disabled:',error.message);return null}));
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.pdf':'application/pdf','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.ico':'image/x-icon','.jpg':'image/jpeg','.jpeg':'image/jpeg'};http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost');if(await guestbook(req,res,url))return;if(await analytics(req,res,url))return;let target=path.resolve(root,'.'+decodeURIComponent(url.pathname));if(target!==root&&!target.startsWith(root+path.sep)){res.statusCode=403;return res.end()}if(!['GET','HEAD'].includes(req.method)){res.statusCode=405;res.setHeader('Allow','GET, HEAD');return res.end()}
const route=normalizeRoute(url.pathname);
if(!path.extname(url.pathname)){const known=!getPage(route).missing;target=known?path.join(root,route.slice(1),'index.html'):path.join(root,'404.html');if(!known)res.statusCode=404}
let info;try{info=await fs.stat(target);if(!info.isFile())throw Error('Not a file')}catch{res.statusCode=404;return res.end('Not found')}
const tag=fileTag(info);res.setHeader('Content-Type',types[path.extname(target)]||'application/octet-stream');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Cache-Control',res.statusCode===404?'no-store':cachePolicy(path.relative(root,target).split(path.sep).join('/')));res.setHeader('ETag',tag);
if(res.statusCode===200&&matchesTag(req.headers['if-none-match'],tag)){res.statusCode=304;return res.end()}
res.setHeader('Content-Length',info.size);
if(req.method==='HEAD')return res.end();
await pipeline(createReadStream(target),res);
}catch{if(res.headersSent||res.destroyed){res.destroy();return}res.statusCode=500;res.end('Server error')}}).listen(process.env.PORT||4173,'0.0.0.0');
