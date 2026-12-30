import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {workRoute,regionalAppAccessRoute} from '../lib/work-route.mjs';
import {regionalStandaloneRequest,regionalStandaloneSignIn} from '../lib/crewglobe-brand.mjs';
const locales=['en','ka','hi','ru'];
test('regional marketing links go to the matching exact app, never arbitrary host or auth query',()=>{
 for(const host of ['crewglobe.com','www.crewglobe.com','work.setugroups.com','crewglobe.ge','www.crewglobe.ge']){
  const app=host.endsWith('crewglobe.ge')?'app.crewglobe.ge':'app.crewglobe.com';
  for(const [link,path] of [[regionalStandaloneRequest,'/work-request'],[regionalStandaloneSignIn,'/client-login']]){
   assert.deepEqual(regionalAppAccessRoute(host,link),{action:'redirect',host:app,path,stripQuery:true});
   for(const locale of locales)assert.deepEqual(workRoute(host,link,locale,locales),{action:'redirect',host:app,path,stripQuery:true});
   for(const other of ['crewglobe.com.evil.test','crewglobe.ge.evil.test','evil.test','www.setugroups.com','app.crewglobe.com','crewglobe.com:444'])assert.equal(regionalAppAccessRoute(other,link),null);
  }
 }
 for(const p of ['/sign-in/extra','/request-access/extra','/auth/confirm','/api/private','/sign-in?reply=private'])assert.equal(regionalAppAccessRoute('crewglobe.com',p),null);
 assert.deepEqual(workRoute('crewglobe.ge','/en/pricing','ka',locales),{action:'rewrite',path:'/work-front/en/ge/pricing',stripQuery:true});
 assert.deepEqual(workRoute('crewglobe.com','/en/pricing','en',locales),{action:'rewrite',path:'/work-front/en/pricing'});
});
test('actual header, homepage and all product pages use relative regional access links',()=>{
 const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
 const home=read('../app/work-front/[locale]/StandaloneMarketing.jsx'),pages=read('../app/work-front/[locale]/ProductPages.jsx'),header=read('../app/work-front/[locale]/StandaloneHeader.jsx'),middleware=read('../middleware.ts');
 assert.match(home,/regionalStandaloneRequest as standaloneRequest/);assert.match(home,/const pilotLogin=regionalStandaloneSignIn/);
 assert.match(pages,/regionalStandaloneRequest as standaloneRequest/);assert.match(pages,/const signIn=regionalStandaloneSignIn/);
 assert.match(header,/href=\{regionalStandaloneSignIn\}/);
 assert.match(middleware,/regionalAppAccessRoute\(host,pathname\)\) && !\['GET','HEAD'\].includes\(request.method\)/);
 assert.match(middleware,/if \(!route.stripQuery\) target.search = request.nextUrl.search/);
});
