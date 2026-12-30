import {test} from 'node:test';
import assert from 'node:assert/strict';
import {workRoute,isGeorgianPublicAsset} from '../lib/work-route.mjs';
import {accessRequestHref,crewglobe} from '../lib/crewglobe-brand.mjs';
const route=(host,path,locale='ka')=>workRoute(host,path,locale,['en','hi','ka','ru']);
test('dedicated CrewGlobe apex preserves the localized homepage and legacy paths',()=>{
 assert.deepEqual(route('crewglobe.com','/'),{action:'redirect',host:'crewglobe.com',path:'/ka'});
 for(const locale of ['en','hi','ka','ru'])assert.deepEqual(route('crewglobe.com','/'+locale),{action:'rewrite',path:'/work-front/'+locale});
 assert.deepEqual(route('crewglobe.com','/en/products/setu-workspace'),{action:'redirect',host:'crewglobe.com',path:'/en'});
 assert.deepEqual(route('crewglobe.com','/ru/workspace'),{action:'redirect',host:'crewglobe.com',path:'/ru'});
 assert.deepEqual(route('crewglobe.com','/en/products/crewglobe'),{action:'redirect',host:'crewglobe.com',path:'/en'});
 assert.deepEqual(route('crewglobe.com','/sitemap.xml'),{action:'rewrite',path:'/work-front/sitemap.xml'});
 assert.deepEqual(route('crewglobe.com','/robots.txt'),{action:'rewrite',path:'/work-front/robots.txt'});
 assert.deepEqual(route('crewglobe.com','/favicon.ico'),{action:'rewrite',path:crewglobe.favicon});
 assert.equal(route('www.setugroups.com','/favicon.ico'),null);
});
test('www and optional old alias canonicalize to CrewGlobe without impacting corporate host',()=>{
 for(const host of ['www.crewglobe.com','work.setugroups.com']){
  assert.deepEqual(route(host,'/'),{action:'redirect',host:'crewglobe.com',path:'/ka'});
  assert.deepEqual(route(host,'/hi'),{action:'redirect',host:'crewglobe.com',path:'/hi'});
  assert.deepEqual(route(host,'/robots.txt'),{action:'redirect',host:'crewglobe.com',path:'/robots.txt'});
 }
 for(const host of ['www.setugroups.com','setugroups.com','crewglobe.com.example','localhost:3000'])assert.equal(route(host,'/ka'),null);
 assert.deepEqual(route('crewglobe.com','/ka/contact'),{action:'rewrite',path:'/work-front/ka/contact'});
 assert.deepEqual(route('crewglobe.com','/privacy'),{action:'redirect',host:'www.setugroups.com',path:'/ka/privacy'});
 assert.equal(route('www.setugroups.com','/work-front/ka'),null);
});
test('request access only switches to the exact verified standalone intake',()=>{
 assert.equal(crewglobe.origin,'https://crewglobe.com');
 for(const locale of ['en','hi','ka','ru'])assert.equal(accessRequestHref(locale),`https://www.setugroups.com/${locale}/contact`);
 assert.equal(accessRequestHref('ka','https://www.setuflowcrm.com/work-request'),'https://www.setuflowcrm.com/work-request');
 for(const untrusted of ['https://evil.example','https://www.setuflowcrm.com/register','https://www.setuflowcrm.com/work-request?next=evil'])assert.equal(accessRequestHref('en',untrusted),'https://www.setugroups.com/en/contact');
 assert.equal(accessRequestHref('xx'),'https://www.setugroups.com/en/contact');
});

test('Georgian apex serves marketing locally; www canonicalizes to the available apex',()=>{
 for(const locale of ['en','hi','ka','ru']){
  assert.deepEqual(route('crewglobe.ge','/'+locale,'en'),{action:'rewrite',path:'/work-front/'+locale+'/ge',stripQuery:true});
  assert.deepEqual(route('www.crewglobe.ge','/'+locale,'en'),{action:'redirect',host:'crewglobe.ge',path:'/'+locale,stripQuery:true});
 }
 for(const host of ['crewglobe.ge','www.crewglobe.ge']){
  assert.deepEqual(route(host,'/','en'),{action:'redirect',host:'crewglobe.ge',path:'/ka',stripQuery:true});
  assert.deepEqual(route(host,'/ru/privacy'),{action:'redirect',host:'www.setugroups.com',path:'/ru/privacy',stripQuery:true});
  assert.deepEqual(route(host,'/en/products/setu-workspace'),{action:'redirect',host:'crewglobe.ge',path:'/en',stripQuery:true});
  for(const path of ['/api/contact','/workspace-register/token','/reset-password','/en/login','/work-front/en','/card/ritesh.html'])
   assert.deepEqual(route(host,path),{action:'redirect',host:'crewglobe.ge',path:'/ka',stripQuery:true});
 }
 assert.deepEqual(route('crewglobe.ge','/robots.txt'),{action:'rewrite',path:'/work-front/ge-robots.txt',stripQuery:true});
 assert.deepEqual(route('crewglobe.ge','/favicon.ico'),{action:'rewrite',path:crewglobe.favicon,stripQuery:true});
 assert.equal(route('crewglobe.ge.example','/'),null);
});
test('Georgian marketing allows only exact public assets and Next static bundles',()=>{
 for(const path of [crewglobe.mark,crewglobe.emblem,crewglobe.favicon,'/ecosystem/flow-mark.svg','/ecosystem/workspace/mail.png','/ecosystem/workspace/cora-mobile-sample.png','/_next/static/css/a1.css','/_next/static/chunks/main.js','/_next/static/chunks/app/work-front/%5Blocale%5D/layout.js']){
  assert.equal(isGeorgianPublicAsset(path),true);
  assert.equal(route('crewglobe.ge',path),null);
 }
 for(const path of ['/api/contact','/_next/image','/_next/static/%2e%2e/api/contact','/_next/data/foo.json','/ecosystem/workspace/unknown.zip','/card/ritesh.html'])assert.equal(isGeorgianPublicAsset(path),false);
});

test('dedicated hosts serve all five real product paths without changing corporate routes',()=>{
 for(const locale of ['en','hi','ka','ru'])for(const page of ['features','pricing','cora','contact','why']){
  const path='/'+locale+'/'+page;
  assert.deepEqual(route('crewglobe.ge',path),{action:'rewrite',path:'/work-front/'+locale+'/ge/'+page,stripQuery:true});
  assert.deepEqual(route('www.crewglobe.ge',path),{action:'redirect',host:'crewglobe.ge',path,stripQuery:true});
  assert.deepEqual(route('crewglobe.com',path),{action:'rewrite',path:'/work-front'+path});
  assert.deepEqual(route('www.crewglobe.com',path),{action:'redirect',host:'crewglobe.com',path});
  assert.equal(route('www.setugroups.com',path),null);
 }
 assert.deepEqual(route('crewglobe.ge','/pricing'),{action:'redirect',host:'crewglobe.ge',path:'/ka/pricing',stripQuery:true});
 for(const path of ['/en/pricing/x','/en/cora/../contact','/en/api/pricing','/work-front/en/ge/pricing'])assert.deepEqual(route('crewglobe.ge',path),{action:'redirect',host:'crewglobe.ge',path:'/ka',stripQuery:true});
 assert.equal(isGeorgianPublicAsset('/ecosystem/workspace/cora.svg'),true);
 assert.equal(isGeorgianPublicAsset('/ecosystem/workspace/cora-pilot-sample.png'),true);
 assert.equal(isGeorgianPublicAsset('/ecosystem/workspace/cora-spark-3d.webp'),true);
 assert.equal(isGeorgianPublicAsset('/ecosystem/workspace/mail-pilot-sample.png'),true);
 assert.equal(isGeorgianPublicAsset('/ecosystem/workspace/mail-mobile-sample.png'),true);
 assert.equal(isGeorgianPublicAsset('/ecosystem/workspace/cora-private.png'),false);
 assert.equal(isGeorgianPublicAsset('/ecosystem/workspace/cora-debug.svg'),false);
});
