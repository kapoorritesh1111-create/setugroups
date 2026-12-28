// Run against a local production build: node tests/crewglobe-assets-http.mjs http://127.0.0.1:3947
// Verify all rendered image, icon, stylesheet, and JS references without redirects.
import assert from 'node:assert/strict';
import http from 'node:http';
const base=process.argv[2];
assert.ok(base && new URL(base).hostname==='127.0.0.1','pass a local production server URL');
const host='crewglobe.ge';
function request(path){return new Promise((resolve,reject)=>{http.get(new URL(path,base),{headers:{Host:host}},res=>{let chunks=[];res.on('data',c=>chunks.push(c));res.on('end',()=>resolve({status:res.statusCode,type:res.headers['content-type']||'',body:Buffer.concat(chunks)}));}).on('error',reject);});}
const assets=new Map();
for(const locale of ['en','hi','ka','ru']){
 const page=await request('/'+locale);assert.equal(page.status,200);
 for(const match of page.body.toString().matchAll(/<(?:img|script|link)\b[^>]*>/g)){
  const tag=match[0];const src=tag.match(/\b(?:src|href)="([^"]+)"/);if(!src)continue;
  const link=src[1];if(!link.startsWith('/') && !link.startsWith('https://'+host+'/'))continue;
  const path=new URL(link,'https://'+host).pathname;
  const expected=tag.startsWith('<img')?'image/':tag.startsWith('<script')?'javascript':tag.includes('rel="stylesheet"')?'text/css':tag.includes('rel="icon"')?'image/':null;
  if(expected)assets.set(path,expected);
 }
}
assert.ok(assets.has('/ecosystem/flow-mark.svg'));
for(const [path,expected] of assets){const r=await request(path);assert.equal(r.status,200,path);assert.ok(r.type.includes(expected),`${path} returned ${r.type}, expected ${expected}`);if(path.endsWith('.svg'))assert.ok(r.type.includes('image/svg+xml'),path);}
console.log(`PASS ${assets.size} distinct rendered assets across four locales (200 and expected MIME)`);
