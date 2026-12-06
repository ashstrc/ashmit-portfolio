import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {metadataFor,structuredData} from './seo-data.js';

function upsertMeta(key,value,attribute='name'){
 let el=document.head.querySelector('meta['+attribute+'="'+key+'"]');
 if(!value){el?.remove();return}
 if(!el){el=document.createElement('meta');el.setAttribute(attribute,key);document.head.append(el)}
 el.content=value;
}
export default function Seo(){
 const {pathname}=useLocation();
 useEffect(()=>{
  const origin=document.querySelector('meta[name="portfolio-site-origin"]')?.content||'';
  const m=metadataFor(pathname,origin);
  document.title=m.title;
  upsertMeta('description',m.description);upsertMeta('robots',m.robots);
  for(const [key,value] of Object.entries({'og:title':m.title,'og:description':m.description,'og:type':m.socialType,'og:site_name':'Midnight Aurora','og:url':m.canonical,'og:image':m.image,'og:image:alt':m.image?'Midnight Aurora thunder-themed artwork':''}))upsertMeta(key,value,'property');
  for(const [key,value] of Object.entries({'twitter:card':m.image?'summary_large_image':'summary','twitter:title':m.title,'twitter:description':m.description,'twitter:image':m.image}))upsertMeta(key,value);
  let canonical=document.head.querySelector('link[rel="canonical"]');
  if(m.canonical){if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical)}canonical.href=m.canonical}else canonical?.remove();
  const schema=structuredData(pathname.replace(/\/+$/,'')||'/',origin);
  let script=document.getElementById('portfolio-structured-data');
  if(schema){if(!script){script=document.createElement('script');script.id='portfolio-structured-data';script.type='application/ld+json';document.head.append(script)}script.textContent=JSON.stringify(schema)}else script?.remove();
 },[pathname]);
 return null;
}
