import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {marketing,marketingCopy} from '../app/work-front/[locale]/marketing-copy.mjs';
import {standaloneAccessRequestHref,standaloneRequest} from '../lib/crewglobe-brand.mjs';
const read=(p)=>readFileSync(new URL(p,import.meta.url),'utf8');
const home=read('../app/work-front/[locale]/StandaloneMarketing.jsx');
const tour=read('../app/work-front/[locale]/ProductTour.jsx');
const src=home+'\n'+tour;
test('same complete localized sections and customer-facing availability labels in all four locales',()=>{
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
 assert.equal(standaloneRequest,'https://app.crewglobe.ge/work-request');
 assert.match(src,/const intake=standaloneRequest/);
 assert.match(src,/href=\{intake\}/);
 assert.match(src,/const pilotLogin=regionalStandaloneSignIn/);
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
 for(const id of ['features','pricing','cora','contact'])assert.ok(header.includes(`'${id}'`));
});

test('dedicated compact header and notice preserve accessible controls and policy',()=>{
 const layout=read('../app/work-front/[locale]/layout.jsx');
 const header=read('../app/work-front/[locale]/StandaloneHeader.jsx');
 const notice=read('../app/work-front/[locale]/StandaloneNotice.jsx');
 const css=read('../app/work-front/[locale]/standalone-notice.module.css');
 assert.match(header,/aria-controls="crewglobe-navigation" aria-expanded=\{open\}/);
 assert.match(header,/trigger\.current\?\.focus\(\)/);
 assert.match(header,/href=\{regionalStandaloneSignIn\}/);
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

import {siteCopies} from '../app/work-front/[locale]/site-copy.mjs';
import {foundingOffer,plans,currencies,currencyFromSearch,currencyForCountry,normalizeNbgRates,formatPrice} from '../app/work-front/[locale]/pricing-data.mjs';
import {globalOfferCopies} from '../app/work-front/[locale]/global-offer-copy.mjs';
test('one global USD catalog, founding offer, and seat minimums',()=>{
 assert.equal(foundingOffer.months,6);
 assert.deepEqual(plans.map(({regular,launch,min,storage,cora,transcript})=>[regular,launch,min,storage,cora,transcript]),[[4,3,1,5,30,30],[6,5,2,15,100,120],[10,8,5,30,250,240]]);
 for(const [locale,t] of Object.entries(globalOfferCopies)){
  assert.deepEqual(Object.keys(t).sort(),Object.keys(globalOfferCopies.en).sort(),locale);
  assert.equal(t.planNames.length,3);assert.equal(t.descriptions.length,3);assert.equal(t.whySteps.length,4);
 }
 const page=read('../app/work-front/[locale]/ProductPages.jsx');
 assert.match(src,/offer\.foundingBig/);assert.match(page,/StarterPrice copy=\{offer\}/);assert.match(page,/function Why/);
 assert.match(read('../app/work-front/[locale]/StarterPrice.jsx'),/i===1\?styles.featured/);
 assert.match(page,/src="\/ecosystem\/workspace\/cora.svg"/);
 assert.doesNotMatch(src,/'guru'|name="guru"/);
 assert.equal(read('../public/ecosystem/workspace/cora.svg').includes('<svg'),true);
});
test('currency selection is explicit and region maps are independent of language',()=>{
 for(const code of currencies)assert.equal(currencyFromSearch('?currency='+code),code);
 for(const [market,currency] of [['ge','GEL'],['eu','EUR'],['in','INR'],['ae','AED']])assert.equal(currencyFromSearch('?market='+market),currency);
 assert.equal(currencyFromSearch('?market=in&currency=USD'),'USD');
 assert.equal(currencyFromSearch('?currency=evil','GEL'),'GEL');
 for(const [country,currency] of [['GE','GEL'],['IN','INR'],['AE','AED'],['FR','EUR'],['BG','EUR'],['GB','USD'],['US','USD'],['CH','USD'],[null,'USD']])assert.equal(currencyForCountry(country),currency);
});
import {storyCopies} from '../app/work-front/[locale]/story-copy.mjs';
test('inclusive story for individuals, freelancers, small teams and businesses is localized',()=>{
 for(const [locale,t] of Object.entries(storyCopies)){
  assert.deepEqual(Object.keys(t).sort(),Object.keys(storyCopies.en).sort(),locale);
  assert.equal(t.audiences.length,4);assert.equal(t.setup.length,3);
  assert.ok(t.audiences.every(a=>a.length===5));
  assert.ok(t.soloFaq.length===2&&t.soloNote.length>0);
 }
 assert.match(storyCopies.en.heroBody,/for yourself, freelance work or your team/);
 assert.match(storyCopies.en.soloFaq[1],/no separate free plan announced/);
 assert.match(src,/story\.audiences\.map/);
 assert.match(src,/story\.mailCaption/);
 assert.match(src,/mail-pilot-sample\.png/);
 assert.match(src,/StarterPrice copy=\{offer\}/);
 assert.match(src,/story\.setup\.map/);
 assert.match(src,/id="use-cases"/);
 assert.match(src,/id="getting-started"/);
});

import {coraCopies} from '../app/work-front/[locale]/cora-copy.mjs';
test('Cora preview shows actual synthetic pilot UI and bounded guidance in every locale',()=>{
 for(const [locale,t] of Object.entries(coraCopies)){
  assert.deepEqual(Object.keys(t).sort(),Object.keys(coraCopies.en).sort(),locale);
  assert.equal(t.steps.length,3);assert.equal(t.details.length,3);
  assert.ok(t.caption.length>0);
 }
 assert.match(coraCopies.en.note,/where enabled/);
 assert.match(coraCopies.en.note,/requires your consent/);
 assert.match(coraCopies.en.note,/does not independently browse your inbox, files, chats or CRM/);
 assert.match(coraCopies.en.steps[2][1],/never sends a message or changes your workspace/);
 assert.match(src,/cora-pilot-sample\.png/);
 assert.match(src,/cora\.caption/);
 assert.match(src,/cora\.details\.map/);
 const page=read('../app/work-front/[locale]/ProductPages.jsx');
 assert.match(page,/cora-pilot-sample\.png/);
 assert.match(page,/cora\.caption/);
 assert.ok(readFileSync(new URL('../public/ecosystem/workspace/cora-pilot-sample.png',import.meta.url)).length>10000);
});

test('Connected Spark accents the Cora story without replacing the actual pilot interface',()=>{
 const hero=readFileSync(new URL('../public/ecosystem/workspace/cora-spark-3d.webp',import.meta.url));
 assert.equal(hero.toString('ascii',0,4),'RIFF');
 assert.equal(hero.toString('ascii',8,12),'WEBP');
 const icon=readFileSync(new URL('../public/ecosystem/workspace/cora.svg',import.meta.url));
 assert.equal(createHash('sha256').update(icon).digest('hex'),'9e435d390c5de8938af5c4cc79cb7affaabe000c750fc45a5aac68057c8c897c');
 assert.match(src,/cora-spark-3d\.webp/);
 assert.match(src,/cora-pilot-sample\.png/);
 assert.match(src,/AppIcon name="cora"/);
 const page=read('../app/work-front/[locale]/ProductPages.jsx');
 assert.match(page,/cora-spark-3d\.webp/);
 assert.match(page,/cora-pilot-sample\.png/);
});

test('actual mailbox sample is the prominent product visual; no provider branding',()=>{
 const asset=readFileSync(new URL('../public/ecosystem/workspace/mail-pilot-sample.png',import.meta.url));
 assert.ok(asset.length>10000);
 assert.match(src,/mail-pilot-sample\.png/);
 assert.match(src,/mail-mobile-sample\.png/);
 assert.match(src,/story\.mailCaption/);
 assert.doesNotMatch(src,/OpenAI/);
 for(const [locale,t] of Object.entries(coraCopies)){
  assert.ok(t.body.includes('Crew Operations & Routing Assistant'),locale);
  assert.doesNotMatch(t.body,/OpenAI/);
 }
});

test('daily FX quantities are normalized and malformed/stale data falls back to exact USD',()=>{
 const date=new Date().toISOString().slice(0,10),validFromDate=date+'T00:00:00Z';
 const rows=[['USD',1,2.5841],['EUR',1,2.7412],['INR',100,2.7583],['AED',10,7.0354]].map(([code,quantity,rate])=>({code,quantity,rate,validFromDate}));
 const fx=normalizeNbgRates([{date,currencies:rows}]);assert.equal(fx.date,date);assert.equal(fx.rates.INR,2.7583/100);
 assert.match(formatPrice(3,'GEL',fx),/7\.75/);assert.match(formatPrice(3,'INR',fx),/281\.05/);assert.match(formatPrice(3,'EUR',fx),/2\.83/);assert.match(formatPrice(3,'AED',fx),/11\.02/);
 for(const plan of plans)assert.equal(formatPrice(plan.launch,'USD',fx),'$'+plan.launch);
 for(const invalid of [null,[],[{date:'2020-01-01',currencies:rows}],[{date,currencies:rows.slice(1)}],[{date,currencies:[...rows,rows[0]]}],[{date,currencies:rows.map(r=>({...r,rate:-1}))}]]){assert.equal(normalizeNbgRates(invalid),null);assert.equal(formatPrice(3,'GEL',invalid),'$3');}
 const ge=read('../app/work-front/[locale]/ge/[page]/page.jsx');assert.match(ge,/georgian\/>/);
});
test('public copy avoids internal status terminology while retaining accurate availability across locales',()=>{
 const banned=/\bpilot\b|\bin development\b|პილოტ|საპილოტ|पायलट|विकास में|пилот|в разработке/i;
 for(const locale of ['en','ka','hi','ru']) {
 const m=marketingCopy(locale),s=storyCopies[locale],c=coraCopies[locale],p=siteCopies[locale];
 for(const value of [m.apps,m.faqs,s.workspaceBody,s.featuresIntro,c.kicker,c.note,c.caption,p.contactCards,p.tableRows,p.featureDetails]) assert.doesNotMatch(JSON.stringify(value),banned,locale);
 }
 assert.match(marketing.en.apps[0][2],/New mailbox activation is arranged separately/);
});

import {conversionCopies} from '../app/work-front/[locale]/conversion-copy.mjs';
test('conversion copy and plan estimator are complete in all locales',()=>{
 for(const [locale,t] of Object.entries(conversionCopies)){assert.deepEqual(Object.keys(t).sort(),Object.keys(conversionCopies.en).sort(),locale);assert.equal(t.appDescriptions.length,6);assert.equal(t.trustItems.length,3);assert.deepEqual(t.seatOptions,[1,2,5,10,25,50]);}
 const price=read('../app/work-front/[locale]/StarterPrice.jsx');assert.match(price,/plan.launch\*seats/);assert.match(price,/plan.regular\*seats/);assert.match(price,/seats>=plan.min/);assert.match(price,/data-testid="founding-total"/);assert.match(tour,/aria-pressed=\{isMail\}/);assert.match(tour,/aria-pressed=\{!isMail\}/);
});
