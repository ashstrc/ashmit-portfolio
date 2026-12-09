import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {pages,sitemapRoutes} from '../src/seo-data.js';

const root=path.resolve('dist');
const origin='https://ashstrc.github.io';
const read=p=>fs.readFile(path.join(root,p),'utf8');
const shell=await read('index.html');
assert.match(shell,/portfolio-site-origin" content="https:\/\/ashstrc\.github\.io"/);
const sitemap=await read('sitemap.xml');
for(const route of Object.keys(pages)){
 const html=await read(path.join(route.slice(1),'index.html'));
 assert.match(html,/<div id="root"/);
 assert.ok(html.includes('portfolio-site-origin" content="'+origin+'"'),route);
 if(pages[route].index){
  assert.ok(html.includes('rel="canonical" href="'+origin+route+'"'),route);
  assert.ok(html.includes('content="index,follow"'),route);
 }else assert.ok(html.includes('content="noindex,follow"'),route);
}
for(const route of sitemapRoutes())assert.ok(sitemap.includes('<loc>'+origin+route+'</loc>'),route);
assert.ok(!sitemap.includes(origin+'/guestbook'));
assert.match(await read('404.html'),/noindex,follow/);
assert.ok((await read('robots.txt')).includes(origin+'/sitemap.xml'));
for(const match of shell.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g))await fs.access(path.join(root,match[1].slice(1)));
for(const file of ['resume.pdf','projects/traceforce/index.html'])await fs.access(path.join(root,file));
for(const dir of ['server','.git','node_modules','api'])await assert.rejects(fs.access(path.join(root,dir)));
await fs.writeFile(path.join(root,'.nojekyll'),'');
console.log('Pages verification: '+Object.keys(pages).length+' routes, canonical URLs, sitemap and required assets passed.');
