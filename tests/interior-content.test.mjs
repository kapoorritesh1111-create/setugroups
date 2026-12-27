import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getPage, groups, indexes, labels, standalone, tr } from '../data/interior.mjs';

const routePaths = [
  ...Object.keys(indexes).map((slug) => `/${slug}`),
  ...Object.keys(standalone).map((slug) => `/${slug}`),
  ...Object.entries(groups).flatMap(([group, entries]) => Object.keys(entries).map((slug) => `/${group}/${slug}`)),
];

test('interior route content is complete in all four languages', () => {
  assert.equal(routePaths.length, 25);
  for (const path of routePaths) {
    const page = getPage(path);
    assert(page, path);
    for (const lang of ['en', 'hi', 'ka', 'ru']) {
      for (const field of ['title', 'heading', 'description']) assert(tr(lang, page[field])?.trim(), `${lang}${path}: ${field}`);
    }
    for (const link of page.related ?? []) assert(getPage(link)?.title, `${path}: ${link}`);
  }
});

test('historical case study URLs remain and explicitly mark the workflows as illustrative', () => {
  for (const slug of ['workforce-ops-visibility', 'trade-crm-control']) {
    assert.match(getPage(`/case-studies/${slug}`).eyebrow[0], /illustrative/i);
  }
});

test('Finaveli calls out web access, offline backup, languages and isolated client export', () => {
  const finaveli = getPage('/products/finaveli');
  const features = finaveli.features.map((item) => item[0]).join(' ');
  assert.match(finaveli.description[0], /phone or computer/);
  for(const locale of ['en','hi','ka','ru']) assert.doesNotMatch(tr(locale,finaveli.description), /\bPersonal\b|व्यक्तिगत|პერსონალური|Персональная/u);
  assert.match(features, /English, Georgian, Russian or Ukrainian/);
  assert.match(features, /without including other businesses/);
  assert.match(features, /no automatic cross-device sync/);
  assert.equal(finaveli.external, 'https://finaveli.com/');
});

test('every translated editorial string has valid Georgian and Russian copy', () => {
  const pairs = new Map();
  const brands = new Set(['SETU Flow', 'SETU Track', 'Finaveli', 'SETU Guru', 'SETU Workspace']);

  function collect(node) {
    if (Array.isArray(node)) {
      const pair = node.length === 2 && node.every(item => typeof item === 'string');
      if (pair && !node[0].startsWith('/')) pairs.set(node[0], node);
      else node.forEach(collect);
    } else if (node && typeof node === 'object') {
      Object.values(node).forEach(collect);
    }
  }
  collect(labels);
  for (const route of routePaths) collect(getPage(route));
  assert.equal(pairs.size, 185);
  for (const [source, pair] of pairs) {
    if (brands.has(source)) continue;
    assert.match(tr('ka', pair), /\p{Script=Georgian}/u, source);
    assert.match(tr('ru', pair), /\p{Script=Cyrillic}/u, source);
  }
});
