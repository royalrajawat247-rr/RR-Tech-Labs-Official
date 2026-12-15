import test from 'node:test';
import assert from 'node:assert/strict';
import { CONCIERGE_CHIPS, resolveConciergeReply } from './concierge';

test('CONCIERGE_CHIPS defines the 4 exact quick questions', () => {
  assert.deepEqual(CONCIERGE_CHIPS, [
    'What is PurePDF?',
    'What is JobReady CV?',
    'What is Royal Vault?',
    'Order Custom Website / App',
  ]);
});

test('resolveConciergeReply handles PurePDF instant chip', () => {
  const reply = resolveConciergeReply('What is PurePDF?');
  assert.equal(reply.action?.label, 'Open PurePDF');
  assert.equal(reply.action?.href, 'https://purepdf-offline-pdf-scan-72f70.web.app/');
  assert.equal(reply.action?.isExternal, true);
  assert.match(reply.text, /Pure PDF/i);
});

test('resolveConciergeReply handles JobReady CV instant chip', () => {
  const reply = resolveConciergeReply('What is JobReady CV?');
  assert.equal(reply.action?.label, 'Open JobReady');
  assert.equal(reply.action?.href, 'https://jobready-resume-cv-maker.web.app/');
  assert.equal(reply.action?.isExternal, true);
  assert.match(reply.text, /ATS/i);
});

test('resolveConciergeReply handles Royal Vault instant chip', () => {
  const reply = resolveConciergeReply('What is Royal Vault?');
  assert.equal(reply.action?.label, 'Open Royal Vault');
  assert.equal(reply.action?.href, 'https://calculator-royal-vault.web.app/');
  assert.equal(reply.action?.isExternal, true);
  assert.match(reply.text, /Calculator/i);
});

test('resolveConciergeReply handles custom website/app order chip', () => {
  const reply = resolveConciergeReply('Order Custom Website / App');
  assert.ok(reply.action?.href.startsWith('mailto:royalrajawat247@gmail.com'));
  assert.equal(reply.action?.isExternal, false);
});

test('resolveConciergeReply handles arbitrary custom message offline without errors', () => {
  const reply = resolveConciergeReply('Can you tell me about your company pricing and MusiAmp?');
  assert.match(reply.text, /4 flagship/i);
  assert.match(reply.text, /royalrajawat247@gmail\.com/);
  assert.ok(reply.action?.href.startsWith('mailto:royalrajawat247@gmail.com'));
});
