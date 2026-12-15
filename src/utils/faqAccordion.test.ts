import test from 'node:test';
import assert from 'node:assert/strict';
import { toggleFaqIndex } from './faqAccordion';

test('toggleFaqIndex expands a closed FAQ item and collapses an open one', () => {
  assert.equal(toggleFaqIndex(null, 0), 0);
  assert.equal(toggleFaqIndex(0, 0), null);
  assert.equal(toggleFaqIndex(0, 2), 2);
  assert.equal(toggleFaqIndex(2, -1), 2);
});
