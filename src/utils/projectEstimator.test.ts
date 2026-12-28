import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEstimateMailtoUrl,
  buildEstimateWhatsAppUrl,
  calculateProjectEstimate,
  ESTIMATOR_FEATURES,
  formatInr,
  PRISM_ACCENTS,
} from './projectEstimator';

test('formatInr formats Indian Rupee strings cleanly with Arabic numerals', () => {
  assert.equal(formatInr(799), '₹799');
  assert.equal(formatInr(1500), '₹1,500');
  assert.equal(formatInr(4999), '₹4,999');
});

test('calculateProjectEstimate sums prices and clamps delivery between 2 and 6 days', () => {
  const empty = calculateProjectEstimate([]);
  assert.equal(empty.totalInr, 0);
  assert.equal(empty.minDays, 0);

  const single = calculateProjectEstimate(['digital-card']);
  assert.equal(single.totalInr, 799);
  assert.equal(single.minDays, 2);
  assert.equal(single.deliveryLabelEn, '2 days');

  const combo = calculateProjectEstimate(['digital-card', 'catalog-ratelist', 'bilingual-switch']);
  assert.equal(combo.totalInr, 799 + 1500 + 400);
  assert.ok(combo.minDays >= 2 && combo.maxDays <= 6);

  const all = calculateProjectEstimate(ESTIMATOR_FEATURES.map((f) => f.id));
  assert.equal(all.totalInr, 4999);
  assert.equal(all.maxDays, 6);
});

test('WhatsApp and Mailto builders include exact selected items, ₹ total, and support email', () => {
  const summary = calculateProjectEstimate(['digital-card', 'custom-tool']);
  const waUrl = buildEstimateWhatsAppUrl(summary, 'en');
  assert.ok(waUrl.startsWith('https://wa.me/?text='));
  const decodedWa = decodeURIComponent(waUrl);
  assert.match(decodedWa, /Digital Business Card/);
  assert.match(decodedWa, /Custom Calculator \/ Tool/);
  assert.match(decodedWa, /₹2,299/);

  const mailUrl = buildEstimateMailtoUrl(summary, 'hi');
  assert.ok(mailUrl.startsWith('mailto:royalrajawat247@gmail.com?subject='));
  const decodedMail = decodeURIComponent(mailUrl);
  assert.match(decodedMail, /डिजिटल बिज़नेस कार्ड/);
  assert.match(decodedMail, /₹2,299/);
});

test('PRISM_ACCENTS defines 3 live accent presets', () => {
  assert.equal(PRISM_ACCENTS.length, 3);
});
