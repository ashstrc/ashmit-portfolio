import test from 'node:test';
import assert from 'node:assert/strict';
import {certificates,categories,certificatePath,formatCertificateDate} from './certificates-data.js';
test('credential manifest has distinct safe asset IDs and supported categories',()=>{
  assert.equal(new Set(certificates.map(c=>c.id)).size,certificates.length);
  for(const c of certificates){assert.match(c.id,/^[a-z0-9-]+$/);assert.ok(categories.includes(c.category));assert.ok(c.title&&c.issuer&&c.type);assert.equal(certificatePath(c.id,'pdf'),'/certificates/'+c.id+'.pdf');if(c.credentialUrl)assert.equal(new URL(c.credentialUrl).protocol,'https:')}
});
test('undated documents remain undated and known dates are stable',()=>{assert.equal(formatCertificateDate(null),'Date not stated');assert.equal(formatCertificateDate('2026-07-06'),'6 July 2026')});
