import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {marketing,marketingCopy} from '../app/work-front/[locale]/marketing-copy.mjs';
import {standaloneAccessRequestHref} from '../lib/crewglobe-brand.mjs';
const read=(p)=>readFileSync(new URL(p,import.meta.url),'utf8');
const src=read('../app/work-front/[locale]/StandaloneMarketing.jsx');
test('same complete localized sections and honest pilot labels in all four locales',()=>{
 for(const [locale,t] of Object.entries(marketing)){
  assert.deepEqual(Object.keys(t).sort(),Object.keys(marketing.en).sort(),locale);
  assert.equal(t.apps.length,6); assert.equal(t.coraExamples.length,3);
  assert.equal(t.benefits.length,4); assert.equal(t.faqs.length,6);
  assert.equal(t.nav.length,4);
  assert.ok(t.coraBody.includes('Crew Operations & Routing Assistant'));
  assert.equal(t.nav.every(x=>x.trim().length>0),true);
 }
 assert.strictEqual(marketingCopy('xx'),marketing.en);
 assert.match(marketing.en.coraNote,/planned capabilities, not live standalone automation/);
 assert.match(marketing.en.pricingNote,/not a subscription, a confirmed discount/);
 assert.match(marketing.en.heroBody,/without requiring a CRM/);
});
test('only the exact independently verified intake can replace fallback contact',()=>{
 for(const locale of ['en','ka','hi','ru']){
  assert.equal(standaloneAccessRequestHref(locale),`https://www.setugroups.com/${locale}/contact`);
  assert.equal(standaloneAccessRequestHref(locale,'https://app.crewglobe.ge/work-request'),'https://app.crewglobe.ge/work-request');
 }
 for(const invalid of ['https://app.crewglobe.com/work-request','https://app.crewglobe.ge/work-request?next=evil','https://app.crewglobe.ge/work-request/','http://app.crewglobe.ge/work-request','https://www.setuflowcrm.com/work-request','https://evil.example/','javascript:alert(1)']){
  assert.equal(standaloneAccessRequestHref('ka',invalid),'https://www.setugroups.com/ka/contact');
 }
 assert.match(src,/NEXT_PUBLIC_CREWGLOBE_STANDALONE_INTAKE_URL/);
 assert.match(src,/href=\{intake\}/);
 assert.match(src,/https:\/\/mail\.setugroups\.com\/client-login/);
 assert.match(src,/https:\/\/mail\.setuflowcrm\.com\/client-login/);
});
test('independent landing pages have static correct SEO origin and existing anchors',()=>{
 const ge=read('../app/work-front/[locale]/ge/page.jsx');
 const com=read('../app/work-front/[locale]/page.jsx');
 assert.match(ge,/standaloneMetadata\(locale,'https:\/\/crewglobe\.ge'\)/);
 assert.match(com,/standaloneMetadata\(locale,'https:\/\/crewglobe\.com'\)/);
 for(const id of ['workspace','apps','why','connections','cora','early-access','faq'])assert.ok(src.includes(`id="${id}"`),id);
 assert.match(src,/url:origin\+'\/'\+locale/);
 const layout=read('../app/work-front/[locale]/layout.jsx');
 const header=read('../app/work-front/[locale]/StandaloneHeader.jsx');
 assert.match(layout,/<StandaloneHeader /);
 assert.equal((header.match(/by SETU Groups/g)||[]).length,1);
 for(const id of ['workspace','why','cora','early-access'])assert.ok(header.includes(`'${id}'`));
});

test('dedicated compact header and notice preserve accessible controls and policy',()=>{
 const layout=read('../app/work-front/[locale]/layout.jsx');
 const header=read('../app/work-front/[locale]/StandaloneHeader.jsx');
 const notice=read('../app/work-front/[locale]/StandaloneNotice.jsx');
 const css=read('../app/work-front/[locale]/standalone-notice.module.css');
 assert.match(header,/aria-controls="crewglobe-navigation" aria-expanded=\{open\}/);
 assert.match(header,/trigger\.current\?\.focus\(\)/);
 assert.match(header,/https:\/\/mail\.setugroups\.com\/client-login/);
 assert.match(layout,/<StandaloneNotice /);assert.match(layout,/<StandaloneBrowserPolicy /);
 assert.match(notice,/cookieCopy,NOTICE_KEY,noticeSeen,noticeExpiry/);
 assert.match(notice,/localStorage\.removeItem\(NOTICE_KEY\)/);
 assert.match(notice,/copy\.items\.map/);
 assert.match(notice,/copy\.providers/);
 assert.match(notice,/copy\.choices/);
 assert.match(notice,/#browser-storage/);
 assert.match(notice,/role="status"/);
 assert.doesNotMatch(css,/position:\s*fixed/);
 const parent=read('../app/(sections)/components/CookieNotice.jsx');
 assert.match(parent,/return <aside className=\{s\.banner\}/);
});
