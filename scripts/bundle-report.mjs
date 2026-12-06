import fs from 'node:fs/promises';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
const root='dist';
const manifest=JSON.parse(await fs.readFile(path.join(root,'.vite/manifest.json'),'utf8'));
const entry=Object.keys(manifest).find(key=>manifest[key].isEntry);
if(!entry)throw Error('No Vite entry found');
const seen=new Set(),initial=new Set();
function visit(key){if(seen.has(key))return;seen.add(key);const item=manifest[key];if(!item)return;initial.add(item.file);for(const css of item.css||[])initial.add(css);for(const child of item.imports||[])visit(child)}
visit(entry);
const all=new Set(Object.values(manifest).flatMap(item=>[item.file,...(item.css||[])]).filter(file=>/\.(js|css)$/.test(file)));
async function measure(files){let bytes=0,gzip=0;for(const file of files){const data=await fs.readFile(path.join(root,file));bytes+=data.length;gzip+=gzipSync(data).length}return {files:files.size,bytes,gzipBytes:gzip}}
console.log(JSON.stringify({initialStaticImports:await measure(initial),allManifestCode:await measure(all),note:'Initial static imports exclude lazy chunks loaded on a particular route, images, fonts and network APIs.'},null,2));
