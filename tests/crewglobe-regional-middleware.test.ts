import test from 'node:test';
import assert from 'node:assert/strict';
import {NextRequest} from 'next/server';
import {middleware} from '../middleware';
test('regional access links send GET/HEAD only to fixed app targets with no query',()=>{
 for(const host of ['crewglobe.com','crewglobe.ge','www.crewglobe.com','www.crewglobe.ge','work.setugroups.com']){
  const app=host.endsWith('crewglobe.ge')?'app.crewglobe.ge':'app.crewglobe.com';
  for(const [link,path] of [['/sign-in','/client-login'],['/request-access','/work-request']]){
   for(const method of ['GET','HEAD','POST']){
    const req=new NextRequest('https://'+host+link+'?code=synthetic&next=https://evil.invalid',{method,headers:{host}});
    const res=middleware(req)!;
    if(method==='POST'){assert.equal(res.status,405);assert.equal(res.headers.get('location'),null);}
    else {assert.equal(res.status,307);assert.equal(res.headers.get('location'),'https://'+app+path);}
   }
  }
 }
});
