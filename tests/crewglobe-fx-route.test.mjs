import assert from 'node:assert/strict';
import test from 'node:test';
import {GET} from '../app/api/crewglobe-fx/route.js';
test('FX route uses only official fixed upstream, private region response, and fail-closed fallback',async()=>{
 const original=globalThis.fetch;const old=process.env.VERCEL;process.env.VERCEL='1';
 const date=new Date().toISOString().slice(0,10),validFromDate=date+'T00:00:00Z';
 const rows=[['USD',1,2.5841],['EUR',1,2.7412],['INR',100,2.7583],['AED',10,7.0354]].map(([code,quantity,rate])=>({code,quantity,rate,validFromDate}));
 try{
  globalThis.fetch=async(url,opts)=>{assert.equal(url,'https://nbg.gov.ge/gw/api/ct/monetarypolicy/currencies/en/json');assert.equal(opts.next.revalidate,3600);assert.deepEqual(opts.headers,{Accept:'application/json'});return Response.json([{date,currencies:rows}]);};
  for(const [country,expected] of [['IN','INR'],['GE','GEL'],['FR','EUR'],['AE','AED'],['GB','USD']]){
   const res=await GET(new Request('https://crewglobe.com/api/crewglobe-fx',{headers:{'x-vercel-ip-country':country}}));assert.equal(res.status,200);assert.equal(res.headers.get('cache-control'),'private, no-store');assert.equal((await res.json()).suggestedCurrency,expected);
  }
  globalThis.fetch=async()=>{throw new Error('unavailable');};const failed=await GET(new Request('https://crewglobe.com/api/crewglobe-fx'));assert.equal(failed.status,503);assert.deepEqual(await failed.json(),{date:null,rates:null,suggestedCurrency:'USD'});
 }finally{globalThis.fetch=original;if(old===undefined)delete process.env.VERCEL;else process.env.VERCEL=old;}
});
