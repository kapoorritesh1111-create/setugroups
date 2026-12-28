import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {marketing,marketingCopy} from '../app/work-front/[locale]/marketing-copy.mjs';
import {standaloneAccessRequestHref,standaloneRequest} from '../lib/crewglobe-brand.mjs';
const read=(p)=>readFileSync(new URL(p,import.meta.url),'utf8');
const src=read('../app/work-front/[locale]/StandaloneMarketing.jsx');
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
 assert.match(src,/https:\/\/app\.crewglobe\.ge\/client-login/);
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
 assert.match(header,/https:\/\/app\.crewglobe\.ge\/client-login/);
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
import {foundingOffer,starterMarkets,rateLabel,marketFromSearch} from '../app/work-front/[locale]/pricing-data.mjs';
test('approved Starter rates and localized multi-page pricing are exact',()=>{
 assert.deepEqual(foundingOffer,{percent:25,months:6});
 assert.deepEqual(starterMarkets.map(({currency,regular,launch})=>[currency,regular,launch]),[['GEL',12,9],['EUR',4,3],['INR',200,150],['AED',16,12]]);
 assert.ok(starterMarkets.every(m=>m.launch===m.regular*.75));
 assert.deepEqual(starterMarkets.map(m=>rateLabel(m,'launch')),['GEL 9','€3','₹150','AED 12']);
 for(const [locale,t] of Object.entries(siteCopies)){
  assert.deepEqual(Object.keys(t).sort(),Object.keys(siteCopies.en).sort(),locale);
  assert.equal(t.planNames.length,3);assert.equal(t.planBullets.length,3);assert.equal(t.marketNames.length,4);
  assert.equal(t.planCta.length,3);assert.equal(t.featureDetails.length,6);
  assert.equal(t.tableHeaders.length,4);
 }
 assert.match(siteCopies.en.offerTerms,/First six paid months only; regular price applies after/);
 const page=read('../app/work-front/[locale]/ProductPages.jsx');
 assert.match(src,/site\.foundingBig/);
 assert.match(src,/href=\{pageLink\('pricing'\)\}/);
 assert.match(page,/href=standaloneRequest/);
 assert.match(page,/StarterPrice copy=\{t\}/);
 assert.match(page,/t\.planCta\[i\]/);
 assert.match(page,/No commitment|t\.tableRows/);
 assert.match(page,/src="\/ecosystem\/workspace\/cora.svg"/);
 assert.doesNotMatch(src,/'guru'|name="guru"/);
 assert.equal(read('../public/ecosystem/workspace/cora.svg').includes('<svg'),true);
});

test('pricing restores an allowlisted market from the URL without changing default or rates',()=>{
 for(const key of ['ge','eu','in','ae']) assert.equal(marketFromSearch('?market='+key),key);
 for(const query of ['', '?market=bad', '?market=', '?market=EU', '?market=javascript%3Aalert%281%29']) assert.equal(marketFromSearch(query),'ge');
 assert.equal(marketFromSearch('?source=homepage&market=eu'),'eu');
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
 assert.match(src,/markets\.map/);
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
 assert.match(coraCopies.en.note,/does not read your inbox, files, chats or CRM/);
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

import {displayMarkets,displayRate} from '../app/work-front/[locale]/pricing-data.mjs';
test('host pricing uses GEL in Georgia and indicative USD elsewhere without altering approved billing',()=>{
 assert.deepEqual(displayMarkets(true).map(m=>displayRate(m,'launch')),['GEL 9']);
 const international=displayMarkets(false);
 assert.deepEqual(international.map(m=>m.currency),['USD','USD','USD','USD']);
 assert.ok(international.every(m=>m.indicative&&displayRate(m,'launch').startsWith('≈ $')&&Math.abs(m.launch-m.regular*.75)<1e-8));
 assert.equal(marketFromSearch('?market=bad','eu'),'eu');
 const ge=read('../app/work-front/[locale]/ge/[page]/page.jsx');assert.match(ge,/georgian\/>/);
 const page=read('../app/work-front/[locale]/ProductPages.jsx');assert.match(page,/displayMarkets\(georgian\)/);
});
test('public copy avoids internal status terminology while retaining accurate availability across locales',()=>{
 const banned=/\bpilot\b|\bin development\b|პილოტ|საპილოტ|पायलट|विकास में|пилот|в разработке/i;
 for(const locale of ['en','ka','hi','ru']) {
 const m=marketingCopy(locale),s=storyCopies[locale],c=coraCopies[locale],p=siteCopies[locale];
 for(const value of [m.apps,m.faqs,s.workspaceBody,s.featuresIntro,c.kicker,c.note,c.caption,p.contactCards,p.tableRows,p.featureDetails]) assert.doesNotMatch(JSON.stringify(value),banned,locale);
 }
 assert.match(marketing.en.apps[0][2],/New mailbox activation is arranged separately/);
});
