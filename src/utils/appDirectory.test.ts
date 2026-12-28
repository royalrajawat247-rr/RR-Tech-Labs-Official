import test from 'node:test';
import assert from 'node:assert/strict';
import { buildReadableAppDirectoryText } from './appDirectory';

test('buildReadableAppDirectoryText outputs clean human-readable list without JSON braces', () => {
  const en = buildReadableAppDirectoryText('en');
  assert.ok(!en.includes('{'));
  assert.ok(!en.includes('}'));
  assert.match(en, /Verified Live Apps \(6\):/);
  assert.match(en, /1\. JobReady CV/);
  assert.match(en, /6\. BillBook: GST & Udhaar Khata/);
  assert.match(en, /Coming Soon Apps \(3\):/);
  assert.match(en, /https:\/\/www\.instagram\.com\/rrtechlabs_official\//);
  assert.match(en, /https:\/\/t\.me\/rrtechlabs_official/);
  assert.match(en, /https:\/\/whatsapp\.com\/channel\/0029VbAJ6Hf7j6gE2eUF6a2Z/);
  assert.match(en, /royalrajawat247@gmail\.com/);

  const hi = buildReadableAppDirectoryText('hi');
  assert.match(hi, /सत्यापित लाइव ऐप्स \(6\):/);
  assert.match(hi, /जल्द आ रहे प्रोजेक्ट्स \(3\):/);
});
