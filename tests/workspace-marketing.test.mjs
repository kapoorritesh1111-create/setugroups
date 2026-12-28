import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { products, tr } from '../data/interior.mjs';
import {crewglobe} from '../lib/crewglobe-brand.mjs';

const route='/products/setu-workspace';
const page=readFileSync(new URL('../app/[locale]/products/setu-workspace/page.jsx',import.meta.url),'utf8');
const read=(relative)=>readFileSync(new URL(relative,import.meta.url),'utf8');
test('Workspace catalog entry is localized, placed after Flow, and uses approved brand paths',()=>{
  assert.deepEqual(Object.keys(products).slice(0,2),['setu-flow','setu-workspace']);
  const row=products['setu-workspace'];
  for (const locale of ['en','hi','ka','ru']) {
    for (const field of ['title','description','heading','eyebrow','alt']) assert.ok(tr(locale,row[field]));
  }
  assert.equal(row.width,crewglobe.emblemWidth);
  assert.equal(row.height,crewglobe.emblemHeight);
  for(const asset of [row.mark,row.image,crewglobe.favicon])assert.ok(existsSync(new URL('../public'+asset,import.meta.url)));
  assert.equal(row.external,'https://mail.setuflowcrm.com/');
});
test('marketing route contains all seven module assets and no promise of live transcription',()=>{
  for (const module of ['mail','calendar','meet','drive','people','chat','guru']) {
    assert.ok(page.includes("'"+module+"'"));
    assert.ok(existsSync(new URL('../public/ecosystem/workspace/'+module+'.png',import.meta.url)));
  }
  assert.doesNotMatch(page,/transcrib|recorded|unlimited/iu);
  assert.ok(page.includes('https://www.setuflowcrm.com/features/setu-workspace'));
  assert.ok(read('../app/sitemap.js').includes(route));
  assert.ok(read('../app/[locale]/workspace/page.jsx').includes(route));
  assert.ok(read('../app/(sections)/components/Footer.jsx').includes(route));
});
test('digital card points to SETU Groups Workspace, retains identity, and refreshes only its cache',()=>{
  const card=read('../public/card/ritesh.html');
  assert.ok(card.includes('https://crewglobe.ge/'));
  assert.ok(card.includes('assets/workspace-hd.png'));
  assert.ok(card.includes('https://www.setugroups.com/card/ritesh.html'));
  assert.ok(card.includes('Ritesh_Kapoor.vcf'));
  assert.ok(card.includes('assets/card-qr.png'));
  assert.ok(card.includes('https://tech.setugroups.com/'));
  assert.ok(card.includes('https://www.setuflowcrm.com/'));
  const cardProducts=[...card.matchAll(/<a class="product(?: flagship)?"[^>]*>.*?<b>(.*?)<\/b>/g)].map(([,title])=>title);
  assert.deepEqual(cardProducts,['SETU Tech','SETU Flow','Finaveli','CrewGlobe','SETU Trade','SETU Track']);

  const worker=read('../public/card/sw.js');
  assert.ok(worker.includes("CACHE='setu-ritesh-card-v4'"));
  assert.ok(worker.includes('assets/workspace-hd.png'));
  const manifest=JSON.parse(read('../public/card/manifest.webmanifest'));
  assert.equal(manifest.id,'/card/ritesh.html');
  assert.equal(manifest.scope,'./');
});

test('dedicated CrewGlobe site uses one brand lockup, while corporate product page retains its hero brand',()=>{
  assert.match(page,/\{!dedicated&&<div className=\{styles\.brand\}>/);
  assert.match(page,/<h1>\{tr\(locale,entry\.heading\)\}<\/h1>/);
  const header=read('../app/work-front/[locale]/StandaloneHeader.jsx');
  assert.match(header,/<a className=\{styles\.brand\}/);
  const css=read('../app/[locale]/products/setu-workspace/workspace.module.css');
  assert.match(css,/\.heroCopy>h1:first-child\{margin-top:0\}/);
});
