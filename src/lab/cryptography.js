const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
function api(){if(!globalThis.crypto?.subtle)throw Error('Web Crypto requires HTTPS or localhost.');return globalThis.crypto;}
export const bytes=s=>enc.encode(s);
export const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
export async function digest(text,algorithm='SHA-256'){return new Uint8Array(await api().subtle.digest(algorithm,typeof text==='string'?bytes(text):text));}
export function compareBits(a,b){if(a.length!==b.length)throw Error('Equal lengths required');const changed=[];for(let i=0;i<a.length;i++)for(let k=7;k>=0;k--)changed.push(Boolean((a[i]^b[i])&(1<<k)));return {changed,count:changed.filter(Boolean).length,total:changed.length};}
export async function avalanche(text,algorithm='SHA-256'){const original=bytes(text);if(!original.length)throw Error('Enter at least one character.');const modified=original.slice();modified[0]^=1;const [a,b]=await Promise.all([digest(original,algorithm),digest(modified,algorithm)]);return {a:hex(a),b:hex(b),original:hex(original),modified:hex(modified),...compareBits(a,b)};}
export async function aesKey(){return api().subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
export async function aesEncrypt(key,text){const iv=api().getRandomValues(new Uint8Array(12)),cipher=new Uint8Array(await api().subtle.encrypt({name:'AES-GCM',iv,tagLength:128},key,bytes(text)));return {iv,cipher};}
export async function aesDecrypt(key,packet){return dec.decode(await api().subtle.decrypt({name:'AES-GCM',iv:packet.iv,tagLength:128},key,packet.cipher));}
export async function rsaKeys(){return api().subtle.generateKey({name:'RSA-OAEP',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},false,['encrypt','decrypt']);}
export async function rsaEncrypt(keys,text){const data=bytes(text);if(data.length>190)throw Error('RSA-OAEP with 2048-bit key and SHA-256 accepts at most 190 bytes.');return new Uint8Array(await api().subtle.encrypt({name:'RSA-OAEP'},keys.publicKey,data));}
export async function rsaDecrypt(keys,cipher){return dec.decode(await api().subtle.decrypt({name:'RSA-OAEP'},keys.privateKey,cipher));}
export async function fingerprint(keys){return hex(await digest(new Uint8Array(await api().subtle.exportKey('spki',keys.publicKey))));}
