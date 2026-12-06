import path from 'node:path';
export function cachePolicy(file){
 const ext=path.posix.extname(file).toLowerCase();
 if(/^assets\/[\w.-]+-[A-Za-z0-9_-]{8,}\.(?:js|css|woff2?|webp|png|svg|jpg|jpeg)$/.test(file))return 'public, max-age=31536000, immutable';
 if(['.webp','.png','.jpg','.jpeg','.svg','.ico'].includes(ext))return 'public, max-age=3600, must-revalidate';
 return 'no-cache';
}
export function fileTag(stat){return 'W/"'+stat.size.toString(16)+'-'+Math.floor(stat.mtimeMs).toString(16)+'"'}
export function matchesTag(header,tag){
 if(typeof header!=='string')return false;
 const weak=value=>value.trim().replace(/^W\//,'');
 return header.split(',').some(value=>value.trim()==='*'||weak(value)===weak(tag));
}
