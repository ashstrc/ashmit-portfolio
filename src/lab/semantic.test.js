import test from 'node:test';import assert from 'node:assert/strict';import {embed,cosine,search,rank} from './semantic.js';
test('synonyms share a concept',()=>assert.ok(cosine(embed('confidential'),embed('private'))>.99));
test('unknown terms yield zero vector',()=>assert.equal(cosine(embed('xyzzy'),embed('private')),0));
test('semantic synonym retrieval without literal keyword',()=>{const docs=[{id:'a',title:'',text:'private'},{id:'b',title:'',text:'cooking'}];const r=search('confidential',docs);assert.equal(rank(r.rows,'semantic')[0].id,'a');assert.equal(rank(r.rows,'bm25').length,0);});
test('keyword and hybrid return finite scores',()=>{const r=search('document retrieval');assert.ok(rank(r.rows,'bm25').length);assert.ok(r.rows.every(x=>Number.isFinite(x.hybrid)));});
