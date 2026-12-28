import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildProjectOrderMailto,
  buildProjectOrderWhatsAppUrl,
  INQUIRY_CAPABILITIES,
} from './supportForm';

test('INQUIRY_CAPABILITIES exposes 6 custom build chips without fixed rupee price strings', () => {
  assert.equal(INQUIRY_CAPABILITIES.length, 6);
  for (const cap of INQUIRY_CAPABILITIES) {
    assert.ok(!cap.labelEn.includes('₹'));
    assert.ok(!cap.labelHi.includes('₹'));
  }
});

test('buildProjectOrderMailto dynamically encodes selected capabilities and zero fixed prices', () => {
  const url = buildProjectOrderMailto(
    'Mobile App',
    'Offline shop ledger app',
    'royalrajawat247@gmail.com',
    ['billing-khata', 'ai-automation'],
    'en'
  );
  assert.ok(url.startsWith('mailto:royalrajawat247@gmail.com?subject='));
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.includes('Mobile App'));
  assert.ok(decoded.includes('Billing / Khata System'));
  assert.ok(decoded.includes('AI / Automation Utility'));
  assert.ok(decoded.includes('Offline shop ledger app'));
  assert.ok(!decoded.includes('₹'));
});

test('buildProjectOrderWhatsAppUrl encodes selected capabilities in active language', () => {
  const url = buildProjectOrderWhatsAppUrl(
    '3D Website',
    'Interactive showroom link',
    ['showcase-3d', 'custom-idea'],
    'en'
  );
  assert.ok(url.startsWith('https://wa.me/?text='));
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.includes('3D Website'));
  assert.ok(decoded.includes('3D Showcase & Portfolio'));
  assert.ok(decoded.includes('Any Custom Idea'));
  assert.ok(decoded.includes('https://whatsapp.com/channel/0029VbAJ6Hf7j6gE2eUF6a2Z'));
});
