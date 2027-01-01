import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildScopeMailtoUrl,
  buildScopeQuoteMessage,
  buildScopeWhatsAppUrl,
  calculateProjectScope,
  ESTIMATOR_FEATURES,
  nextSpeedMultiplier,
  SMOOTHNESS_SCENES,
} from './projectEstimator';

test('calculateProjectScope computes module counts and custom turnaround with zero fixed ₹ rates', () => {
  const empty = calculateProjectScope([]);
  assert.equal(empty.selectedCount, 0);
  assert.equal(empty.totalModules, 5);

  const single = calculateProjectScope(['digital-card']);
  assert.equal(single.selectedCount, 1);
  assert.equal(single.deliveryLabelEn, '2 to 3 Days • Custom Quote');

  const combo = calculateProjectScope(
    ['digital-card', 'catalog-ratelist', 'bilingual-switch'],
    'Need custom invoice PDF generator'
  );
  assert.equal(combo.selectedCount, 3);
  assert.equal(combo.customIdea, 'Need custom invoice PDF generator');
  assert.ok(combo.deliveryLabelEn.includes('Custom Quote'));
  assert.ok(!combo.deliveryLabelEn.includes('₹'));

  const all = calculateProjectScope(ESTIMATOR_FEATURES.map((f) => f.id));
  assert.equal(all.selectedCount, 5);
  assert.equal(all.deliveryLabelEn, '4 to 5 Days • Custom Quote');
});

test('WhatsApp and Mailto builders encode selected modules and custom idea with zero ₹ prices', () => {
  const summary = calculateProjectScope(['digital-card', 'custom-tool'], 'Clinic slot booking flow');
  const enMsg = buildScopeQuoteMessage(summary, 'en');
  assert.ok(!enMsg.includes('₹'));
  assert.match(enMsg, /Digital Business Card/);
  assert.match(enMsg, /Custom Calculator \/ Tool/);
  assert.match(enMsg, /Clinic slot booking flow/);

  const waUrl = buildScopeWhatsAppUrl(summary, 'en');
  assert.ok(waUrl.startsWith('https://wa.me/?text='));
  const decodedWa = decodeURIComponent(waUrl);
  assert.ok(!decodedWa.includes('₹'));
  assert.match(decodedWa, /Clinic slot booking flow/);

  const mailUrl = buildScopeMailtoUrl(summary, 'hi');
  assert.ok(mailUrl.startsWith('mailto:royalrajawat247@gmail.com?subject='));
  const decodedMail = decodeURIComponent(mailUrl);
  assert.ok(!decodedMail.includes('₹'));
  assert.match(decodedMail, /डिजिटल बिज़नेस कार्ड/);
  assert.match(decodedMail, /Clinic slot booking flow/);
});

test('SMOOTHNESS_SCENES defines 10 distinct high-detail PBR models starting with Cyan Jet Turbine and nextSpeedMultiplier cycles 0.5 -> 1 -> 2 -> 0.5', () => {
  assert.deepEqual(
    SMOOTHNESS_SCENES.map((s) => s.labelEn),
    [
      'Cyan Jet Turbine',
      'Titanium Flagship Smartphone',
      'Mechanical Chronograph Watch',
      'Studio Planar Headphones',
      'CNC Metal NFC Business Card',
      'Forged Alloy Wheel & Ceramic Brake Kit',
      'Glass Flacon Perfume & Foil Box',
      '3-Axis Cinema Camera Gimbal Rig',
      'Optical Cinema Prime Lens',
      'Cutaway Radial Aero Engine',
    ]
  );
  assert.equal(SMOOTHNESS_SCENES.length, 10);
  assert.ok(SMOOTHNESS_SCENES.every((s) => /^#[0-9A-Fa-f]{6}$/.test(s.rimLightHex)));
  assert.equal(nextSpeedMultiplier(0.5), 1);
  assert.equal(nextSpeedMultiplier(1), 2);
  assert.equal(nextSpeedMultiplier(2), 0.5);
});

