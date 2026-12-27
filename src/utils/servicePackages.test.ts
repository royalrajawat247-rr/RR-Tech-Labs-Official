import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPackageInquiryPrefill,
  buildPackageMailto,
  buildPackageWhatsAppUrl,
  RR_CONTACT_EMAIL,
  RR_WHATSAPP_NUMBER,
  SERVICE_PACKAGES,
} from './servicePackages';

test('SERVICE_PACKAGES contains exactly 3 bilingual packages with expected prices', () => {
  assert.equal(SERVICE_PACKAGES.length, 3);
  assert.equal(SERVICE_PACKAGES[0].priceRange, '₹799 – ₹1,499');
  assert.equal(SERVICE_PACKAGES[1].priceRange, '₹2,000 – ₹3,500');
  assert.equal(SERVICE_PACKAGES[2].priceRange, '₹4,000 – ₹6,000');
  for (const pkg of SERVICE_PACKAGES) {
    assert.ok(pkg.en.name.length > 0 && pkg.hi.name.length > 0);
    assert.ok(pkg.en.features.length >= 3 && pkg.hi.features.length >= 3);
  }
});

test('buildPackageMailto encodes recipient, package name, price, and customer placeholders', () => {
  const url = buildPackageMailto(SERVICE_PACKAGES[0], 'en');
  assert.ok(url.startsWith(`mailto:${RR_CONTACT_EMAIL}?subject=`));
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.includes('Digital Business Card + WhatsApp Link Page'));
  assert.ok(decoded.includes('₹799 – ₹1,499'));
  assert.ok(decoded.includes('Customer Name'));
  assert.ok(decoded.includes('Business Name'));
  assert.ok(decoded.includes('Phone Number'));
});

test('buildPackageWhatsAppUrl encodes wa.me link with chosen package and price', () => {
  const url = buildPackageWhatsAppUrl(SERVICE_PACKAGES[1], 'hi');
  assert.ok(url.startsWith(`https://wa.me/${RR_WHATSAPP_NUMBER}?text=`));
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.includes('कैटलॉग / रेट-लिस्ट वेब-ऐप'));
  assert.ok(decoded.includes('₹2,000 – ₹3,500'));
});

test('buildPackageInquiryPrefill returns compact bilingual summary', () => {
  const en = buildPackageInquiryPrefill(SERVICE_PACKAGES[2], 'en');
  const hi = buildPackageInquiryPrefill(SERVICE_PACKAGES[2], 'hi');
  assert.ok(en.includes('Custom Tool / Portfolio Website'));
  assert.ok(en.includes('₹4,000 – ₹6,000'));
  assert.ok(hi.includes('कस्टम टूल / पोर्टफोलियो वेबसाइट'));
  assert.ok(hi.includes('₹4,000 – ₹6,000'));
});
