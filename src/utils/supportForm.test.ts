import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildProjectOrderMailto,
  buildSupportMailto,
  validateSupportForm,
} from './supportForm';

test('validateSupportForm catches empty or malformed inputs', () => {
  const errors = validateSupportForm({
    name: 'A',
    email: 'invalid-email',
    topic: '',
    message: 'Too short',
  });
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.topic);
  assert.ok(errors.message);
});

test('validateSupportForm passes for complete valid submission', () => {
  const errors = validateSupportForm({
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    topic: 'Pure PDF Scanner & Editor',
    message: 'Requesting compliance documentation for enterprise review.',
  });
  assert.deepEqual(errors, {});
});

test('buildSupportMailto formats recipient and encoded subject/body', () => {
  const href = buildSupportMailto({
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    topic: 'General Inquiry',
    message: 'Hello RR Tech Labs team, checking store listing.',
  });
  assert.ok(href.startsWith('mailto:royalrajawat247@gmail.com?subject='));
  assert.ok(href.includes('General%20Inquiry'));
  assert.ok(href.includes('Aarav%20Sharma'));
});

test('buildProjectOrderMailto formats direct client project inquiry link cleanly', () => {
  const href = buildProjectOrderMailto(
    '3D Website',
    'Interactive product portal with WebGL viewer'
  );
  assert.ok(href.startsWith('mailto:royalrajawat247@gmail.com?subject='));
  assert.ok(href.includes('3D%20Website'));
  assert.ok(href.includes('Interactive%20product%20portal'));

  const fallbackHref = buildProjectOrderMailto('Mobile App', '   ');
  assert.ok(fallbackHref.includes('Mobile%20App'));
});

