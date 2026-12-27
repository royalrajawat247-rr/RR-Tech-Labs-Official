import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCanonicalUrl, getSeoMetadata } from './seo';
import type { PageRoute } from './router';

const ROUTES: PageRoute[] = ['home', 'apps', '3d-lab', 'about', 'legal'];

test('every route provides a unique non-empty English title and Hindi title', () => {
  const enTitles = new Set<string>();
  const hiTitles = new Set<string>();
  for (const route of ROUTES) {
    const en = getSeoMetadata(route, 'en');
    const hi = getSeoMetadata(route, 'hi');
    assert.ok(en.title.includes('RR Tech Labs'));
    assert.ok(hi.title.includes('RR Tech Labs'));
    assert.notEqual(en.title, hi.title);
    enTitles.add(en.title);
    hiTitles.add(hi.title);
  }
  assert.equal(enTitles.size, ROUTES.length);
  assert.equal(hiTitles.size, ROUTES.length);
});

test('buildCanonicalUrl formats home and section routes cleanly', () => {
  assert.equal(buildCanonicalUrl('home', 'https://rrtechlabs.web.app/'), 'https://rrtechlabs.web.app/');
  assert.equal(
    buildCanonicalUrl('3d-lab', 'https://rrtechlabs.web.app'),
    'https://rrtechlabs.web.app/#3d-lab'
  );
  assert.equal(
    buildCanonicalUrl('apps', 'https://rrtechlabs.web.app/#home'),
    'https://rrtechlabs.web.app/#apps'
  );
  assert.ok(getSeoMetadata('not-found', 'en').title.includes('RR Tech Labs'));
});
