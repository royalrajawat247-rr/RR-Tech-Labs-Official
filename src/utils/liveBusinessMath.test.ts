import test from 'node:test';
import assert from 'node:assert/strict';
import { BUSINESS_CATEGORIES, BASE_ESTIMATOR_OPTIONS } from '../data/liveBusinessCatalog';
import {
  buildDemoInquiryDraft,
  computeBaseEstimator,
  computeDemoCartSummary,
  formatRupees,
  getResolvedCategory,
  lookupOrderStatus,
} from './liveBusinessMath';

test('BUSINESS_CATEGORIES defines exactly 12 presets plus item 13 custom business', () => {
  assert.equal(BUSINESS_CATEGORIES.length, 13);
  assert.equal(BUSINESS_CATEGORIES[0].label, 'Electronics & Mobile');
  assert.equal(BUSINESS_CATEGORIES[12].id, 'custom');
  assert.equal(BUSINESS_CATEGORIES[12].label, 'Other / Custom Business');

  for (const cat of BUSINESS_CATEGORIES.slice(0, 12)) {
    assert.equal(cat.items.length, 4, `${cat.label} must have 4 items`);
    assert.equal(cat.tabs.length, 3, `${cat.label} must have 3 tabs`);
  }
});

test('getResolvedCategory generates 4 matching cards for custom business', () => {
  const resolved = getResolvedCategory('custom', 'Bakery');
  assert.equal(resolved.items.length, 4);
  assert.ok(resolved.items[0].name.includes('Bakery'));
});

test('computeDemoCartSummary totals quantities and variants accurately', () => {
  const cat = getResolvedCategory('clothing-boutique');
  const summary = computeDemoCartSummary(
    cat.items,
    { 'cb-1': 2, 'cb-3': 1 },
    { 'cb-1': 'L' }
  );
  assert.equal(summary.totalItems, 3);
  assert.equal(summary.subtotal, 1199 * 2 + 2899);
  assert.equal(summary.lines[0].variant, 'L');
});

test('₹499 Base Estimator defaults to ₹499, 2 days, and ceil(total/2) advance split', () => {
  assert.equal(BASE_ESTIMATOR_OPTIONS.length, 6);
  const base = computeBaseEstimator(['starter-page']);
  assert.equal(base.total, 499);
  assert.equal(base.days, 2);
  assert.equal(base.advance50, 250);
  assert.equal(base.balance50, 249);

  const plusAll = computeBaseEstimator(BASE_ESTIMATOR_OPTIONS.map((o) => o.id));
  assert.equal(plusAll.total, 499 + 299 + 199 + 149 + 599 + 350);
  assert.equal(plusAll.days, 2 + 1 + 1 + 0 + 2 + 1);
  assert.equal(plusAll.advance50, Math.ceil(plusAll.total / 2));
});

test('lookupOrderStatus resolves sample demo ID RR-101 case-insensitively', () => {
  const rec = lookupOrderStatus(' rr-101 ');
  assert.ok(rec);
  assert.equal(rec.isSample, true);
  assert.equal(rec.stages.length, 4);
  assert.equal(lookupOrderStatus('UNKNOWN-999'), null);
});

test('buildDemoInquiryDraft formats Shop Name, City, category, and free preview flag', () => {
  const draft = buildDemoInquiryDraft({
    shopName: 'Sharma Sweets',
    city: 'Indore',
    categoryLabel: 'Kirana & Sweets',
    estimatorTotal: 798,
    estimatorLabels: ['Starter Shop Page & Rate-List', 'Live Itemized Bill Maker'],
    freePreview: true,
  });
  assert.ok(draft.includes('FREE NAME PREVIEW REQUEST'));
  assert.ok(draft.includes('Sharma Sweets'));
  assert.ok(draft.includes('Indore'));
  assert.ok(draft.includes('₹798'));
  assert.ok(draft.includes(formatRupees(399)));
});
