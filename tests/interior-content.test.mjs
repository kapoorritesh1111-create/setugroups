import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getPage, groups, indexes, standalone, tr } from '../data/interior.mjs';

const routePaths = [
  ...Object.keys(indexes).map((slug) => `/${slug}`),
  ...Object.keys(standalone).map((slug) => `/${slug}`),
  ...Object.entries(groups).flatMap(([group, entries]) => Object.keys(entries).map((slug) => `/${group}/${slug}`)),
];

test('interior route content is complete and bilingual', () => {
  assert.equal(routePaths.length, 24);
  for (const path of routePaths) {
    const page = getPage(path);
    assert(page, path);
    for (const lang of ['en', 'hi']) {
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

test('Finaveli calls out the pilot, offline backup, languages and isolated client export', () => {
  const finaveli = getPage('/products/finaveli');
  const features = finaveli.features.map((item) => item[0]).join(' ');
  assert.match(finaveli.description[0], /currently in pilot/);
  assert.match(features, /English, Georgian, Russian or Ukrainian/);
  assert.match(features, /without including other businesses/);
  assert.match(features, /no automatic cross-device sync/);
  assert.equal(finaveli.external, undefined);
});
