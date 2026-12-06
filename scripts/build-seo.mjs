import fs from 'node:fs/promises';
import path from 'node:path';
import {pages,metadataFor,siteOrigin,structuredData,sitemapRoutes} from '../src/seo-data.js';

const esc=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const json=value=>JSON.stringify(value).replace(/</g,'\\u003c');
const meta=(name,value,property=false)=>value?'<meta '+(property?'property':'name')+'="'+esc(name)+'" content="'+esc(value)+'">':'';
export function renderHead(route,origin){
 const m=metadataFor(route,origin),schema=structuredData(route,origin);
 return ['<title>'+esc(m.title)+'</title>',meta('description',m.description),meta('robots',m.robots),meta('portfolio-site-origin',origin),
   m.canonical?'<link rel="canonical" href="'+esc(m.canonical)+'">':'',
   meta('og:title',m.title,true),meta('og:description',m.description,true),meta('og:type',m.socialType,true),meta('og:site_name','Midnight Aurora',true),meta('og:url',m.canonical,true),meta('og:image',m.image,true),meta('og:image:alt',m.image?'Midnight Aurora thunder-themed artwork':'',true),
   meta('twitter:card',m.image?'summary_large_image':'summary'),meta('twitter:title',m.title),meta('twitter:description',m.description),meta('twitter:image',m.image),
   schema?'<script id="portfolio-structured-data" type="application/ld+json">'+json(schema)+'</script>':''
 ].filter(Boolean).join('\n  ');
}
export async function buildSeo(directory,origin){
 const root=path.resolve(directory),template=await fs.readFile(path.join(root,'index.html'),'utf8');
 const marker=/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
 if(!marker.test(template))throw Error('SEO markers missing in Vite output');
 const render=route=>template.replace(marker,()=>renderHead(route,origin));
 for(const route of Object.keys(pages)){
   const file=path.join(root,route.slice(1),'index.html');
   await fs.mkdir(path.dirname(file),{recursive:true});
   await fs.writeFile(file,render(route));
 }
 await fs.writeFile(path.join(root,'404.html'),render('/__not_found__'));
 const robots='User-agent: *\nAllow: /\n'+(origin?'Sitemap: '+origin+'/sitemap.xml\n':'');
 await fs.writeFile(path.join(root,'robots.txt'),robots);
 if(origin){
   const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+sitemapRoutes().map(route=>'  <url><loc>'+esc(origin+(route==='/'?'/':route))+'</loc></url>').join('\n')+'\n</urlset>\n';
   await fs.writeFile(path.join(root,'sitemap.xml'),xml);
 }else await fs.rm(path.join(root,'sitemap.xml'),{force:true});
 console.log('SEO: '+Object.keys(pages).length+' route shells generated; '+(origin?'sitemap for '+origin:'no production origin configured (noindex)'));
}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve(new URL(import.meta.url).pathname)){
 await buildSeo('dist',siteOrigin(process.env.SITE_URL));
}
